"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { isLikelySpamEmailPattern, nameFromEmailLocal } from "@/lib/data-policy";
import { readCrmResponseJson } from "@/lib/crm-parse-response";

import styles from "./crm-app.module.css";

type Contact = {
  email: string;
  name: string;
  phone?: string;
  sources: string[];
  firstSeen: string;
  lastInbound: string;
  lastOutbound: string | null;
  outboundCount: number;
  status: string;
  note: string;
  platformSource: string;
  howMet: string;
  interestArea: string;
  conversationNotes: string;
  leadReceivedAt: string;
  lastManualFollowUpAt?: string | null;
  nurtureSmore: boolean;
  nurtureHitList: boolean;
  nurtureConstantContact: boolean;
  needsFollowUp: boolean;
  daysSinceFollowUpClock: number;
  followUpUrgent: boolean;
  daysSinceInbound: number;
  daysSinceOutbound: number | null;
  statusUpdatedAt?: string;
  lastReplyAt?: string | null;
  daysSinceReply?: number | null;
  daysSinceNoReply?: number | null;
};

type Template = {
  id: string;
  label: string;
  description: string;
  subject: string;
  body: string;
};

type Group = {
  id: string;
  name: string;
  memberCount: number;
};

type SourceOption = {
  id: string;
  key: string;
  label: string;
};

type ContactTimelineEntry = {
  at: string;
  type: string;
  title: string;
  detail: string;
};

type CrmAppProps = {
  title: string;
  subtitle?: string;
  showTemplates?: boolean;
};

const fetchOpts: RequestInit = { credentials: "include" };

const DEFAULT_PAGE_SIZE = 25;
type ContactsView = "all" | "queue" | "stale" | "groups";

function contactsListHref(view: ContactsView, page: number) {
  const q = new URLSearchParams();
  if (view !== "all") q.set("view", view);
  if (page > 1) q.set("page", String(page));
  const s = q.toString();
  return `/crm/contacts${s ? `?${s}` : ""}`;
}

function formatManualLogDate(iso: string | null | undefined): string | null {
  const raw = String(iso ?? "").trim();
  if (!raw) return null;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString();
}

