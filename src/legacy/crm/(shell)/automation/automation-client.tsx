"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { campaignNextRunAt } from "@/lib/crm-campaign-schedule";
import {
  dayConflictMessage,
  findDayConflicts,
  formatWeekday,
  getDayOccupancy,
  suggestSendDays,
} from "@/lib/crm-campaign-day-schedule";
import { HOST_EARN_NOSHOW_SEQUENCE_IDS } from "@/lib/email-templates";
import { formatSmtpErrorForUser } from "@/lib/smtp-errors";
import { readCrmResponseJson } from "@/lib/crm-parse-response";

import styles from "./automation.module.css";

type Template = { id: string; label: string };

type Group = { id: string; name: string; memberCount: number };

type AutomationConfig = {
  id: string;
  name: string;
  enabled: boolean;
  audience: "all" | "follow_up_queue" | "group" | "existing_contacts" | "new_leads";
  groupId: string;
  mode: "single" | "sequence";
  singleTemplateId: string;
  sequenceTemplateIds: string[];
  sendDaysUtc: number[];
  sendDatesUtc: string[];
  sendHourUtc: number;
  sendMinuteUtc: number;
  maxPerRun: number;
  minGapDays: number;
  sequenceGapDays: number[];
  stopOnStatuses: Array<"new" | "contacted" | "no_reply" | "replied" | "discovery" | "client" | "dnd">;
  stopWhenReplied: boolean;
  updatedAt: string;
};

type AutomationOverview = {
  trackedContacts: number;
  activeContacts: number;
  stoppedContacts: number;
  lastRunAt: string | null;
  recentRuns: Array<{
    campaignId: string;
    runAt: string;
    mode: "scheduled" | "manual";
    sent: number;
    failed: number;
    skipped: number;
  }>;
};

type AutomationAuditRow = {
  id: string;
  email: string;
  templateId: string;
  subject: string;
  sentAt: string;
  runMode: "manual" | "scheduled" | "unknown";
};

const WSNH_REENGAGEMENT_SEQUENCE_IDS = [
  "wsnh_reengage_01_reconnect",
  "wsnh_reengage_02_resources",
  "wsnh_reengage_03_momentum",
  "wsnh_reengage_04_invitation",
  "wsnh_reengage_05_final_checkin",
];

const WSNH_NEW_LEAD_SEQUENCE_IDS = [
  "wsnh_newlead_01_welcome_clarity",
  "wsnh_newlead_02_resources_reflection",
  "wsnh_newlead_03_momentum_systems",
  "wsnh_newlead_04_invitation_move_forward",
  "wsnh_newlead_05_final_followup",
];

const WEEKDAYS: Array<[number, string]> = [
  [0, "Sun"],
  [1, "Mon"],
  [2, "Tue"],
  [3, "Wed"],
  [4, "Thu"],
  [5, "Fri"],
  [6, "Sat"],
];

const STOP_STATUSES = ["replied", "client", "dnd", "discovery"] as const;

function fmtWhen(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString(undefined, { dateStyle: "short", timeStyle: "short" });
}