export function CrmApp({ title, subtitle, showTemplates = true }: CrmAppProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const viewParam = searchParams.get("view");
  const activeView: ContactsView =
    viewParam === "queue" || viewParam === "stale" || viewParam === "groups" ? viewParam : "all";
  const filter: "all" | "queue" | "stale" = activeView === "groups" ? "all" : activeView;
  const pageFromUrl = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    total: 0,
    pageCount: 1,
  });
  const [templates, setTemplates] = useState<Template[]>([]);
  const [followUpDays, setFollowUpDays] = useState(10);
  const [counts, setCounts] = useState({ total: 0, needsFollowUp: 0, stale30: 0 });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  /** Inline feedback inside contact detail modal (header is behind modal overlay). */
  const [detailModalError, setDetailModalError] = useState<string | null>(null);
  const [detailSaveHint, setDetailSaveHint] = useState<string | null>(null);
  const [detailSaving, setDetailSaving] = useState(false);
  const [detailFollowUpHint, setDetailFollowUpHint] = useState<string | null>(null);
  /** Row-level confirmation after quick "Log ✓". */
  const [quickLogEmail, setQuickLogEmail] = useState<string | null>(null);
  const [quickLogPending, setQuickLogPending] = useState<string | null>(null);

  const [sendOpen, setSendOpen] = useState(false);
  const [sentConfirmOpen, setSentConfirmOpen] = useState(false);
  const [sentConfirmText, setSentConfirmText] = useState("");
  const [sendEmail, setSendEmail] = useState("");
  const [sendName, setSendName] = useState("");
  const [sendTemplateId, setSendTemplateId] = useState("");
  const [customSubject, setCustomSubject] = useState("");
  const [customBody, setCustomBody] = useState("");

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailTimeline, setDetailTimeline] = useState<ContactTimelineEntry[]>([]);
  const [detailEmail, setDetailEmail] = useState("");
  const [detailName, setDetailName] = useState("");
  const [detailPhone, setDetailPhone] = useState("");
  const [detailStatus, setDetailStatus] = useState("new");
  const [detailNote, setDetailNote] = useState("");
  const [platformSource, setPlatformSource] = useState("");
  const [howMet, setHowMet] = useState("");
  const [interestArea, setInterestArea] = useState("");
  const [conversationNotes, setConversationNotes] = useState("");
  const [leadReceivedAt, setLeadReceivedAt] = useState("");
  const [detailManualFollowUpAt, setDetailManualFollowUpAt] = useState("");
  const [nurtureSmore, setNurtureSmore] = useState(false);
  const [nurtureHitList, setNurtureHitList] = useState(false);
  const [nurtureConstantContact, setNurtureConstantContact] = useState(false);

  const [importCsv, setImportCsv] = useState("");
  const [importSource, setImportSource] = useState("");
  const [importGroup, setImportGroup] = useState("");
  const [importGroupId, setImportGroupId] = useState("");
  const [importGroupByColumn, setImportGroupByColumn] = useState("");
  const [importing, setImporting] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [importErr, setImportErr] = useState<string | null>(null);
  const [importDrag, setImportDrag] = useState(false);
  const importFileRef = useRef<HTMLInputElement>(null);
  const [addName, setAddName] = useState("");
  const [addEmail, setAddEmail] = useState("");
  const [addPhone, setAddPhone] = useState("");
  const [addStatus, setAddStatus] = useState("new");
  const [adding, setAdding] = useState(false);
  const [addMsg, setAddMsg] = useState<string | null>(null);
  const [addErr, setAddErr] = useState<string | null>(null);
  const [sources, setSources] = useState<SourceOption[]>([]);
  const [addSource, setAddSource] = useState("");
  const [newSource, setNewSource] = useState("");
  const [sourceMsg, setSourceMsg] = useState<string | null>(null);
  const [sourceErr, setSourceErr] = useState<string | null>(null);
  const [creatingSource, setCreatingSource] = useState(false);
  const [groups, setGroups] = useState<Group[]>([]);
  const [groupName, setGroupName] = useState("");
  const [groupCreating, setGroupCreating] = useState(false);
  const [groupAssigning, setGroupAssigning] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [groupContactEmail, setGroupContactEmail] = useState("");
  const [groupEmails, setGroupEmails] = useState<string[]>([]);
  const [groupContactSearch, setGroupContactSearch] = useState("");
  const [groupMsg, setGroupMsg] = useState<string | null>(null);
  const [groupErr, setGroupErr] = useState<string | null>(null);
  const [contactSearch, setContactSearch] = useState("");

  const applyCsvText = useCallback((text: string) => {
    setImportCsv(text);
    setImportMsg(null);
    setImportErr(null);
  }, []);

  const readCsvFile = useCallback(
    (file: File) => {
      if (!file.name.toLowerCase().endsWith(".csv") && !file.type.includes("csv") && !file.type.includes("text")) {
        setImportErr("Please drop a .csv or plain text file.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => applyCsvText(String(reader.result ?? ""));
      reader.onerror = () => setImportErr("Could not read that file.");
      reader.readAsText(file);
    },
    [applyCsvText],
  );

  const headers = useMemo(() => ({ "Content-Type": "application/json" }), []);

  const refreshGroups = useCallback(async () => {
    try {
      const gRes = await fetch("/api/crm/groups", { ...fetchOpts, cache: "no-store" });
      if (gRes.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      const gJson = (await gRes.json()) as { ok?: boolean; groups?: Group[] };
      if (gRes.ok && gJson.ok) {
        const list = gJson.groups || [];
        setGroups(list);
        setSelectedGroupId((prev) => {
          if (!prev) return list[0]?.id || "";
          if (list.some((g) => g.id === prev)) return prev;
          return list[0]?.id || "";
        });
      }
    } catch {
      // ignore and keep current UI state
    }
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const isGroupsView = activeView === "groups";
      const requestPage = isGroupsView ? 1 : pageFromUrl;
      const requestPageSize = isGroupsView ? 200 : DEFAULT_PAGE_SIZE;
      const qs = new URLSearchParams();
      if (filter === "queue") qs.set("view", "queue");
      if (filter === "stale") qs.set("view", "stale");
      qs.set("page", String(requestPage));
      qs.set("pageSize", String(requestPageSize));

      const [cRes, tRes] = await Promise.all([
        fetch(`/api/crm/contacts?${qs.toString()}`, fetchOpts),
        fetch("/api/crm/templates", fetchOpts),
      ]);
      const cJson = (await cRes.json()) as {
        ok?: boolean;
        contacts?: Contact[];
        followUpSilentDays?: number;
        counts?: { total: number; needsFollowUp: number; stale30?: number };
        pagination?: { page: number; pageSize: number; total: number; pageCount: number };
        message?: string;
      };
      const tJson = (await tRes.json()) as { ok?: boolean; templates?: Template[]; message?: string };
      if (cRes.status === 401 || tRes.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      if (!cRes.ok) throw new Error(cJson.message || "Failed to load contacts");
      if (!tRes.ok) throw new Error(tJson.message || "Failed to load templates");
      setContacts(cJson.contacts || []);
      setFollowUpDays(cJson.followUpSilentDays ?? 10);
      setCounts(
        cJson.counts
          ? {
              total: cJson.counts.total ?? 0,
              needsFollowUp: cJson.counts.needsFollowUp ?? 0,
              stale30: cJson.counts.stale30 ?? 0,
            }
          : { total: 0, needsFollowUp: 0, stale30: 0 },
      );
      setTemplates(tJson.templates || []);
      await refreshGroups();
      const sRes = await fetch("/api/crm/sources", fetchOpts);
      const sJson = (await sRes.json()) as { ok?: boolean; sources?: SourceOption[] };
      if (sRes.ok && sJson.ok) {
        const list = sJson.sources || [];
        setSources(list);
        if (!addSource && list.length) setAddSource(list[0].key);
      }
      if (cJson.pagination) {
        setPagination(cJson.pagination);
        if (!isGroupsView && cJson.pagination.page !== pageFromUrl) {
          router.replace(contactsListHref(activeView, cJson.pagination.page), { scroll: false });
        }
      } else {
        setPagination({
          page: requestPage,
          pageSize: requestPageSize,
          total: cJson.contacts?.length ?? 0,
          pageCount: 1,
        });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Load failed");
    } finally {
      setLoading(false);
    }
  }, [activeView, filter, pageFromUrl, refreshGroups, router]);

  useEffect(() => {
    if (templates.length > 0 && !sendTemplateId) {
      setSendTemplateId(templates[0].id);
    }
  }, [templates, sendTemplateId]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q?.trim()) setContactSearch(q.trim());
  }, [searchParams]);

  useEffect(() => {
    void loadGroupEmails(selectedGroupId);
  }, [selectedGroupId]);

  async function sendMail() {
    setError(null);
    setMessage(null);
    const body: Record<string, string> = { email: sendEmail, name: sendName };
    if (customSubject && customBody) {
      body.subject = customSubject;
      body.body = customBody;
    } else {
      body.templateId = sendTemplateId;
    }
    const res = await fetch("/api/crm/send", {
      method: "POST",
      headers,
      credentials: "include",
      body: JSON.stringify(body),
    });
    const json = (await res.json()) as { ok?: boolean; message?: string };
    if (res.status === 401) {
      window.location.href = "/crm/login";
      return;
    }
    if (!res.ok) {
      setError(json.message || "Send failed");
      return;
    }
    setMessage("Email sent and logged.");
    setSendOpen(false);
    setSentConfirmText(`Email sent to ${sendEmail}.`);
    setSentConfirmOpen(true);
    setCustomSubject("");
    setCustomBody("");
    await load();
  }

  async function setStatus(email: string, status: string, note: string) {
    setError(null);
    const res = await fetch("/api/crm/status", {
      method: "POST",
      headers,
      credentials: "include",
      body: JSON.stringify({ email, status, note }),
    });
    const json = await readCrmResponseJson<{ ok?: boolean; message?: string }>(res);
    if (res.status === 401) {
      window.location.href = "/crm/login";
      return;
    }
    if (!res.ok || json.ok === false) {
      setError(json.message || "Update failed");
      return;
    }
    await load();
  }

  function openSend(c: Contact) {
    setSendEmail(c.email);
    setSendName(c.name);
    setSendOpen(true);
  }

  function openDetail(c: Contact) {
    setDetailEmail(c.email);
    setDetailName(c.name || "");
    setDetailPhone("");
    setDetailStatus(c.status || "new");
    setDetailNote(c.note || "");
    setPlatformSource(c.platformSource || "");
    setHowMet(c.howMet || "");
    setInterestArea(c.interestArea || "");
    setConversationNotes(c.conversationNotes || "");
    setLeadReceivedAt(c.leadReceivedAt || "");
    setDetailManualFollowUpAt(c.lastManualFollowUpAt || "");
    setNurtureSmore(Boolean(c.nurtureSmore));
    setNurtureHitList(Boolean(c.nurtureHitList));
    setNurtureConstantContact(Boolean(c.nurtureConstantContact));
    setDetailModalError(null);
    setDetailSaveHint(null);
    setDetailFollowUpHint(null);
    setDetailSaving(false);
    setDetailOpen(true);
    setDetailLoading(true);
    setDetailTimeline([]);
    void (async () => {
      try {
        const res = await fetch(`/api/crm/contacts/${encodeURIComponent(c.email)}`, fetchOpts);
        if (res.status === 401) {
          window.location.href = "/crm/login";
          return;
        }
        const json = await readCrmResponseJson<{
          ok?: boolean;
          message?: string;
          contact?: Contact;
          timeline?: ContactTimelineEntry[];
        }>(res);
        if (!res.ok || !json.ok || !json.contact) {
          const msg =
            json.message || (res.ok ? "Could not load contact." : `Could not load contact (HTTP ${res.status}).`);
          setDetailModalError(msg);
          setError(msg);
          return;
        }
        setDetailModalError(null);
        setDetailName(json.contact.name || "");
        setDetailPhone(json.contact.phone || "");
        setDetailStatus(json.contact.status || "new");
        setDetailNote(json.contact.note || "");
        setPlatformSource(json.contact.platformSource || "");
        setHowMet(json.contact.howMet || "");
        setInterestArea(json.contact.interestArea || "");
        setConversationNotes(json.contact.conversationNotes || "");
        setLeadReceivedAt(json.contact.leadReceivedAt || "");
        setDetailManualFollowUpAt(json.contact.lastManualFollowUpAt || "");
        setNurtureSmore(Boolean(json.contact.nurtureSmore));
        setNurtureHitList(Boolean(json.contact.nurtureHitList));
        setNurtureConstantContact(Boolean(json.contact.nurtureConstantContact));
        setDetailTimeline(json.timeline || []);
      } finally {
        setDetailLoading(false);
      }
    })();
  }

  async function saveLeadDetails() {
    setError(null);
    setDetailModalError(null);
    setDetailSaveHint(null);
    setDetailFollowUpHint(null);
    setDetailSaving(true);
    try {
      const res = await fetch(`/api/crm/contacts/${encodeURIComponent(detailEmail)}`, {
        method: "PATCH",
        headers,
        credentials: "include",
        body: JSON.stringify({
          name: detailName,
          phone: detailPhone,
          status: detailStatus,
          note: detailNote,
          platformSource,
          howMet,
          interestArea,
          conversationNotes,
          leadReceivedAt,
          lastManualFollowUpAt: detailManualFollowUpAt.trim() || null,
          nurtureSmore,
          nurtureHitList,
          nurtureConstantContact,
        }),
      });
      const json = await readCrmResponseJson<{ ok?: boolean; message?: string }>(res);
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      if (!res.ok || json.ok === false) {
        const msg = json.message || "Save failed";
        setDetailModalError(msg);
        setError(msg);
        return;
      }
      setDetailSaveHint("Saved");
      setMessage(null);
      window.setTimeout(() => setDetailSaveHint(null), 6000);
      await load();
    } finally {
      setDetailSaving(false);
    }
  }

  async function markManualFollowUpNow() {
    setError(null);
    setDetailModalError(null);
    setDetailSaveHint(null);
    setDetailFollowUpHint(null);
    const res = await fetch(`/api/crm/contacts/${encodeURIComponent(detailEmail)}`, {
      method: "PATCH",
      headers,
      credentials: "include",
      body: JSON.stringify({ markManualFollowUp: true }),
    });
    const json = await readCrmResponseJson<{ ok?: boolean; message?: string }>(res);
    if (res.status === 401) {
      window.location.href = "/crm/login";
      return;
    }
    if (!res.ok || json.ok === false) {
      const msg = json.message || "Update failed";
      setDetailModalError(msg);
      setError(msg);
      return;
    }
    setDetailManualFollowUpAt(new Date().toISOString());
    setDetailFollowUpHint("Follow-up logged (saved with today’s date).");
    setMessage(null);
    window.setTimeout(() => setDetailFollowUpHint(null), 8000);
    await load();
  }

  async function clearManualFollowUpLog() {
    if (!window.confirm("Clear the saved manual follow-up date for this contact?")) return;
    setError(null);
    setDetailModalError(null);
    setDetailSaveHint(null);
    setDetailFollowUpHint(null);
    const res = await fetch(`/api/crm/contacts/${encodeURIComponent(detailEmail)}`, {
      method: "PATCH",
      headers,
      credentials: "include",
      body: JSON.stringify({ lastManualFollowUpAt: null }),
    });
    const json = await readCrmResponseJson<{ ok?: boolean; message?: string }>(res);
    if (res.status === 401) {
      window.location.href = "/crm/login";
      return;
    }
    if (!res.ok || json.ok === false) {
      const msg = json.message || "Update failed";
      setDetailModalError(msg);
      setError(msg);
      return;
    }
    setDetailManualFollowUpAt("");
    setDetailFollowUpHint("Manual follow-up date cleared.");
    setMessage(null);
    window.setTimeout(() => setDetailFollowUpHint(null), 8000);
    await load();
  }

  async function quickLogFollowUp(email: string) {
    setError(null);
    setQuickLogEmail(null);
    setQuickLogPending(email);
    try {
      const res = await fetch(`/api/crm/contacts/${encodeURIComponent(email)}`, {
        method: "PATCH",
        headers,
        credentials: "include",
        body: JSON.stringify({ markManualFollowUp: true }),
      });
      const json = await readCrmResponseJson<{ ok?: boolean; message?: string }>(res);
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      if (!res.ok || json.ok === false) {
        setError(json.message || "Update failed");
        return;
      }
      setQuickLogEmail(email);
      setMessage(null);
      window.setTimeout(() => setQuickLogEmail((cur) => (cur === email ? null : cur)), 5000);
      await load();
    } finally {
      setQuickLogPending(null);
    }
  }

  async function deleteContact(email: string) {
    if (!window.confirm(`Delete contact ${email}?`)) return;
    setError(null);
    setDetailModalError(null);
    const res = await fetch(`/api/crm/contacts/${encodeURIComponent(email)}`, {
      method: "DELETE",
      headers,
      credentials: "include",
    });
    const json = await readCrmResponseJson<{ ok?: boolean; message?: string }>(res);
    if (res.status === 401) {
      window.location.href = "/crm/login";
      return;
    }
    if (!res.ok || json.ok === false) {
      const msg = json.message || "Delete failed";
      setError(msg);
      if (detailOpen && detailEmail === email) setDetailModalError(msg);
      return;
    }
    setMessage("Contact deleted.");
    if (detailEmail === email) setDetailOpen(false);
    await load();
    await refreshGroups();
    if (selectedGroupId) {
      await loadGroupEmails(selectedGroupId);
    }
  }

  async function runImport(dryRun = false) {
    if (dryRun) setPreviewing(true);
    else setImporting(true);
    setImportMsg(null);
    setImportErr(null);
    try {
      const res = await fetch("/api/crm/contacts/import", {
        method: "POST",
        credentials: "include",
        headers,
        body: JSON.stringify({
          csv: importCsv,
          source: importSource,
          group: importGroup.trim() || groups.find((g) => g.id === importGroupId)?.name || "",
          groupByColumn: importGroupByColumn,
          dryRun,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        message?: string;
        dryRun?: boolean;
        imported?: number;
        created?: number;
        updated?: number;
        skipped?: number;
        grouped?: number;
        groupFailures?: number;
        wouldCreateGroups?: number;
        errors?: string[];
      };
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      if (!res.ok || !json.ok) {
        setImportErr(json.message || "Import failed.");
        return;
      }
      if (dryRun) {
        setImportMsg(
          `Preview only: ${json.imported ?? 0} rows (${json.created ?? 0} new, ${json.updated ?? 0} update), ${json.grouped ?? 0} group assignments, ${json.wouldCreateGroups ?? 0} new groups. No data saved.` +
            (json.errors?.length ? ` Notes: ${json.errors.slice(0, 3).join(" ")}` : ""),
        );
      } else {
        setImportMsg(
          `Imported ${json.imported ?? 0} (new ${json.created ?? 0}, updated ${json.updated ?? 0}), skipped ${json.skipped ?? 0}, group assignments ${json.grouped ?? 0}` +
            (json.groupFailures ? ` (${json.groupFailures} failed)` : "") +
            (json.errors?.length ? ` Notes: ${json.errors.slice(0, 3).join(" ")}` : ""),
        );
        setImportCsv("");
        setImportSource("");
        setImportGroup("");
        setImportGroupId("");
        setImportGroupByColumn("");
        await load();
      }
    } catch (e) {
      setImportErr(e instanceof Error ? e.message : "Import failed.");
    } finally {
      if (dryRun) setPreviewing(false);
      else setImporting(false);
    }
  }

  async function loadGroupEmails(groupId: string) {
    if (!groupId) {
      setGroupEmails([]);
      return;
    }
    const res = await fetch(`/api/crm/groups/members?groupId=${encodeURIComponent(groupId)}`, fetchOpts);
    if (res.status === 401) {
      window.location.href = "/crm/login";
      return;
    }
    const json = (await res.json()) as { ok?: boolean; emails?: string[] };
    if (res.ok && json.ok) setGroupEmails(json.emails || []);
  }

  async function removeContactFromGroup(groupId: string, email: string) {
    setGroupMsg(null);
    setGroupErr(null);
    const res = await fetch("/api/crm/groups/members", {
      method: "DELETE",
      credentials: "include",
      headers,
      body: JSON.stringify({ groupId, email }),
    });
    const json = (await res.json()) as { ok?: boolean; message?: string };
    if (res.status === 401) {
      window.location.href = "/crm/login";
      return;
    }
    if (!res.ok || !json.ok) {
      setGroupErr(json.message || "Could not remove contact from group.");
      return;
    }
    setGroupMsg("Contact removed from group.");
    await loadGroupEmails(groupId);
    await refreshGroups();
  }

  async function addContact() {
    setAdding(true);
    setAddMsg(null);
    setAddErr(null);
    try {
      const res = await fetch("/api/crm/contacts", {
        method: "POST",
        credentials: "include",
        headers,
        body: JSON.stringify({
          name: addName,
          email: addEmail,
          phone: addPhone,
          status: addStatus,
          source: addSource,
          groupId: selectedGroupId,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; contact?: { email?: string } };
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      if (!res.ok || !json.ok) {
        setAddErr(json.message || "Could not add contact.");
        return;
      }
      setAddMsg(`Contact added: ${json.contact?.email || addEmail}`);
      setAddName("");
      setAddEmail("");
      setAddPhone("");
      setAddStatus("new");
      setAddSource("");
      await load();
    } catch (e) {
      setAddErr(e instanceof Error ? e.message : "Could not add contact.");
    } finally {
      setAdding(false);
    }
  }

  async function createSource() {
    setCreatingSource(true);
    setSourceMsg(null);
    setSourceErr(null);
    try {
      const res = await fetch("/api/crm/sources", {
        method: "POST",
        credentials: "include",
        headers,
        body: JSON.stringify({ source: newSource }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; created?: boolean; source?: SourceOption };
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      if (!res.ok || !json.ok || !json.source) {
        setSourceErr(json.message || "Could not create source.");
        return;
      }
      setSourceMsg(json.created ? `Source created: ${json.source.key}` : `Source exists: ${json.source.key}`);
      setAddSource(json.source.key);
      setNewSource("");
      await load();
    } catch (e) {
      setSourceErr(e instanceof Error ? e.message : "Could not create source.");
    } finally {
      setCreatingSource(false);
    }
  }

  async function createGroup() {
    setGroupCreating(true);
    setGroupMsg(null);
    setGroupErr(null);
    try {
      const res = await fetch("/api/crm/groups", {
        method: "POST",
        credentials: "include",
        headers,
        body: JSON.stringify({ name: groupName }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; created?: boolean; group?: Group };
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      if (!res.ok || !json.ok || !json.group) {
        setGroupErr(json.message || "Could not create group.");
        return;
      }
      setGroupMsg(json.created ? `Group created: ${json.group.name}` : `Group exists: ${json.group.name}`);
      setGroupName("");
      await load();
      setSelectedGroupId(json.group.id);
      await loadGroupEmails(json.group.id);
    } catch (e) {
      setGroupErr(e instanceof Error ? e.message : "Could not create group.");
    } finally {
      setGroupCreating(false);
    }
  }

  async function deleteGroup(groupId: string) {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    if (!window.confirm(`Delete group "${group.name}"? This removes all memberships in this group.`)) return;
    setGroupMsg(null);
    setGroupErr(null);
    try {
      const res = await fetch("/api/crm/groups", {
        method: "DELETE",
        credentials: "include",
        headers,
        body: JSON.stringify({ groupId }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string };
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      if (!res.ok || !json.ok) {
        setGroupErr(json.message || "Could not delete group.");
        return;
      }
      setGroupMsg(`Group deleted: ${group.name}`);
      if (selectedGroupId === groupId) {
        const next = groups.find((g) => g.id !== groupId);
        setSelectedGroupId(next?.id || "");
        if (!next) setGroupEmails([]);
      }
      await load();
    } catch (e) {
      setGroupErr(e instanceof Error ? e.message : "Could not delete group.");
    }
  }

  async function addContactToGroup() {
    setGroupAssigning(true);
    setGroupMsg(null);
    setGroupErr(null);
    try {
      const res = await fetch("/api/crm/groups/members", {
        method: "POST",
        credentials: "include",
        headers,
        body: JSON.stringify({
          groupId: selectedGroupId,
          email: groupContactEmail,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string };
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      if (!res.ok || !json.ok) {
        setGroupErr(json.message || "Could not add contact to group.");
        return;
      }
      setGroupMsg("Contact added to group.");
      setGroupContactEmail("");
      await loadGroupEmails(selectedGroupId);
      await load();
    } catch (e) {
      setGroupErr(e instanceof Error ? e.message : "Could not add contact to group.");
    } finally {
      setGroupAssigning(false);
    }
  }

  const isGroupsView = activeView === "groups";
  const selectedGroup = groups.find((g) => g.id === selectedGroupId) || null;
  const filteredGroupEmails = useMemo(() => {
    const needle = groupContactSearch.trim().toLowerCase();
    if (!needle) return groupEmails;
    return groupEmails.filter((email) => email.toLowerCase().includes(needle));
  }, [groupEmails, groupContactSearch]);
  const filteredContacts = useMemo(() => {
    const needle = contactSearch.trim().toLowerCase();
    if (!needle) return contacts;
    return contacts.filter((c) => c.email.toLowerCase().includes(needle) || String(c.name || "").toLowerCase().includes(needle));
  }, [contacts, contactSearch]);

  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>
        <header className={styles.pageHeader}>
          <div>
            <p className={styles.kicker}>CRM</p>
            <h1 className={styles.title}>{title}</h1>
            {subtitle ? (
              <p className={styles.lead}>{subtitle}</p>
            ) : (
              <p className={styles.lead}>
                Leads from forms + funnel + Supabase. The <strong>Needs follow-up</strong> tab uses{" "}
                <code className={styles.codeInline}>CRM_FOLLOWUP_DAYS_SILENT</code> (default {followUpDays}d) since the{" "}
                <strong>latest</strong> of: last CRM-sent email, <strong>logged manual follow-up</strong>, or first
                activity — so personal outreach counts without linking company Gmail.
              </p>
            )}
          </div>
        </header>

        {message ? <p className={styles.success}>{message}</p> : null}
        {error ? <p className={styles.err}>{error}</p> : null}

        <details className={styles.importPanel}>
          <summary className={styles.importSummary}>Import contacts (CSV)</summary>
          <p className={styles.importHint}>
            Requires Supabase. First row: headers — use <code className={styles.codeInline}>email</code> (required),{" "}
            <code className={styles.codeInline}>name</code>, <code className={styles.codeInline}>phone</code>, optional{" "}
            <code className={styles.codeInline}>source</code>. Drag and drop a <code className={styles.codeInline}>.csv</code>{" "}
            exported from Excel (or paste rows manually). New contacts also appear from lead forms and funnel events.
          </p>
          <div
            className={`${styles.importDropzone} ${importDrag ? styles.importDropzoneActive : ""}`}
            onDragEnter={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setImportDrag(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setImportDrag(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setImportDrag(false);
              const f = e.dataTransfer.files?.[0];
              if (f) readCsvFile(f);
            }}
          >
            <p className={styles.importDropText}>Drop a CSV file here</p>
            <button
              type="button"
              className={styles.btnMini}
              onClick={() => importFileRef.current?.click()}
            >
              Choose file…
            </button>
            <input
              ref={importFileRef}
              type="file"
              accept=".csv,text/csv,text/plain"
              className={styles.importFileInput}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) readCsvFile(f);
                e.target.value = "";
              }}
            />
          </div>
          <textarea
            className={styles.importTextarea}
            placeholder={"email,name,source\nalex@company.com,Alex Johnson,accelerator_course_contacts"}
            value={importCsv}
            onChange={(e) => setImportCsv(e.target.value)}
            rows={5}
            spellCheck={false}
          />
          <input
            className={styles.input}
            placeholder="Optional source for all imported rows (e.g. accelerator_course_contacts)"
            value={importSource}
            onChange={(e) => setImportSource(e.target.value)}
          />
          <input
            className={styles.input}
            placeholder="Optional group for all imported rows (e.g. Accelerator Course Contacts)"
            value={importGroup}
            onChange={(e) => {
              setImportGroup(e.target.value);
              if (importGroupId) setImportGroupId("");
            }}
          />
          <select
            className={styles.select}
            value={importGroupId}
            onChange={(e) => {
              const id = e.target.value;
              setImportGroupId(id);
              if (!id) return;
              const selected = groups.find((g) => g.id === id);
              if (selected) setImportGroup(selected.name);
            }}
          >
            <option value="">Or pick existing group…</option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name} ({g.memberCount})
              </option>
            ))}
          </select>
          <input
            className={styles.input}
            placeholder="Optional group-by column header (e.g. lead status)"
            value={importGroupByColumn}
            onChange={(e) => setImportGroupByColumn(e.target.value)}
          />
          <div className={styles.importActions}>
            <button type="button" className={styles.btnMini} disabled={importing || !importCsv.trim()} onClick={() => void runImport()}>
              {importing ? "Importing…" : "Import"}
            </button>
            <button
              type="button"
              className={styles.btnGhost}
              disabled={previewing || importing || !importCsv.trim()}
              onClick={() => void runImport(true)}
            >
              {previewing ? "Previewing…" : "Preview (dry run)"}
            </button>
            {importMsg ? <span className={styles.importOk}>{importMsg}</span> : null}
            {importErr ? <span className={styles.importBad}>{importErr}</span> : null}
          </div>
        </details>

        <details className={styles.importPanel}>
          <summary className={styles.importSummary}>Add one contact</summary>
          <p className={styles.importHint}>
            Quick single-contact entry. Every contact must belong to a group.
          </p>
          <div className={styles.quickAddGrid}>
            <input
              className={styles.input}
              placeholder="Name"
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
            />
            <input
              className={styles.input}
              placeholder="Email (required)"
              value={addEmail}
              onChange={(e) => {
                const nextEmail = e.target.value;
                setAddEmail(nextEmail);
                if (!addName.trim()) {
                  const suggested = nameFromEmailLocal(nextEmail.trim().toLowerCase());
                  if (suggested) setAddName(suggested);
                }
              }}
            />
            <input
              className={styles.input}
              placeholder="Phone (optional)"
              value={addPhone}
              onChange={(e) => setAddPhone(e.target.value)}
            />
            <select className={styles.select} value={addSource} onChange={(e) => setAddSource(e.target.value)}>
              <option value="">Source (optional)</option>
              {sources.map((s) => (
                <option key={s.id} value={s.key}>
                  {s.key}
                </option>
              ))}
            </select>
            <select className={styles.select} value={addStatus} onChange={(e) => setAddStatus(e.target.value)}>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="no_reply">No reply</option>
              <option value="replied">Replied</option>
              <option value="discovery">Discovery call booked</option>
              <option value="client">Coaching client</option>
              <option value="dnd">Do not contact</option>
            </select>
            <select className={styles.select} value={selectedGroupId} onChange={(e) => setSelectedGroupId(e.target.value)}>
              <option value="">Group (required)</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name} ({group.memberCount})
                </option>
              ))}
            </select>
          </div>
          <div className={styles.quickAddGrid}>
            <input
              className={styles.input}
              placeholder="Create source (e.g. event:newsletter_subscribe)"
              value={newSource}
              onChange={(e) => setNewSource(e.target.value)}
            />
            <button
              type="button"
              className={styles.btnMini}
              disabled={creatingSource || !newSource.trim()}
              onClick={() => void createSource()}
            >
              {creatingSource ? "Creating…" : "Create source"}
            </button>
          </div>
          <div className={styles.importActions}>
            <button
              type="button"
              className={styles.btnMini}
              disabled={adding || !addEmail.trim() || !selectedGroupId}
              onClick={() => void addContact()}
            >
              {adding ? "Adding…" : "Add contact"}
            </button>
            {addMsg ? <span className={styles.importOk}>{addMsg}</span> : null}
            {addErr ? <span className={styles.importBad}>{addErr}</span> : null}
            {!selectedGroupId ? <span className={styles.importBad}>Select a group before adding a contact.</span> : null}
            {sourceMsg ? <span className={styles.importOk}>{sourceMsg}</span> : null}
            {sourceErr ? <span className={styles.importBad}>{sourceErr}</span> : null}
          </div>
        </details>

        {isGroupsView ? (
          <section className={styles.importPanel}>
            <h2 className={styles.h2} style={{ marginBottom: "0.35rem" }}>
              Groups
            </h2>
            <p className={styles.importHint}>
              Open a group from the list, then add or remove contacts by email. This tab is dedicated to group management.
            </p>
            <div className={styles.quickAddGrid}>
              <input
                className={styles.input}
                placeholder="New group name"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
              />
              <button
                type="button"
                className={styles.btnMini}
                disabled={groupCreating || !groupName.trim()}
                onClick={() => void createGroup()}
              >
                {groupCreating ? "Creating…" : "Create group"}
              </button>
            </div>
            <div className={styles.groupsTabLayout}>
              <div className={styles.groupsListPane}>
                <p className={styles.importHint} style={{ margin: "0 0 0.35rem" }}>
                  Groups ({groups.length})
                </p>
                {groups.length ? (
                  groups.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      className={g.id === selectedGroupId ? styles.groupRowActive : styles.groupRow}
                      onClick={() => setSelectedGroupId(g.id)}
                    >
                      <span>{g.name}</span>
                      <span>{g.memberCount}</span>
                    </button>
                  ))
                ) : (
                  <div className={styles.timelineEmpty}>No groups yet. Create your first group above.</div>
                )}
              </div>
              <div className={styles.groupsMembersPane}>
                <p className={styles.importHint} style={{ margin: "0 0 0.35rem" }}>
                  {selectedGroup ? `Open group: ${selectedGroup.name}` : "Select a group to manage contacts"}
                </p>
                {selectedGroup ? (
                  <div className={styles.importActions} style={{ marginBottom: "0.5rem" }}>
                    <button
                      type="button"
                      className={styles.btnDanger}
                      onClick={() => void deleteGroup(selectedGroup.id)}
                    >
                      Delete group
                    </button>
                  </div>
                ) : null}
                <div className={styles.quickAddGrid}>
                  <input
                    className={styles.searchInput}
                    placeholder="Search contacts in this group"
                    value={groupContactSearch}
                    onChange={(e) => setGroupContactSearch(e.target.value)}
                    disabled={!selectedGroupId}
                    aria-label="Search group contacts"
                  />
                </div>
                <div className={styles.quickAddGrid}>
                  <input
                    className={styles.input}
                    placeholder="Contact email to add"
                    list="crm-contact-emails"
                    value={groupContactEmail}
                    onChange={(e) => setGroupContactEmail(e.target.value)}
                    disabled={!selectedGroupId}
                  />
                  <datalist id="crm-contact-emails">
                    {contacts.map((c) => (
                      <option key={c.email} value={c.email} />
                    ))}
                  </datalist>
                  <button
                    type="button"
                    className={styles.btnMini}
                    disabled={groupAssigning || !selectedGroupId || !groupContactEmail.trim()}
                    onClick={() => void addContactToGroup()}
                  >
                    {groupAssigning ? "Adding…" : "Add to group"}
                  </button>
                </div>
                {selectedGroupId ? (
                  <div className={styles.groupList}>
                    <p className={styles.importHint} style={{ margin: "0.5rem 0 0.35rem" }}>
                      Group contacts ({filteredGroupEmails.length}
                      {groupContactSearch.trim() ? ` of ${groupEmails.length}` : ""})
                    </p>
                    {filteredGroupEmails.length ? (
                      filteredGroupEmails.map((email) => (
                        <div key={email} className={styles.groupListItem}>
                          <span className={styles.groupEmail}>{email}</span>
                          <div className={styles.actionStackBtns}>
                            <button
                              type="button"
                              className={styles.btnDanger}
                              onClick={() => void removeContactFromGroup(selectedGroupId, email)}
                            >
                              Remove
                            </button>
                            <button type="button" className={styles.btnDanger} onClick={() => void deleteContact(email)}>
                              Delete contact
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className={styles.timelineEmpty}>
                        {groupEmails.length
                          ? "No contacts match this search."
                          : "No contacts in this group yet."}
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
            <div className={styles.importActions}>
              {groupMsg ? <span className={styles.importOk}>{groupMsg}</span> : null}
              {groupErr ? <span className={styles.importBad}>{groupErr}</span> : null}
            </div>
          </section>
        ) : (
          <details className={styles.importPanel}>
            <summary className={styles.importSummary}>Groups</summary>
            <p className={styles.importHint}>
              Create a group, then add contact emails to it for easier bulk sends from Mail & templates.
            </p>
            <div className={styles.quickAddGrid}>
              <input
                className={styles.input}
                placeholder="New group name"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
              />
              <button
                type="button"
                className={styles.btnMini}
                disabled={groupCreating || !groupName.trim()}
                onClick={() => void createGroup()}
              >
                {groupCreating ? "Creating…" : "Create group"}
              </button>
            </div>
            <div className={styles.quickAddGrid}>
              <select
                className={styles.select}
                value={selectedGroupId}
                onChange={(e) => setSelectedGroupId(e.target.value)}
              >
                <option value="">Select group</option>
                {groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({g.memberCount})
                  </option>
                ))}
              </select>
              <input
                className={styles.input}
                placeholder="Contact email to add"
                list="crm-contact-emails"
                value={groupContactEmail}
                onChange={(e) => setGroupContactEmail(e.target.value)}
              />
              <datalist id="crm-contact-emails">
                {contacts.map((c) => (
                  <option key={c.email} value={c.email} />
                ))}
              </datalist>
              <button
                type="button"
                className={styles.btnMini}
                disabled={groupAssigning || !selectedGroupId || !groupContactEmail.trim()}
                onClick={() => void addContactToGroup()}
              >
                {groupAssigning ? "Adding…" : "Add to group"}
              </button>
            </div>
            <div className={styles.quickAddGrid}>
              <input
                className={styles.searchInput}
                placeholder="Search contacts in this group"
                value={groupContactSearch}
                onChange={(e) => setGroupContactSearch(e.target.value)}
                disabled={!selectedGroupId}
                aria-label="Search group contacts"
              />
            </div>
            {selectedGroupId ? (
              <div className={styles.groupList}>
                <p className={styles.importHint} style={{ margin: "0.5rem 0 0.35rem" }}>
                  Group contacts ({filteredGroupEmails.length}
                  {groupContactSearch.trim() ? ` of ${groupEmails.length}` : ""})
                </p>
                {filteredGroupEmails.length ? (
                  filteredGroupEmails.map((email) => (
                    <div key={email} className={styles.groupListItem}>
                      <span className={styles.groupEmail}>{email}</span>
                      <div className={styles.actionStackBtns}>
                        <button
                          type="button"
                          className={styles.btnDanger}
                          onClick={() => void removeContactFromGroup(selectedGroupId, email)}
                        >
                          Remove
                        </button>
                        <button type="button" className={styles.btnDanger} onClick={() => void deleteContact(email)}>
                          Delete contact
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className={styles.timelineEmpty}>
                    {groupEmails.length ? "No contacts match this search." : "No contacts in this group yet."}
                  </div>
                )}
              </div>
            ) : null}
            <div className={styles.importActions}>
              {groupMsg ? <span className={styles.importOk}>{groupMsg}</span> : null}
              {groupErr ? <span className={styles.importBad}>{groupErr}</span> : null}
            </div>
          </details>
        )}

        <section className={styles.metrics}>
          <div className={`${styles.metric} ${styles.m1}`}>
            <span className={styles.metricLabel}>Contacts</span>
            <span className={styles.metricValue}>{counts.total}</span>
          </div>
          <div className={`${styles.metric} ${styles.m2}`}>
            <span className={styles.metricLabel}>Follow-up queue</span>
            <span className={styles.metricValue}>{counts.needsFollowUp}</span>
          </div>
          <div className={`${styles.metric} ${styles.m3}`}>
            <span className={styles.metricLabel}>Not contacted 30d+</span>
            <span className={styles.metricValue}>{counts.stale30}</span>
          </div>
        </section>

        <div className={styles.toolbar}>
          <input
            className={styles.searchInput}
            placeholder="Search contacts by name or email"
            value={contactSearch}
            onChange={(e) => setContactSearch(e.target.value)}
            aria-label="Search contacts"
          />
          <div className={styles.tabs}>
            <Link
              href="/crm/contacts?view=queue"
              className={activeView === "queue" ? styles.tabOn : styles.tab}
              style={{ textDecoration: "none" }}
            >
              Needs follow-up
            </Link>
            <Link
              href="/crm/contacts?view=stale"
              className={activeView === "stale" ? styles.tabOn : styles.tab}
              style={{ textDecoration: "none" }}
            >
              30d+ no touch
            </Link>
            <Link
              href="/crm/contacts?view=groups"
              className={activeView === "groups" ? styles.tabOn : styles.tab}
              style={{ textDecoration: "none" }}
            >
              Groups
            </Link>
            <Link
              href="/crm/contacts"
              className={activeView === "all" ? styles.tabOn : styles.tab}
              style={{ textDecoration: "none" }}
            >
              All contacts
            </Link>
          </div>
          <button type="button" className={styles.btnGhost} onClick={() => void load()} disabled={loading}>
            {loading ? "Refreshing…" : "Refresh"}
          </button>
        </div>

        {isGroupsView ? (
          <p className={styles.muted} style={{ margin: "0.3rem 0 2rem" }}>
            Tip: if an email exists in Contacts, paste it into "Contact email to add" and click "Add to group."
          </p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.tableResponsive} ${styles.tableContacts}`}>
              <colgroup>
                <col className={styles.colContact} />
                <col className={styles.colSources} />
                <col className={styles.colStatus} />
                <col className={styles.colOutreach} />
                <col className={styles.colLastTouch} />
                <col className={styles.colActions} />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">Contact</th>
                  <th scope="col">Sources</th>
                  <th scope="col">Status</th>
                  <th scope="col">Outreach</th>
                  <th scope="col">Last touch</th>
                  <th scope="col" className={styles.thActions}>
                    Actions
                  </th>
                </tr>
              </thead>
            <tbody>
              {filteredContacts.length === 0 ? (
                <tr>
                  <td colSpan={6} className={styles.empty}>
                    No rows match this filter/search.
                  </td>
                </tr>
              ) : (
                filteredContacts.map((c) => {
                  const manualLogDate = formatManualLogDate(c.lastManualFollowUpAt);
                  return (
                  <tr key={c.email} className={c.followUpUrgent ? styles.followUpUrgentRow : undefined}>
                    <td data-label="Contact">
                      <div className={styles.name}>{c.name || "—"}</div>
                      <div className={styles.emailRow}>
                        <span className={styles.email}>{c.email}</span>
                        {isLikelySpamEmailPattern(c.email) ? <span className={styles.spamBadge}>Spam</span> : null}
                      </div>
                    </td>
                    <td data-label="Sources">
                      <div className={styles.pills}>
                        {c.sources.slice(0, 3).map((s) => (
                          <span key={s} className={styles.pill}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td data-label="Status">
                      <select
                        className={styles.select}
                        value={c.status}
                        onChange={(e) => void setStatus(c.email, e.target.value, c.note)}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="no_reply">No reply</option>
                        <option value="replied">Replied</option>
                        <option value="discovery">Discovery call booked</option>
                        <option value="client">Coaching client</option>
                        <option value="dnd">Do not contact</option>
                      </select>
                    </td>
                    <td data-label="Outreach">{c.outboundCount}</td>
                    <td data-label="Last touch" className={styles.lastTouchCell}>
                      <div
                        className={`${styles.small} ${c.followUpUrgent ? styles.followUpClockUrgent : c.needsFollowUp ? styles.followUpDue : ""}`}
                      >
                        Follow-up clock: <strong>{c.daysSinceFollowUpClock}d</strong>
                        {c.needsFollowUp ? (
                          <span className={styles.followUpBadge}>{c.followUpUrgent ? "Stale — act now" : "Due"}</span>
                        ) : null}
                        <br />
                        Last inbound {c.daysSinceInbound}d ago
                        {c.lastOutbound ? (
                          <>
                            <br />
                            Last CRM email {c.daysSinceOutbound != null ? `${c.daysSinceOutbound}d ago` : "—"}
                          </>
                        ) : (
                          <>
                            <br />
                            No CRM-sent email logged
                          </>
                        )}
                        {manualLogDate ? (
                          <>
                            <br />
                            Manual log {manualLogDate}
                          </>
                        ) : null}
                        {c.status === "replied" && c.daysSinceReply !== null && c.daysSinceReply !== undefined ? (
                          <>
                            <br />
                            Replied {c.daysSinceReply}d ago
                          </>
                        ) : null}
                        {c.status === "no_reply" && c.daysSinceNoReply !== null && c.daysSinceNoReply !== undefined ? (
                          <>
                            <br />
                            No reply for {c.daysSinceNoReply}d
                          </>
                        ) : null}
                      </div>
                    </td>
                    <td data-label="Actions" className={`${styles.actions} ${styles.actionsCell}`}>
                      <div className={styles.actionStack}>
                        <div className={styles.actionStackBtns}>
                          <button type="button" className={styles.btnGhost} onClick={() => openDetail(c)}>
                            Details
                          </button>
                          <button
                            type="button"
                            className={styles.btnMini}
                            title="Log that you followed up (call or personal email)"
                            disabled={quickLogPending === c.email}
                            aria-busy={quickLogPending === c.email}
                            onClick={() => void quickLogFollowUp(c.email)}
                          >
                            {quickLogPending === c.email ? "…" : "Log ✓"}
                          </button>
                          <button type="button" className={styles.btnMini} onClick={() => openSend(c)}>
                            Email
                          </button>
                          <button type="button" className={styles.btnDanger} onClick={() => void deleteContact(c.email)}>
                            Delete
                          </button>
                        </div>
                        {quickLogEmail === c.email ? (
                          <span className={styles.actionLoggedHint} role="status">
                            Follow-up logged
                          </span>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                  );
                })
              )}
            </tbody>
          </table>
          </div>
        )}

        {!isGroupsView && pagination.total > 0 ? (
          <div className={styles.pagination}>
            <p className={styles.paginationMeta}>
              {pagination.pageCount > 1
                ? `Page ${pagination.page} of ${pagination.pageCount} · ${pagination.total} in this view`
                : `${pagination.total} in this view`}
            </p>
            {pagination.pageCount > 1 ? (
              <div className={styles.paginationNav}>
                <Link
                  href={contactsListHref(activeView, pagination.page - 1)}
                  className={`${styles.btnGhost} ${styles.paginationBtn}`}
                  aria-disabled={pagination.page <= 1}
                  onClick={(e) => {
                    if (pagination.page <= 1) e.preventDefault();
                  }}
                >
                  Previous
                </Link>
                <Link
                  href={contactsListHref(activeView, pagination.page + 1)}
                  className={`${styles.btnGhost} ${styles.paginationBtn}`}
                  aria-disabled={pagination.page >= pagination.pageCount}
                  onClick={(e) => {
                    if (pagination.page >= pagination.pageCount) e.preventDefault();
                  }}
                >
                  Next
                </Link>
              </div>
            ) : null}
          </div>
        ) : null}

        {showTemplates ? (
          <section className={styles.templates}>
            <h2 className={styles.h2}>Email templates</h2>
            <p className={styles.muted}>
              {"{{firstName}}"}, {"{{name}}"}, {"{{siteUrl}}"}. Data syncs to Supabase when configured.
            </p>
            <div className={styles.templateGrid}>
              {templates.map((t) => (
                <article key={t.id} className={styles.templateCard}>
                  <h3>{t.label}</h3>
                  <p>{t.description}</p>
                  <code className={styles.code}>{t.subject}</code>
                  <p className={styles.templatePreview}>{t.body.slice(0, 120)}...</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {detailOpen ? (
        <div className={styles.modalOverlay} role="dialog" aria-modal aria-labelledby="detail-title">
          <div className={styles.modal}>
            <h3 id="detail-title">Contact details</h3>
            <p className={styles.muted} style={{ marginTop: 0 }}>
              {detailEmail}
            </p>
            {detailModalError ? (
              <p className={styles.modalInlineErr} role="alert">
                {detailModalError}
              </p>
            ) : null}
            {detailLoading ? <p className={styles.muted}>Loading timeline…</p> : null}
            <label className={styles.label}>Name</label>
            <input className={styles.input} value={detailName} onChange={(e) => setDetailName(e.target.value)} />
            <label className={styles.label}>Phone</label>
            <input className={styles.input} value={detailPhone} onChange={(e) => setDetailPhone(e.target.value)} />
            <label className={styles.label}>Status</label>
            <select className={styles.select} value={detailStatus} onChange={(e) => setDetailStatus(e.target.value)}>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="no_reply">No reply</option>
              <option value="replied">Replied</option>
              <option value="discovery">Discovery call booked</option>
              <option value="client">Coaching client</option>
              <option value="dnd">Do not contact</option>
            </select>
            <div className={styles.followUpPanel}>
              <p className={styles.followUpTitle}>Manual follow-up (no company inbox linked)</p>
              <p className={styles.muted} style={{ marginTop: 0 }}>
                When you reach out from your personal email or phone, log it here. That resets the follow-up clock the
                same way a CRM-sent email would. Use <strong>Conversation notes</strong> below for what you discussed.
              </p>
              <p className={styles.followUpMeta}>
                {detailManualFollowUpAt.trim()
                  ? `Last logged: ${new Date(detailManualFollowUpAt).toLocaleString()}`
                  : "Not logged yet — queue uses days since last inbound or CRM send."}
              </p>
              {detailFollowUpHint ? (
                <p className={styles.followUpFeedback} role="status">
                  {detailFollowUpHint}
                </p>
              ) : null}
              <div className={styles.followUpActions}>
                <button type="button" className={styles.btnPrimary} onClick={() => void markManualFollowUpNow()}>
                  Log follow-up (now)
                </button>
                <button type="button" className={styles.btnGhost} onClick={() => void clearManualFollowUpLog()}>
                  Clear log
                </button>
              </div>
            </div>
            <label className={styles.label}>Internal note</label>
            <textarea className={styles.textarea} rows={3} value={detailNote} onChange={(e) => setDetailNote(e.target.value)} />
            <label className={styles.label}>Platform / source</label>
            <input
              className={styles.input}
              placeholder="LinkedIn, Instagram, Airbnb, event…"
              value={platformSource}
              onChange={(e) => setPlatformSource(e.target.value)}
            />
            <label className={styles.label}>How / where we connected</label>
            <textarea
              className={styles.textarea}
              rows={3}
              value={howMet}
              onChange={(e) => setHowMet(e.target.value)}
            />
            <label className={styles.label}>Interest area</label>
            <input
              className={styles.input}
              value={interestArea}
              onChange={(e) => setInterestArea(e.target.value)}
            />
            <label className={styles.label}>Conversation notes</label>
            <textarea
              className={styles.textarea}
              rows={4}
              value={conversationNotes}
              onChange={(e) => setConversationNotes(e.target.value)}
            />
            <label className={styles.label}>Lead received (date)</label>
            <input
              className={styles.input}
              type="date"
              value={leadReceivedAt ? leadReceivedAt.slice(0, 10) : ""}
              onChange={(e) => setLeadReceivedAt(e.target.value)}
            />
            <p className={styles.muted} style={{ marginTop: 0 }}>
              Nurture lists (SOP) — optional webhooks: NURTURE_SMORE_WEBHOOK_URL, NURTURE_HIT_LIST_WEBHOOK_URL,
              NURTURE_CONSTANT_CONTACT_WEBHOOK_URL
            </p>
            <label className={styles.label}>
              <input
                type="checkbox"
                checked={nurtureSmore}
                onChange={(e) => setNurtureSmore(e.target.checked)}
              />{" "}
              Smore list
            </label>
            <label className={styles.label}>
              <input
                type="checkbox"
                checked={nurtureHitList}
                onChange={(e) => setNurtureHitList(e.target.checked)}
              />{" "}
              Hit list
            </label>
            <label className={styles.label}>
              <input
                type="checkbox"
                checked={nurtureConstantContact}
                onChange={(e) => setNurtureConstantContact(e.target.checked)}
              />{" "}
              Constant Contact list
            </label>
            <label className={styles.label}>Timeline (start to finish)</label>
            <div className={styles.timeline}>
              {detailTimeline.length ? (
                detailTimeline.map((t, i) => (
                  <div key={`${t.at}-${i}`} className={styles.timelineItem}>
                    <div className={styles.timelineAt}>{new Date(t.at).toLocaleString()}</div>
                    <div className={styles.timelineTitle}>{t.title}</div>
                    {t.detail ? <div className={styles.timelineDetail}>{t.detail}</div> : null}
                  </div>
                ))
              ) : (
                <div className={styles.timelineEmpty}>No timeline entries yet.</div>
              )}
            </div>
            <div className={styles.modalActions}>
              <div className={styles.modalActionsGroup}>
                <button
                  type="button"
                  className={styles.btnGhost}
                  onClick={() => {
                    setDetailOpen(false);
                    setDetailModalError(null);
                  }}
                >
                  Cancel
                </button>
                <button type="button" className={styles.btnDanger} onClick={() => void deleteContact(detailEmail)}>
                  Delete
                </button>
              </div>
              <div className={styles.modalActionsGroup}>
                <button
                  type="button"
                  className={styles.btnPrimary}
                  disabled={detailSaving}
                  onClick={() => void saveLeadDetails()}
                >
                  {detailSaving ? "Saving…" : "Save"}
                </button>
                {detailSaveHint ? (
                  <span className={styles.inlineFeedbackOk} role="status">
                    {detailSaveHint}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {sendOpen ? (
        <div className={styles.modalOverlay} role="dialog" aria-modal>
          <div className={styles.modal}>
            <h3>Send email</h3>
            <label className={styles.label}>To</label>
            <input
              className={styles.input}
              value={sendEmail}
              onChange={(e) => {
                const nextEmail = e.target.value;
                setSendEmail(nextEmail);
                if (!sendName.trim()) {
                  const suggested = nameFromEmailLocal(nextEmail.trim().toLowerCase());
                  if (suggested) setSendName(suggested);
                }
              }}
            />
            <label className={styles.label}>Name (for greeting)</label>
            <input className={styles.input} value={sendName} onChange={(e) => setSendName(e.target.value)} />
            <label className={styles.label}>Template</label>
            <select
              className={styles.select}
              value={sendTemplateId}
              onChange={(e) => setSendTemplateId(e.target.value)}
            >
              {templates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
            <p className={styles.muted}>Or one-off (overrides template):</p>
            <input
              className={styles.input}
              placeholder="Custom subject"
              value={customSubject}
              onChange={(e) => setCustomSubject(e.target.value)}
            />
            <textarea
              className={styles.textarea}
              placeholder="Custom body (plain text)"
              rows={5}
              value={customBody}
              onChange={(e) => setCustomBody(e.target.value)}
            />
            <div className={`${styles.modalActions} ${styles.modalActionsFe}`}>
              <button type="button" className={styles.btnGhost} onClick={() => setSendOpen(false)}>
                Cancel
              </button>
              <button type="button" className={styles.btnPrimary} onClick={() => void sendMail()}>
                Send
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {sentConfirmOpen ? (
        <div className={styles.modalOverlay} role="dialog" aria-modal aria-labelledby="sent-confirm-title">
          <div className={styles.sentModal}>
            <div className={styles.sentCheck} aria-hidden>
              ✓
            </div>
            <h3 id="sent-confirm-title">Email sent</h3>
            <p className={styles.muted}>{sentConfirmText}</p>
            <div className={`${styles.modalActions} ${styles.modalActionsFe}`}>
              <button type="button" className={styles.btnPrimary} onClick={() => setSentConfirmOpen(false)}>
                Done
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