export function AutomationClient() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [automations, setAutomations] = useState<AutomationConfig[]>([]);
  const [selectedAutomationId, setSelectedAutomationId] = useState("");
  const [newAutomationName, setNewAutomationName] = useState("");
  const [showCreateDays, setShowCreateDays] = useState(false);
  const [createDaysUtc, setCreateDaysUtc] = useState<number[]>([]);
  const [autoConfig, setAutoConfig] = useState<AutomationConfig | null>(null);
  const [autoNextRun, setAutoNextRun] = useState("");
  const [autoOverview, setAutoOverview] = useState<AutomationOverview | null>(null);
  const [autoMessage, setAutoMessage] = useState("");
  const [autoError, setAutoError] = useState("");
  const [autoRunning, setAutoRunning] = useState(false);
  const [autoToggling, setAutoToggling] = useState(false);
  const [auditRows, setAuditRows] = useState<AutomationAuditRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const detailAbortRef = useRef<AbortController | null>(null);
  const detailRequestIdRef = useRef(0);

  const applySelectedConfig = useCallback((config: AutomationConfig) => {
    setAutoConfig(config);
    setSelectedAutomationId(config.id);
    setAutoNextRun(campaignNextRunAt(config) || "");
  }, []);

  const loadAutomationList = useCallback(async (preferId?: string) => {
    const url = preferId
      ? `/api/crm/automation/campaign/list?campaignId=${encodeURIComponent(preferId)}`
      : "/api/crm/automation/campaign/list";
    const res = await fetch(url, { credentials: "include" });
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return null;
    }
    const json = await readCrmResponseJson<{
      ok?: boolean;
      configs?: AutomationConfig[];
      config?: AutomationConfig;
      nextRunAt?: string;
      message?: string;
    }>(res);
    if (!res.ok || !json.ok) {
      setAutoError(
        json.message || (res.status === 500 ? "Server error loading automations (500)." : "Could not load automations."),
      );
      return null;
    }
    const configs = json.configs || [];
    setAutomations(configs);
    if (json.config) {
      applySelectedConfig(json.config);
      if (json.nextRunAt) setAutoNextRun(String(json.nextRunAt));
      return json.config.id;
    }
    setAutoConfig(null);
    setSelectedAutomationId("");
    setAutoNextRun("");
    setAutoOverview(null);
    setAuditRows([]);
    return null;
  }, [applySelectedConfig]);

  const loadAutomationDetail = useCallback(async (campaignId: string) => {
    detailAbortRef.current?.abort();
    const ac = new AbortController();
    detailAbortRef.current = ac;
    const requestId = ++detailRequestIdRef.current;
    setDetailLoading(true);
    try {
      const res = await fetch(
        `/api/crm/automation/campaign/detail?campaignId=${encodeURIComponent(campaignId)}`,
        { credentials: "include", signal: ac.signal },
      );
      if (res.status === 401) {
        window.location.assign("/crm/login");
        return;
      }
      const json = await readCrmResponseJson<{
        ok?: boolean;
        overview?: AutomationOverview;
        auditRows?: AutomationAuditRow[];
        nextRunAt?: string;
        message?: string;
      }>(res);
      if (ac.signal.aborted || requestId !== detailRequestIdRef.current) return;
      if (!res.ok || !json.ok) {
        const isMissingDetail = res.status === 404 || /automation not found|details are not available yet/i.test(json.message || "");
        if (!isMissingDetail) {
          setAutoError(json.message || "Could not load stats.");
        } else {
          setAutoError("");
        }
        setAutoOverview(null);
        setAuditRows([]);
        return;
      }
      setAutoOverview(json.overview || null);
      setAuditRows(json.auditRows || []);
      if (json.nextRunAt) setAutoNextRun(String(json.nextRunAt));
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
      if (requestId !== detailRequestIdRef.current) return;
      setAutoError("Could not load stats.");
    } finally {
      if (!ac.signal.aborted && requestId === detailRequestIdRef.current) {
        setDetailLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      setAutoError("");
      const [selectedId] = await Promise.all([
        loadAutomationList(),
        (async () => {
          const [tplRes, grpRes] = await Promise.all([
            fetch("/api/crm/templates", { credentials: "include" }),
            fetch("/api/crm/groups", { credentials: "include" }),
          ]);
          if (tplRes.status === 401 || grpRes.status === 401) {
            window.location.assign("/crm/login");
            return;
          }
          const tplJson = await readCrmResponseJson<{ ok?: boolean; templates?: Template[] }>(tplRes);
          const grpJson = await readCrmResponseJson<{ ok?: boolean; groups?: Group[] }>(grpRes);
          if (!mounted) return;
          if (tplRes.ok && tplJson.ok) {
            setTemplates((tplJson.templates || []).map((t) => ({ id: t.id, label: t.label })));
          }
          if (grpRes.ok && grpJson.ok) {
            setGroups(grpJson.groups || []);
          }
        })(),
      ]);
      if (!mounted) return;
      setLoading(false);
    })();
    return () => {
      mounted = false;
      detailAbortRef.current?.abort();
    };
  }, [loadAutomationList]);

  useEffect(() => {
    if (!selectedAutomationId || loading) return;
    void loadAutomationDetail(selectedAutomationId);
  }, [selectedAutomationId, loading, loadAutomationDetail]);

  const daySlots = useMemo(
    () =>
      automations.map((a) => ({
        id: a.id,
        name: a.name,
        enabled: a.enabled,
        sendDaysUtc: a.sendDaysUtc,
      })),
    [automations],
  );

  const dayOccupancy = useMemo(
    () => getDayOccupancy(daySlots, { excludeId: autoConfig?.id }),
    [daySlots, autoConfig?.id],
  );

  const currentDayConflicts = useMemo(() => {
    if (!autoConfig) return [];
    return findDayConflicts(autoConfig.sendDaysUtc, daySlots, autoConfig.id);
  }, [autoConfig, daySlots]);

  const automationValidationError = useMemo(() => {
    if (!autoConfig) return "";
    if (!autoConfig.sendDaysUtc.length) {
      return "Pick at least one send day for this automation.";
    }
    const conflictMsg = dayConflictMessage(currentDayConflicts);
    if (conflictMsg) return conflictMsg;
    if (autoConfig.mode === "single" && !autoConfig.singleTemplateId.trim()) {
      return "Choose a template for single-send mode.";
    }
    if (autoConfig.mode === "sequence" && autoConfig.sequenceTemplateIds.length === 0) {
      return "Add at least one template to the sequence.";
    }
    if (
      autoConfig.mode === "sequence" &&
      autoConfig.sendDaysUtc.length > 1 &&
      autoConfig.sequenceTemplateIds.length < autoConfig.sendDaysUtc.length
    ) {
      return `Add one template per send day (${autoConfig.sendDaysUtc.length} days selected, ${autoConfig.sequenceTemplateIds.length} template${autoConfig.sequenceTemplateIds.length === 1 ? "" : "s"}).`;
    }
    if (autoConfig.audience === "group" && !autoConfig.groupId.trim()) {
      return "Choose a group for this audience.";
    }
    return "";
  }, [autoConfig, currentDayConflicts]);

  const sequenceFlowPreview = useMemo(() => {
    if (!autoConfig || autoConfig.mode !== "sequence" || autoConfig.sequenceTemplateIds.length === 0) return "";
    const sortedDays = [...autoConfig.sendDaysUtc].sort((a, b) => a - b);
    if (sortedDays.length > 1) {
      return sortedDays
        .map((day, idx) => {
          const tplId = autoConfig.sequenceTemplateIds[idx];
          const label = templates.find((t) => t.id === tplId)?.label || tplId || "(pick template)";
          return `${formatWeekday(day)} → ${label}`;
        })
        .join(" · ");
    }
    const labels = autoConfig.sequenceTemplateIds
      .map((id) => templates.find((t) => t.id === id)?.label || id)
      .slice(0, 6);
    return labels
      .map((label, idx) => {
        if (idx === 0) return label;
        const gap =
          autoConfig.sequenceGapDays[Math.min(idx - 1, Math.max(autoConfig.sequenceGapDays.length - 1, 0))] ??
          autoConfig.minGapDays;
        return `→ wait ${gap}d → ${label}`;
      })
      .join(" ");
  }, [autoConfig, templates]);

  function toggleAutomationDay(day: number) {
    if (!autoConfig) return;
    const has = autoConfig.sendDaysUtc.includes(day);
    if (!has && dayOccupancy.has(day)) {
      const usedBy = (dayOccupancy.get(day) || []).map((c) => c.name).join(", ");
      setAutoError(`${formatWeekday(day)} is already used by ${usedBy}. Pick a different day.`);
      return;
    }
    const next = has
      ? autoConfig.sendDaysUtc.filter((d) => d !== day)
      : [...autoConfig.sendDaysUtc, day].sort((a, b) => a - b);
    setAutoConfig({ ...autoConfig, sendDaysUtc: next });
    setAutoMessage("");
    setAutoError("");
  }

  function toggleCreateDay(day: number) {
    const occupied = getDayOccupancy(daySlots);
    if (!createDaysUtc.includes(day) && occupied.has(day)) return;
    const next = createDaysUtc.includes(day)
      ? createDaysUtc.filter((d) => d !== day)
      : [...createDaysUtc, day].sort((a, b) => a - b);
    setCreateDaysUtc(next);
  }

  function openCreateDayPicker() {
    setShowCreateDays(true);
    setCreateDaysUtc(suggestSendDays(2, daySlots));
    setAutoError("");
  }

  function cancelCreateDayPicker() {
    setShowCreateDays(false);
    setCreateDaysUtc([]);
  }

  function toggleStopStatus(status: AutomationConfig["stopOnStatuses"][number]) {
    if (!autoConfig) return;
    const has = autoConfig.stopOnStatuses.includes(status);
    const next = has ? autoConfig.stopOnStatuses.filter((s) => s !== status) : [...autoConfig.stopOnStatuses, status];
    setAutoConfig({ ...autoConfig, stopOnStatuses: next });
    setAutoMessage("");
    setAutoError("");
  }

  function toggleSequenceTemplate(templateId: string) {
    if (!autoConfig) return;
    const has = autoConfig.sequenceTemplateIds.includes(templateId);
    const next = has
      ? autoConfig.sequenceTemplateIds.filter((id) => id !== templateId)
      : [...autoConfig.sequenceTemplateIds, templateId];
    setAutoConfig({ ...autoConfig, sequenceTemplateIds: next });
    setAutoMessage("");
    setAutoError("");
  }

  function toSavePayload(config: AutomationConfig): Record<string, unknown> {
    return {
      ...config,
      campaignId: config.id,
      sequenceTemplateIds: config.mode === "sequence" ? config.sequenceTemplateIds : [],
      singleTemplateId: config.mode === "single" ? config.singleTemplateId : "",
      groupId: config.audience === "group" ? config.groupId : "",
    };
  }

  function mergeConfigIntoList(configs: AutomationConfig[], nextConfig: AutomationConfig | null | undefined) {
    if (!nextConfig) return configs;
    const withoutSelection = configs.filter((config) => config.id !== nextConfig.id);
    return [nextConfig, ...withoutSelection];
  }

  async function saveAutomation() {
    if (!autoConfig) return;
    if (automationValidationError) {
      setAutoError(automationValidationError);
      return;
    }
    setAutoError("");
    setAutoMessage("");
    const payload = toSavePayload(autoConfig);
    const res = await fetch("/api/crm/automation/campaign", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await readCrmResponseJson<{
      ok?: boolean;
      configs?: AutomationConfig[];
      config?: AutomationConfig;
      nextRunAt?: string;
      message?: string;
    }>(res);
    if (!res.ok || !json.ok || !json.config) {
      setAutoError(json.message || "Save failed.");
      return;
    }
    setAutomations(mergeConfigIntoList(json.configs || [], json.config));
    applySelectedConfig(json.config);
    if (json.nextRunAt) setAutoNextRun(String(json.nextRunAt));
    setAutoMessage("Saved.");
    void loadAutomationDetail(json.config.id);
  }

  async function toggleEnabled(nextEnabled: boolean) {
    if (!autoConfig) return;
    if (autoConfig.enabled === nextEnabled) return;
    const nextConfig: AutomationConfig = { ...autoConfig, enabled: nextEnabled };
    setAutoConfig(nextConfig);
    setAutoError("");
    setAutoMessage("");
    setAutoToggling(true);
    try {
      const res = await fetch("/api/crm/automation/campaign", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toSavePayload(nextConfig)),
      });
      const json = await readCrmResponseJson<{
        ok?: boolean;
        configs?: AutomationConfig[];
        config?: AutomationConfig;
        nextRunAt?: string;
        message?: string;
      }>(res);
      if (!res.ok || !json.ok || !json.config) {
        setAutoConfig(autoConfig);
        setAutoError(json.message || "Could not update automation status.");
        return;
      }
      setAutomations(mergeConfigIntoList(json.configs || [], json.config));
      applySelectedConfig(json.config);
      if (json.nextRunAt) setAutoNextRun(String(json.nextRunAt));
      setAutoMessage(json.config.enabled ? "Automation turned On." : "Automation turned Off.");
      void loadAutomationDetail(json.config.id);
    } finally {
      setAutoToggling(false);
    }
  }

  async function createAutomation() {
    if (!showCreateDays) {
      openCreateDayPicker();
      return;
    }
    if (!createDaysUtc.length) {
      setAutoError("Pick at least one send day for the new automation.");
      return;
    }
    const createConflicts = findDayConflicts(createDaysUtc, daySlots);
    const conflictMsg = dayConflictMessage(createConflicts);
    if (conflictMsg) {
      setAutoError(conflictMsg);
      return;
    }
    setAutoError("");
    setAutoMessage("");
    const res = await fetch("/api/crm/automation/campaign", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create",
        name: newAutomationName.trim() || undefined,
        sendDaysUtc: createDaysUtc,
      }),
    });
    const json = await readCrmResponseJson<{
      ok?: boolean;
      configs?: AutomationConfig[];
      config?: AutomationConfig;
      nextRunAt?: string;
      message?: string;
    }>(res);
    if (!res.ok || !json.ok || !json.config) {
      setAutoError(json.message || "Could not create automation.");
      return;
    }
    setAutomations(mergeConfigIntoList(json.configs || [], json.config));
    applySelectedConfig(json.config);
    if (json.nextRunAt) setAutoNextRun(String(json.nextRunAt));
    setAutoOverview(null);
    setAuditRows([]);
    setNewAutomationName("");
    setShowCreateDays(false);
    setCreateDaysUtc([]);
    setAutoMessage(
      `Automation created on ${json.config.sendDaysUtc.map((d) => formatWeekday(d)).join(" & ")}. Assign one template per send day, then Save.`,
    );
  }

  function selectAutomation(campaignId: string) {
    const found = automations.find((a) => a.id === campaignId);
    if (found) applySelectedConfig(found);
    setAutoOverview(null);
    setAuditRows([]);
    setAutoMessage("");
    setAutoError("");
  }

  async function deleteAutomation() {
    if (!autoConfig) return;
    const label = autoConfig.name || "this automation";
    if (!window.confirm(`Delete “${label}”? This cannot be undone. Turn Off instead if you only want to pause sends.`)) {
      return;
    }
    setAutoError("");
    setAutoMessage("");
    const deletedId = autoConfig.id;
    const res = await fetch("/api/crm/automation/campaign", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete", campaignId: deletedId }),
    });
    const json = await readCrmResponseJson<{
      ok?: boolean;
      configs?: AutomationConfig[];
      config?: AutomationConfig | null;
      message?: string;
    }>(res);
    if (!res.ok || !json.ok) {
      setAutoError(json.message || "Could not delete automation.");
      return;
    }
    const configs = json.configs || [];
    setAutomations(configs);
    if (json.config) {
      applySelectedConfig(json.config);
      void loadAutomationDetail(json.config.id);
    } else {
      setAutoConfig(null);
      setSelectedAutomationId("");
      setAutoOverview(null);
      setAuditRows([]);
      setAutoNextRun("");
    }
    setAutoMessage("Automation deleted.");
  }

  async function runAutomationNow() {
    if (!autoConfig) return;
    if (automationValidationError) {
      setAutoError(automationValidationError);
      return;
    }

    setAutoError("");
    setAutoMessage("");
    setAutoRunning(true);

    let batch = 0;
    let totalSent = 0;
    let totalFailed = 0;
    let totalSkipped = 0;
    let totalAttempted = 0;
    let lastResult: {
      sent?: number;
      failed?: number;
      skipped?: number;
      audienceSize?: number;
      audience?: string;
      groupId?: string;
      groupMemberCount?: number;
      hasMore?: boolean;
      batchSize?: number;
      remaining?: number;
      primaryFailureReason?: string;
      reason?: string;
    } | null = null;

    while (true) {
      batch += 1;
      const res = await fetch("/api/crm/automation/campaign/run", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: autoConfig.id,
          config: {
            ...autoConfig,
            sequenceTemplateIds:
              autoConfig.mode === "sequence" ? autoConfig.sequenceTemplateIds : [],
            singleTemplateId: autoConfig.mode === "single" ? autoConfig.singleTemplateId : "",
            groupId: autoConfig.audience === "group" ? autoConfig.groupId : "",
          },
        }),
      });
      const json = await readCrmResponseJson<{
        ok?: boolean;
        result?: {
          sent?: number;
          failed?: number;
          skipped?: number;
          audienceSize?: number;
          audience?: string;
          groupId?: string;
          groupMemberCount?: number;
          hasMore?: boolean;
          batchSize?: number;
          remaining?: number;
          primaryFailureReason?: string;
          reason?: string;
        };
        message?: string;
      }>(res);

      if (!res.ok || !json.ok || !json.result) {
        setAutoError(json.message || "Run failed.");
        break;
      }

      const r = json.result;
      totalSent += r.sent || 0;
      totalFailed += r.failed || 0;
      totalSkipped += r.skipped || 0;
      totalAttempted += r.sent !== undefined || r.failed !== undefined ? (r.sent || 0) + (r.failed || 0) + (r.skipped || 0) : 0;
      lastResult = r;

      const batchSize = r.batchSize ?? ((r.sent || 0) + (r.failed || 0) + (r.skipped || 0));
      const openCount = typeof r.remaining === "number" ? r.remaining : undefined;
      const batchParts = [`Batch ${batch}`];
      if (typeof batchSize === "number") {
        batchParts.push(`${batchSize} processed`);
      }
      if (typeof r.sent === "number") {
        batchParts.push(`${r.sent} sent`);
      }
      if (typeof r.failed === "number" && r.failed > 0) {
        batchParts.push(`${r.failed} failed`);
      }
      if (typeof r.skipped === "number" && r.skipped > 0) {
        batchParts.push(`${r.skipped} skipped`);
      }
      if (typeof openCount === "number") {
        batchParts.push(`${openCount} remaining`);
      }
      const totals = `Total so far: ${totalSent} sent, ${totalFailed} failed, ${totalSkipped} skipped`;
      setAutoMessage(`${batchParts.join(" — ")}. ${totals}.`);

      if (r.reason === "run_in_progress") {
        setAutoError("Automation run already in progress. Wait for it to finish before running again.");
        break;
      }
      if (r.reason === "automation_disabled_during_run" || r.reason === "automation_disabled") {
        setAutoMessage("Automation is Off, so sending stopped.");
        break;
      }
      if (r.failed ? r.sent === 0 : false) {
        setAutoError(`Run stopped: ${formatSmtpErrorForUser(r.primaryFailureReason || "send_failed")}`);
        break;
      }

      if (!r.hasMore) {
        const parts = [`${totalSent} sent`, `${totalFailed} failed`, `${totalSkipped} skipped`];
        if (typeof r.audienceSize === "number") {
          parts.push(`${r.audienceSize} in audience`);
        }
        if (r.audience === "group" && typeof r.groupMemberCount === "number") {
          parts.push(`group has ${r.groupMemberCount} email${r.groupMemberCount === 1 ? "" : "s"}`);
        }
        setAutoMessage(`Done — ${parts.join(", ")}.`);
        break;
      }

      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    setAutoRunning(false);
    void loadAutomationDetail(autoConfig.id);
  }

  function onAudienceChange(audience: AutomationConfig["audience"]) {
    if (!autoConfig) return;
    if (audience === "new_leads") {
      setAutoConfig({
        ...autoConfig,
        audience,
        mode: "sequence",
        sequenceTemplateIds: WSNH_NEW_LEAD_SEQUENCE_IDS,
        minGapDays: 2,
        sequenceGapDays: [2, 2, 3, 4],
      });
      return;
    }
    if (audience === "existing_contacts") {
      setAutoConfig({
        ...autoConfig,
        audience,
        mode: "sequence",
        sequenceTemplateIds: WSNH_REENGAGEMENT_SEQUENCE_IDS,
        minGapDays: 4,
        sequenceGapDays: [4, 4, 4, 4],
      });
      return;
    }
    setAutoConfig({
      ...autoConfig,
      audience,
      groupId: audience === "group" ? autoConfig.groupId || groups[0]?.id || "" : "",
    });
  }

  const selectedGroup = groups.find((g) => g.id === autoConfig?.groupId);
  const lastRun = autoOverview?.recentRuns[0];

  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <p className={styles.kicker}>CRM</p>
        <h1 className={styles.title}>Campaign send</h1>
        <p className={styles.lead}>
          Configure audience, templates, and schedule (UTC), then set a campaign to <strong>On</strong> and{" "}
          <strong>Save</strong>. Enabled campaigns send automatically once per day (Vercel runs the check around{" "}
          <strong>23:30 UTC</strong> — set your send time earlier that day). Use <strong>Run now</strong> for an
          immediate test send.{" "}
          <Link href="/crm/templates">Templates & bulk send</Link> are on a separate page.
        </p>
      </header>

      {autoMessage ? <p className={styles.bannerOk}>{autoMessage}</p> : null}
      {autoError ? <p className={styles.bannerErr}>{autoError}</p> : null}

      <div className={styles.createBar}>
        <div className={`${styles.field} ${styles.fieldGrow}`}>
          <label htmlFor="new-auto-name">New automation</label>
          <input
            id="new-auto-name"
            placeholder="e.g. Welcome series — Tuesday & Friday"
            value={newAutomationName}
            onChange={(e) => setNewAutomationName(e.target.value)}
          />
        </div>
        {!showCreateDays ? (
          <button type="button" className={`${styles.btn} ${styles.btnSecondary}`} onClick={() => openCreateDayPicker()}>
            Choose days…
          </button>
        ) : null}
        <button type="button" className={`${styles.btn} ${styles.btnSecondary}`} onClick={() => void createAutomation()}>
          {showCreateDays ? "Create automation" : "Create"}
        </button>
        {showCreateDays ? (
          <button type="button" className={styles.linkBtn} onClick={() => cancelCreateDayPicker()}>
            Cancel
          </button>
        ) : null}
      </div>
      {showCreateDays ? (
        <div className={styles.createDaysPanel}>
          <p className={styles.createDaysLead}>
            Pick send days for this automation. Days already used by another campaign are blocked so you do not bulk-send
            everyone on the same day.
          </p>
          <div className={styles.dayRow}>
            {WEEKDAYS.map(([day, label]) => {
              const usedBy = dayOccupancy.get(day);
              const blocked = Boolean(usedBy?.length);
              const selected = createDaysUtc.includes(day);
              return (
                <button
                  key={`create-${day}`}
                  type="button"
                  disabled={blocked}
                  title={blocked ? `Used by ${usedBy?.map((c) => c.name).join(", ")}` : undefined}
                  className={
                    blocked
                      ? styles.dayBtnBlocked
                      : selected
                        ? styles.dayBtnOn
                        : styles.dayBtn
                  }
                  onClick={() => toggleCreateDay(day)}
                  aria-pressed={selected}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className={styles.muted}>
            Suggested: {suggestSendDays(2, daySlots).map((d) => formatWeekday(d)).join(" & ")}. Typical setup: 2 days per
            automation, 1 template per day.
          </p>
        </div>
      ) : null}

      {loading ? (
        <p className={styles.muted}>Loading…</p>
      ) : (
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <div className={styles.sidebarHead}>All automations ({automations.length})</div>
            <div className={styles.campaignList}>
              {automations.length ? (
                automations.map((a) => {
                  const active = a.id === selectedAutomationId;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      className={active ? `${styles.campaignBtn} ${styles.campaignBtnActive}` : styles.campaignBtn}
                      onClick={() => void selectAutomation(a.id)}
                    >
                      <span className={styles.campaignName}>{a.name}</span>
                      <span className={styles.campaignMeta}>
                        <span className={a.enabled ? styles.pillOn : styles.pillOff}>
                          {a.enabled ? "On" : "Off"}
                        </span>
                        {a.sendDaysUtc.length ? (
                          <span className={styles.campaignHint}>
                            {a.sendDaysUtc.map((d) => formatWeekday(d)).join(" · ")}
                          </span>
                        ) : null}
                      </span>
                    </button>
                  );
                })
              ) : (
                <p className={styles.emptyList}>No automations yet. Create one above.</p>
              )}
            </div>
          </aside>

          <div className={styles.editor}>
            {!autoConfig ? (
              <p className={styles.editorEmpty}>Select or create an automation.</p>
            ) : (
              <>
                <div className={styles.editorTop}>
                  <h2 className={styles.editorTitle}>{autoConfig.name}</h2>
                  <div className={styles.editorActions}>
                    <div className={styles.toggle} role="group" aria-label="Automatic sends on or off">
                      <button
                        type="button"
                        className={autoConfig.enabled ? styles.toggleBtnOn : styles.toggleBtn}
                        onClick={() => void toggleEnabled(true)}
                        disabled={autoToggling}
                      >
                        On
                      </button>
                      <button
                        type="button"
                        className={!autoConfig.enabled ? styles.toggleBtnOn : styles.toggleBtn}
                        onClick={() => void toggleEnabled(false)}
                        disabled={autoToggling}
                      >
                        Off
                      </button>
                    </div>
                    <button
                      type="button"
                      className={`${styles.btn} ${styles.btnSecondary}`}
                      onClick={() => void saveAutomation()}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className={`${styles.btn} ${styles.btnPrimary}`}
                      onClick={() => void runAutomationNow()}
                      disabled={autoRunning || Boolean(automationValidationError)}
                    >
                      {autoRunning ? "Running…" : "Run now"}
                    </button>
                    <button
                      type="button"
                      className={`${styles.btn} ${styles.btnDanger}`}
                      onClick={() => void deleteAutomation()}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className={styles.stats} aria-busy={detailLoading}>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Next auto run (UTC)</span>
                    <span className={styles.statValue}>{fmtWhen(autoNextRun || null)}</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Last run</span>
                    <span className={styles.statValue}>
                      {detailLoading ? "…" : fmtWhen(autoOverview?.lastRunAt)}
                    </span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Last batch</span>
                    <span className={styles.statValue}>
                      {detailLoading
                        ? "…"
                        : lastRun
                          ? `${lastRun.sent} sent · ${lastRun.failed} failed`
                          : "No runs yet"}
                    </span>
                  </div>
                </div>
                {detailLoading ? <p className={styles.detailLoading}>Loading stats…</p> : null}

                <section className={styles.section}>
                  <h3 className={styles.sectionTitle}>Basics</h3>
                  <div className={styles.grid2}>
                    <div className={styles.field}>
                      <label htmlFor="auto-name">Name</label>
                      <input
                        id="auto-name"
                        value={autoConfig.name}
                        onChange={(e) => setAutoConfig({ ...autoConfig, name: e.target.value })}
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="auto-audience">Who receives emails</label>
                      <select
                        id="auto-audience"
                        value={autoConfig.audience}
                        onChange={(e) => onAudienceChange(e.target.value as AutomationConfig["audience"])}
                      >
                        <option value="follow_up_queue">Follow-up queue</option>
                        <option value="new_leads">New leads (nurture sequence)</option>
                        <option value="existing_contacts">Existing contacts (re-engagement)</option>
                        <option value="all">All contacts</option>
                        <option value="group">One group</option>
                      </select>
                    </div>
                  </div>
                  {autoConfig.audience === "group" ? (
                    <div className={`${styles.field} ${styles.spaced}`}>
                      <label htmlFor="auto-group">Group</label>
                      <select
                        id="auto-group"
                        value={autoConfig.groupId}
                        onChange={(e) => setAutoConfig({ ...autoConfig, groupId: e.target.value })}
                      >
                        <option value="">Select group…</option>
                        {groups.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.name} ({g.memberCount})
                          </option>
                        ))}
                      </select>
                      {selectedGroup ? (
                        <p className={styles.muted}>
                          This run targets {selectedGroup.memberCount} address
                          {selectedGroup.memberCount === 1 ? "" : "es"} in “{selectedGroup.name}”. Save before leaving
                          the page.
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </section>

                <section className={styles.section}>
                  <h3 className={styles.sectionTitle}>What to send</h3>
                  <div className={styles.grid2}>
                    <div className={styles.field}>
                      <label htmlFor="auto-mode">Send mode</label>
                      <select
                        id="auto-mode"
                        value={autoConfig.mode}
                        onChange={(e) =>
                          setAutoConfig({ ...autoConfig, mode: e.target.value as "single" | "sequence" })
                        }
                      >
                        <option value="sequence">One template per send day</option>
                        <option value="single">Same template every run</option>
                      </select>
                    </div>
                    {autoConfig.mode === "single" ? (
                      <div className={styles.field}>
                        <label htmlFor="auto-single-tpl">Template</label>
                        <select
                          id="auto-single-tpl"
                          value={autoConfig.singleTemplateId}
                          onChange={(e) => setAutoConfig({ ...autoConfig, singleTemplateId: e.target.value })}
                        >
                          <option value="">Select…</option>
                          {templates.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : null}
                  </div>
                  {autoConfig.mode === "sequence" ? (
                    <>
                      <p className={`${styles.fieldLabel} ${styles.spacedSm}`}>
                        Templates in send-day order (1st selected = earliest weekday above, 2nd = next day, etc.)
                      </p>
                      <div className={styles.sequenceActions}>
                        <button
                          type="button"
                          className={styles.linkBtn}
                          onClick={() =>
                            setAutoConfig({
                              ...autoConfig,
                              mode: "sequence",
                              sequenceTemplateIds: [...HOST_EARN_NOSHOW_SEQUENCE_IDS] as string[],
                              sequenceGapDays: [2, 2, 3, 4],
                              minGapDays: 2,
                            })
                          }
                        >
                          Host &amp; Earn no-show (5)
                        </button>
                        <button
                          type="button"
                          className={styles.linkBtn}
                          onClick={() =>
                            setAutoConfig({ ...autoConfig, sequenceTemplateIds: templates.map((t) => t.id) })
                          }
                        >
                          Select all
                        </button>
                        <button
                          type="button"
                          className={styles.linkBtn}
                          onClick={() => setAutoConfig({ ...autoConfig, sequenceTemplateIds: [] })}
                        >
                          Clear
                        </button>
                      </div>
                      <div className={styles.sequenceBox}>
                        {templates.map((t) => (
                          <label key={t.id} className={styles.chip}>
                            <input
                              type="checkbox"
                              checked={autoConfig.sequenceTemplateIds.includes(t.id)}
                              onChange={() => toggleSequenceTemplate(t.id)}
                            />
                            {t.label}
                          </label>
                        ))}
                      </div>
                      {sequenceFlowPreview ? <p className={styles.flowHint}>{sequenceFlowPreview}</p> : null}
                    </>
                  ) : null}
                </section>

                <section className={styles.section}>
                  <h3 className={styles.sectionTitle}>Send days (UTC)</h3>
                  <p className={styles.muted}>
                    Each automation should use its own weekdays (e.g. Automation 1: Tue & Fri, Automation 2: Mon & Thu).
                    On each send day, the matching template in your sequence is sent (1st day → 1st template, 2nd day →
                    2nd template).
                  </p>
                  {automations.length > 1 ? (
                    <p className={styles.dayLegend}>
                      {Array.from(dayOccupancy.entries())
                        .sort(([a], [b]) => a - b)
                        .map(([day, campaigns]) => `${formatWeekday(day)}: ${campaigns.map((c) => c.name).join(", ")}`)
                        .join(" · ") || "No days claimed yet."}
                    </p>
                  ) : null}
                  <p className={styles.fieldLabel}>Days for this automation</p>
                  <div className={styles.dayRow}>
                    {WEEKDAYS.map(([day, label]) => {
                      const usedBy = dayOccupancy.get(day);
                      const blocked = Boolean(usedBy?.length);
                      const selected = autoConfig.sendDaysUtc.includes(day);
                      return (
                        <button
                          key={day}
                          type="button"
                          disabled={blocked && !selected}
                          title={blocked ? `Used by ${usedBy?.map((c) => c.name).join(", ")}` : undefined}
                          className={
                            blocked && !selected
                              ? styles.dayBtnBlocked
                              : selected
                                ? styles.dayBtnOn
                                : styles.dayBtn
                          }
                          onClick={() => toggleAutomationDay(day)}
                          aria-pressed={selected}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  {currentDayConflicts.length ? (
                    <p className={styles.dayWarn}>{dayConflictMessage(currentDayConflicts)}</p>
                  ) : null}
                  <div className={`${styles.grid3} ${styles.spaced}`}>
                    <div className={styles.field}>
                      <label htmlFor="auto-date-list">Specific dates (optional)</label>
                      <input
                        id="auto-date-list"
                        placeholder="2026-07-20, 2026-07-22"
                        value={autoConfig.sendDatesUtc.join(", ")}
                        onChange={(e) => {
                          const next = e.target.value
                            .split(",")
                            .map((part) => part.trim())
                            .filter(Boolean);
                          setAutoConfig({ ...autoConfig, sendDatesUtc: next });
                        }}
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="auto-hour">Hour</label>
                      <input
                        id="auto-hour"
                        type="number"
                        min={0}
                        max={23}
                        value={autoConfig.sendHourUtc}
                        onChange={(e) =>
                          setAutoConfig({ ...autoConfig, sendHourUtc: Number(e.target.value || 0) })
                        }
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="auto-minute">Minute</label>
                      <input
                        id="auto-minute"
                        type="number"
                        min={0}
                        max={59}
                        value={autoConfig.sendMinuteUtc}
                        onChange={(e) =>
                          setAutoConfig({ ...autoConfig, sendMinuteUtc: Number(e.target.value || 0) })
                        }
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="auto-max">Max per run</label>
                      <input
                        id="auto-max"
                        type="number"
                        min={1}
                        max={1000}
                        value={autoConfig.maxPerRun}
                        onChange={(e) =>
                          setAutoConfig({ ...autoConfig, maxPerRun: Number(e.target.value || 1) })
                        }
                      />
                    </div>
                  </div>
                  <div className={`${styles.field} ${styles.spaced} ${styles.narrowField}`}>
                    <label htmlFor="auto-gap">Min days between emails</label>
                    <input
                      id="auto-gap"
                      type="number"
                      min={0}
                      max={30}
                      value={autoConfig.minGapDays}
                      onChange={(e) =>
                        setAutoConfig({ ...autoConfig, minGapDays: Number(e.target.value || 0) })
                      }
                    />
                  </div>
                </section>

                <section className={styles.section}>
                  <h3 className={styles.sectionTitle}>Stop sending when</h3>
                  <div className={styles.grid2}>
                    <div className={styles.field}>
                      <label htmlFor="auto-stop-reply">Contact replied</label>
                      <select
                        id="auto-stop-reply"
                        value={autoConfig.stopWhenReplied ? "yes" : "no"}
                        onChange={(e) =>
                          setAutoConfig({ ...autoConfig, stopWhenReplied: e.target.value === "yes" })
                        }
                      >
                        <option value="yes">Stop automation</option>
                        <option value="no">Keep sending</option>
                      </select>
                    </div>
                  </div>
                  <p className={`${styles.fieldLabel} ${styles.spacedSm}`}>
                    Or contact status is
                  </p>
                  <div className={styles.chipRow}>
                    {STOP_STATUSES.map((status) => (
                      <label key={status} className={styles.chip}>
                        <input
                          type="checkbox"
                          checked={autoConfig.stopOnStatuses.includes(status)}
                          onChange={() => toggleStopStatus(status)}
                        />
                        {status}
                      </label>
                    ))}
                  </div>
                </section>

                {automationValidationError ? (
                  <p className={styles.bannerErr}>{automationValidationError}</p>
                ) : null}

                {detailLoading && !autoOverview ? (
                  <section className={styles.section}>
                    <h3 className={styles.sectionTitle}>Contacts in this automation</h3>
                    <p className={styles.muted}>Loading contact stats…</p>
                  </section>
                ) : null}
                {autoOverview ? (
                  <section className={styles.section}>
                    <h3 className={styles.sectionTitle}>Contacts in this automation</h3>
                    <p className={styles.muted}>
                      {autoOverview.trackedContacts} tracked · {autoOverview.activeContacts} active ·{" "}
                      {autoOverview.stoppedContacts} stopped
                    </p>
                    {autoOverview.recentRuns.length ? (
                      <ul className={styles.runsList}>
                        {autoOverview.recentRuns.map((run) => (
                          <li key={`${run.runAt}-${run.mode}`}>
                            <span>
                              {fmtWhen(run.runAt)} · {run.mode}
                            </span>
                            <span>
                              {run.sent} sent / {run.failed} failed / {run.skipped} skipped
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ) : null}

                <section className={styles.section}>
                  <h3 className={styles.sectionTitle}>Recent deliveries</h3>
                  {detailLoading && !auditRows.length ? (
                    <p className={styles.muted}>Loading delivery log…</p>
                  ) : auditRows.length ? (
                    <div className={styles.auditWrap}>
                      <table className={styles.auditTable}>
                        <thead>
                          <tr>
                            <th>Email</th>
                            <th>Subject</th>
                            <th>When</th>
                          </tr>
                        </thead>
                        <tbody>
                          {auditRows.map((row) => (
                            <tr key={row.id}>
                              <td>{row.email}</td>
                              <td title={row.subject}>{row.subject}</td>
                              <td>{fmtWhen(row.sentAt)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className={styles.muted}>No sends recorded yet. Use Run now to test.</p>
                  )}
                </section>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
