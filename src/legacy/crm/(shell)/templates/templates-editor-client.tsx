"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { readCrmResponseJson } from "@/lib/crm-parse-response";
import { AIRBNB_LEADS_GROUP_NAME } from "@/lib/crm-airbnb-leads-constants";
import { DEFAULT_EMAIL_LOGO_URL, DEFAULT_EMAIL_TEMPLATES, renderTemplate } from "@/lib/email-templates";

import styles from "./templates.module.css";

type Template = {
  id: string;
  label: string;
  description: string;
  subject: string;
  body: string;
  logoUrl?: string;
  primaryColor?: string;
  backgroundColor?: string;
  textColor?: string;
  buttonColor?: string;
  borderColor?: string;
  borderWidth?: string;
  borderRadius?: string;
  fontFamily?: string;
  showScheduleCallButton?: boolean;
  ctaButtonLabel?: string;
  ctaButtonUrl?: string;
};

type Group = {
  id: string;
  name: string;
  memberCount: number;
};

const CONTENT_BLOCKS: Array<{ id: string; label: string; snippet: string }> = [
  { id: "title", label: "Title", snippet: "\n\n**Section heading**\n\n" },
  { id: "text", label: "Text", snippet: "\n\nHi {{firstName}},\n\nYour paragraph here.\n\n" },
  { id: "list", label: "List", snippet: "\n\n- First point\n- Second point\n\n" },
  { id: "cta", label: "Link / CTA", snippet: "\n\nVisit: {{siteUrl}}\n\n" },
  { id: "divider", label: "Divider", snippet: "\n\n---\n\n" },
  { id: "quote", label: "Quote", snippet: "\n\n> Short quote or testimonial\n\n" },
  { id: "tokens", label: "Tokens", snippet: "\n{{name}} · {{email}} · {{siteName}}\n" },
];

export function TemplatesEditorClient() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [draft, setDraft] = useState<Template | null>(null);
  const [baseline, setBaseline] = useState<Template | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saveMessage, setSaveMessage] = useState("");
  const [leftTab, setLeftTab] = useState<"content" | "look">("content");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  const [bulkMessage, setBulkMessage] = useState("");
  const [bulkError, setBulkError] = useState("");
  const [bulkSending, setBulkSending] = useState(false);
  const [bulkSendCounts, setBulkSendCounts] = useState<{
    sent: number;
    failed: number;
    attempted: number;
  } | null>(null);
  const [bulkAudience, setBulkAudience] = useState<"all" | "follow_up_queue" | "group" | "new_leads">(
    "follow_up_queue",
  );
  const [bulkTemplateId, setBulkTemplateId] = useState("");
  const [bulkLimit, setBulkLimit] = useState("100");
  const [groups, setGroups] = useState<Group[]>([]);
  const [bulkGroupId, setBulkGroupId] = useState("");
  const [exportGroupId, setExportGroupId] = useState("");
  const [exportEmails, setExportEmails] = useState<string[]>([]);
  const [exportLoading, setExportLoading] = useState(false);
  const [exportMessage, setExportMessage] = useState("");
  const [exportError, setExportError] = useState("");

  const loadGroups = useCallback(async () => {
    const res = await fetch("/api/crm/groups", { credentials: "include" });
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return [];
    }
    const json = await readCrmResponseJson<{ ok?: boolean; groups?: Group[] }>(res);
    if (!res.ok || !json.ok) return [];
    const list = json.groups || [];
    setGroups(list);
    const airbnb = list.find((g) => g.name.toLowerCase() === AIRBNB_LEADS_GROUP_NAME.toLowerCase());
    setBulkGroupId((prev) => {
      if (prev && list.some((g) => g.id === prev)) return prev;
      if (airbnb) {
        setBulkAudience("group");
        return airbnb.id;
      }
      return list[0]?.id || "";
    });
    setExportGroupId((prev) => {
      if (prev && list.some((g) => g.id === prev)) return prev;
      return airbnb?.id || list[0]?.id || "";
    });
    return list;
  }, []);

  const fetchGroupEmailsForExport = useCallback(async (groupId: string) => {
    if (!groupId) {
      setExportError("Select a group first.");
      setExportEmails([]);
      return [];
    }
    setExportLoading(true);
    setExportError("");
    setExportMessage("");
    try {
      const res = await fetch(`/api/crm/groups/members?groupId=${encodeURIComponent(groupId)}`, {
        credentials: "include",
      });
      const json = await readCrmResponseJson<{
        ok?: boolean;
        message?: string;
        emails?: string[];
        count?: number;
        groupName?: string | null;
      }>(res);
      if (!res.ok || !json.ok) {
        setExportError(json.message || "Could not load group emails.");
        setExportEmails([]);
        return [];
      }
      const emails = (json.emails || []).filter(Boolean);
      setExportEmails(emails);
      const label = json.groupName || "Group";
      setExportMessage(`Loaded ${emails.length} email${emails.length === 1 ? "" : "s"} from ${label}.`);
      return emails;
    } finally {
      setExportLoading(false);
    }
  }, []);
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    const res = await fetch("/api/crm/templates", { credentials: "include" });
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return;
    }
    const json = await readCrmResponseJson<{ ok?: boolean; templates?: Template[]; message?: string }>(res);
    if (!res.ok || !json.ok) {
      setError(json.message || "Failed to load templates.");
      setLoading(false);
      return;
    }
    const list = json.templates || [];
    setTemplates(list);
    setSelectedId((prev) => {
      if (list.length === 0) return "";
      if (prev && list.some((t) => t.id === prev)) return prev;
      return list[0].id;
    });
    setBulkTemplateId((prev) => (prev && list.some((t) => t.id === prev) ? prev : list[0]?.id || ""));
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    void loadGroups();
  }, [loadGroups]);

  useEffect(() => {
    if (!exportGroupId) return;
    void fetchGroupEmailsForExport(exportGroupId);
  }, [exportGroupId, fetchGroupEmailsForExport]);

  useEffect(() => {
    if (!templates.length) {
      setDraft(null);
      setBaseline(null);
      return;
    }
    const id = selectedId && templates.some((t) => t.id === selectedId) ? selectedId : templates[0].id;
    if (id !== selectedId) {
      setSelectedId(id);
      return;
    }
    const t = templates.find((x) => x.id === id);
    if (t) {
      setDraft({ ...t });
      setBaseline({ ...t });
    }
  }, [templates, selectedId]);

  const previewHtml = useMemo(() => {
    if (!draft?.id || !draft.subject || !draft.body) return "";
    try {
      return renderTemplate(draft, { name: "Alex Johnson", email: "alex@example.com" }).html;
    } catch {
      return "";
    }
  }, [draft]);

  function insertAtCursor(snippet: string) {
    if (!draft) return;
    const ta = bodyRef.current;
    const body = draft.body;
    if (ta) {
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const next = body.slice(0, start) + snippet + body.slice(end);
      setDraft({ ...draft, body: next });
      requestAnimationFrame(() => {
        ta.focus();
        const pos = start + snippet.length;
        ta.setSelectionRange(pos, pos);
      });
    } else {
      setDraft({ ...draft, body: body + snippet });
    }
    setSaveMessage("");
  }

  function discardDraft() {
    if (!draft) return;
    if (!baseline) {
      setTemplates((prev) => {
        const next = prev.filter((x) => x.id !== draft.id);
        setSelectedId(next[0]?.id || "");
        return next;
      });
      setSaveMessage("Removed unsaved template.");
      return;
    }
    setDraft({ ...baseline });
    setSaveMessage("Reverted to last saved.");
  }

  function createNewTemplate() {
    const id = `tpl_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const t: Template = {
      id,
      label: "New template",
      description: "",
      subject: "Your subject line",
      body: "Hi {{firstName}},\n\nYour message here.\n\n— {{siteName}}",
      logoUrl: DEFAULT_EMAIL_LOGO_URL,
      primaryColor: "#0f172a",
      buttonColor: "#2563eb",
      backgroundColor: "#f8fafc",
      textColor: "#111827",
      borderColor: "#e5e7eb",
      borderWidth: "1",
      borderRadius: "12",
      fontFamily: "Arial, sans-serif",
      showScheduleCallButton: true,
    };
    setTemplates((prev) => [t, ...prev]);
    setSelectedId(id);
    setBulkTemplateId(id);
    setDraft({ ...t });
    setBaseline(null);
    setSaveMessage("");
    setError("");
    setLeftTab("look");
  }

  async function deleteTemplate() {
    if (!draft) return;
    if (!window.confirm(`Delete “${draft.label || draft.id}”?`)) return;
    setError("");
    setSaveMessage("");
    const res = await fetch("/api/crm/templates", {
      method: "DELETE",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: draft.id }),
    });
    const json = await readCrmResponseJson<{ ok?: boolean; message?: string }>(res);
    if (!res.ok || !json.ok) {
      setError(json.message || "Delete failed.");
      return;
    }
    setTemplates((prev) => prev.filter((x) => x.id !== draft.id));
    setSelectedId(templates.find((t) => t.id !== draft.id)?.id || "");
    if (templates.length > 1) {
      const next = templates.find((t) => t.id !== draft.id);
      if (next) {
        setSelectedId(next.id);
      }
    }
    setDraft(null);
    setBaseline(null);
    setSaveMessage("Template deleted.");
  }

  async function saveDraft() {
    if (!draft) return;
    setError("");
    setSaveMessage("");
    const res = await fetch("/api/crm/templates", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    });
    const json = await readCrmResponseJson<{ ok?: boolean; message?: string }>(res);
    if (!res.ok || !json.ok) {
      setError(json.message || "Save failed.");
      return;
    }
    setSaveMessage(`Saved “${draft.label}”.`);
    setTemplates((prev) => {
      const idx = prev.findIndex((x) => x.id === draft.id);
      if (idx === -1) return [{ ...draft }, ...prev];
      return prev.map((x) => (x.id === draft.id ? { ...draft } : x));
    });
    setBaseline({ ...draft });
  }

  const dirty = useMemo(() => {
    if (!draft) return false;
    if (!baseline) return true;
    return JSON.stringify(draft) !== JSON.stringify(baseline);
  }, [draft, baseline]);

  return (
    <main className={styles.builderPage}>
      <header className={styles.builderHead}>
        <div>
          <p className={styles.kicker}>CRM</p>
          <h1 className={styles.title}>Email templates</h1>
          <p className={styles.lead}>Design email templates and send one-off bulk mail. Scheduled campaigns live under Email automation.</p>
        </div>
        <div className={styles.headActions}>
          <button type="button" className={styles.newTemplateBtn} onClick={() => createNewTemplate()}>
            New template
          </button>
          {templates.length ? (
            <label className={styles.campaignLabel}>
              Template
              <select
                className={styles.campaignSelect}
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
        </div>
      </header>

      {error ? <p className={styles.err}>{error}</p> : null}
      {saveMessage ? <p className={styles.saveOk}>{saveMessage}</p> : null}
      {loading ? <p className={styles.muted}>Loading…</p> : null}

      {!loading && draft ? (
        <>
          <div className={styles.builderToolbar}>
            <div className={styles.deviceToggle} role="group" aria-label="Preview width">
              <button
                type="button"
                className={previewDevice === "desktop" ? styles.deviceOn : styles.deviceOff}
                onClick={() => setPreviewDevice("desktop")}
              >
                Desktop
              </button>
              <button
                type="button"
                className={previewDevice === "mobile" ? styles.deviceOn : styles.deviceOff}
                onClick={() => setPreviewDevice("mobile")}
              >
                Mobile
              </button>
            </div>
            <span className={styles.draftBadge}>{dirty ? "Unsaved changes" : "Saved"}</span>
            <div className={styles.toolbarBtns}>
              <button type="button" className={styles.btnGhost} onClick={() => discardDraft()} disabled={!dirty}>
                Discard
              </button>
              <button type="button" className={styles.btnGhost} onClick={() => void deleteTemplate()}>
                Delete
              </button>
              <button type="button" className={styles.saveBtnBar} onClick={() => void saveDraft()}>
                Save template
              </button>
            </div>
          </div>

          <div className={styles.builderGrid}>
            <aside className={styles.builderRail} aria-label="Blocks and settings">
              <div className={styles.railTabs}>
                <button
                  type="button"
                  className={leftTab === "content" ? styles.railTabOn : styles.railTab}
                  onClick={() => setLeftTab("content")}
                >
                  Content
                </button>
                <button
                  type="button"
                  className={leftTab === "look" ? styles.railTabOn : styles.railTab}
                  onClick={() => setLeftTab("look")}
                >
                  Look
                </button>
              </div>

              {leftTab === "content" ? (
                <div className={styles.blockGrid}>
                  <p className={styles.blockHint}>Insert into body at cursor</p>
                  {CONTENT_BLOCKS.map((b) => (
                    <button key={b.id} type="button" className={styles.blockBtn} onClick={() => insertAtCursor(b.snippet)}>
                      {b.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className={styles.lookPanel}>
                  <p className={styles.templateIdHint}>
                    Template ID <code className={styles.templateIdCode}>{draft.id}</code>
                    <span className={styles.templateIdNote}> (fixed when created; use “New template” for another)</span>
                  </p>
                  <label className={styles.railField}>
                    Name
                    <input
                      className={styles.railInput}
                      value={draft.label}
                      onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                    />
                  </label>
                  <label className={styles.railField}>
                    Description
                    <input
                      className={styles.railInput}
                      value={draft.description}
                      onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                    />
                  </label>
                  <label className={styles.railField}>
                    Subject
                    <input
                      className={styles.railInput}
                      value={draft.subject}
                      onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
                    />
                  </label>
                  <label className={styles.railField}>
                    Logo URL
                    <input
                      className={styles.railInput}
                      value={draft.logoUrl || ""}
                      onChange={(e) => setDraft({ ...draft, logoUrl: e.target.value })}
                    />
                  </label>
                  <p className={styles.blockHint}>Brand colors</p>
                  <div className={styles.railColors}>
                    <input
                      type="color"
                      title="Primary"
                      value={draft.primaryColor || "#0f172a"}
                      onChange={(e) => setDraft({ ...draft, primaryColor: e.target.value })}
                    />
                    <input
                      type="color"
                      title="Button"
                      value={draft.buttonColor || "#0f172a"}
                      onChange={(e) => setDraft({ ...draft, buttonColor: e.target.value })}
                    />
                    <input
                      type="color"
                      title="Background"
                      value={draft.backgroundColor || "#f8fafc"}
                      onChange={(e) => setDraft({ ...draft, backgroundColor: e.target.value })}
                    />
                    <input
                      type="color"
                      title="Text"
                      value={draft.textColor || "#111827"}
                      onChange={(e) => setDraft({ ...draft, textColor: e.target.value })}
                    />
                  </div>
                  <label className={styles.railField}>
                    Border color
                    <input
                      className={styles.railInput}
                      value={draft.borderColor || "#e5e7eb"}
                      onChange={(e) => setDraft({ ...draft, borderColor: e.target.value })}
                    />
                  </label>
                  <label className={styles.railField}>
                    Border width (px)
                    <input
                      className={styles.railInput}
                      type="number"
                      min={0}
                      max={12}
                      value={draft.borderWidth || "1"}
                      onChange={(e) => setDraft({ ...draft, borderWidth: e.target.value })}
                    />
                  </label>
                  <label className={styles.railField}>
                    Border radius (px)
                    <input
                      className={styles.railInput}
                      type="number"
                      min={0}
                      max={40}
                      value={draft.borderRadius || "12"}
                      onChange={(e) => setDraft({ ...draft, borderRadius: e.target.value })}
                    />
                  </label>
                  <label className={styles.railField}>
                    Font family
                    <input
                      className={styles.railInput}
                      value={draft.fontFamily || "Arial, sans-serif"}
                      onChange={(e) => setDraft({ ...draft, fontFamily: e.target.value })}
                    />
                  </label>
                  <label className={styles.railField} style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={draft.showScheduleCallButton !== false}
                      onChange={(e) => setDraft({ ...draft, showScheduleCallButton: e.target.checked })}
                    />
                    Show CTA button
                  </label>
                  <label className={styles.railField}>
                    CTA label
                    <input
                      className={styles.railInput}
                      value={draft.ctaButtonLabel || "Schedule a call"}
                      onChange={(e) => setDraft({ ...draft, ctaButtonLabel: e.target.value })}
                    />
                  </label>
                  <label className={styles.railField}>
                    CTA URL
                    <input
                      className={styles.railInput}
                      value={draft.ctaButtonUrl || ""}
                      onChange={(e) => setDraft({ ...draft, ctaButtonUrl: e.target.value })}
                    />
                  </label>
                  <p className={styles.blockHint}>Use tokens like {'{{bookingLink}}'}, {'{{eventbriteLink}}'}, or {'{{donationLink}}'} in the CTA URL/label.</p>
                </div>
              )}
            </aside>

            <div className={styles.builderMain}>
              <div className={styles.splitPane}>
                <div className={styles.editorPane}>
                  <label className={styles.paneLabel}>Body (supports **bold**, *italic*, - lists, # headings, [links](https://...))</label>
                  <textarea
                    ref={bodyRef}
                    className={styles.bodyEditor}
                    value={draft.body}
                    onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                    spellCheck
                  />
                  <p className={styles.tokenHint}>
                    Tokens: <code>{"{{firstName}}"}</code> <code>{"{{name}}"}</code> <code>{"{{email}}"}</code>{" "}
                    <code>{"{{siteName}}"}</code> <code>{"{{siteUrl}}"}</code> <code>{"{{airbnbLink}}"}</code>{" "}
                    <code>{"{{referralLink}}"}</code> <code>{"{{AirbnbReferralLink}}"}</code>{" "}
                    <code>{"{{bookingLink}}"}</code> <code>{"{{calendarLink}}"}</code>{" "}
                    <code>{"{{eventbriteLink}}"}</code> <code>{"{{eventbriteUrl}}"}</code>{" "}
                    <code>{"{{donationLink}}"}</code> <code>{"{{donationUrl}}"}</code>{" "}
                    <code>{"{{knowledgeHubLink}}"}</code> <code>{"{{sbapLink}}"}</code>{" "}
                    <code>{"{{coachingLink}}"}</code> <code>{"{{smartHustlerAssessmentLink}}"}</code>{" "}
                    <code>{"{{leadSource}}"}</code> <code>{"{{sourceCategory}}"}</code>{" "}
                    <code>{"{{supportEmail}}"}</code> <code>{"{{senderName}}"}</code>
                  </p>
                </div>
                <div className={styles.previewPane}>
                  <span className={styles.paneLabel}>Live preview</span>
                  <div
                    className={`${styles.previewFrame} ${previewDevice === "mobile" ? styles.previewMobile : styles.previewDesktop}`}
                  >
                    <div className={styles.previewInner} dangerouslySetInnerHTML={{ __html: previewHtml }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : !loading ? (
        <p className={styles.muted}>No templates found.</p>
      ) : null}

      <section className={styles.bulkCard}>
        <h2 className={styles.bulkTitle}>Export group for Gmail</h2>
        <p className={styles.desc}>
          Load emails from a CRM group (e.g. <strong>{AIRBNB_LEADS_GROUP_NAME}</strong>), then paste into Gmail BCC.
          This only fetches the list — it does not send from the CRM.
        </p>
        <div className={styles.bulkRow}>
          <label className={styles.label}>
            Group
            <select
              className={styles.input}
              value={exportGroupId}
              onChange={(e) => setExportGroupId(e.target.value)}
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} ({g.memberCount})
                </option>
              ))}
            </select>
          </label>
          <div className={styles.bulkGroupActions}>
            <button
              type="button"
              className={styles.ghostBtn}
              disabled={exportLoading || !exportGroupId}
              onClick={() => void fetchGroupEmailsForExport(exportGroupId)}
            >
              {exportLoading ? "Loading…" : "Fetch emails"}
            </button>
            <button
              type="button"
              className={styles.ghostBtn}
              disabled={!exportEmails.length}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(exportEmails.join(", "));
                  setExportMessage(`Copied ${exportEmails.length} emails for Gmail BCC.`);
                  setExportError("");
                } catch {
                  setExportError("Could not copy to clipboard. Select the list below and copy manually.");
                }
              }}
            >
              Copy for Gmail BCC
            </button>
            <button
              type="button"
              className={styles.ghostBtn}
              disabled={!exportEmails.length}
              onClick={() => {
                const csv = `email\n${exportEmails.join("\n")}`;
                const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `${groups.find((g) => g.id === exportGroupId)?.name || "group"}-emails.csv`;
                a.click();
                URL.revokeObjectURL(url);
                setExportMessage(`Downloaded ${exportEmails.length} emails as CSV.`);
                setExportError("");
              }}
            >
              Download CSV
            </button>
          </div>
        </div>
        {exportEmails.length > 0 ? (
          <textarea
            className={styles.exportEmailList}
            readOnly
            value={exportEmails.join(", ")}
            aria-label="Group emails for Gmail BCC"
          />
        ) : null}
        {exportMessage ? <p className={styles.muted}>{exportMessage}</p> : null}
        {exportError ? <p className={styles.err}>{exportError}</p> : null}
        <p className={styles.muted}>Gmail allows up to 500 BCC recipients per message. Split into multiple sends if needed.</p>
      </section>

      <section className={styles.bulkCard}>
        <h2 className={styles.bulkTitle}>Bulk personalized send</h2>
        <p className={styles.desc}>
          One-time send from the CRM (no external service). For saved campaign setups, use{" "}
          <Link href="/crm/automation">Email automation</Link> and click Run now.
        </p>
        <div className={styles.bulkRow}>
          <label className={styles.label}>
            Audience
            <select
              className={styles.input}
              value={bulkAudience}
              onChange={(e) => setBulkAudience(e.target.value as "all" | "follow_up_queue" | "group" | "new_leads")}
            >
              <option value="follow_up_queue">Follow-up queue only</option>
              <option value="new_leads">New leads</option>
              <option value="all">All CRM contacts</option>
              <option value="group">Specific group</option>
            </select>
          </label>
          {bulkAudience === "group" ? (
            <label className={styles.label}>
              Group
              <select className={styles.input} value={bulkGroupId} onChange={(e) => setBulkGroupId(e.target.value)}>
                {groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({g.memberCount})
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          <label className={styles.label}>
            Template
            <select className={styles.input} value={bulkTemplateId} onChange={(e) => setBulkTemplateId(e.target.value)}>
              {templates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.label}>
            Max recipients
            <input
              className={styles.input}
              type="number"
              min={1}
              max={1200}
              value={bulkLimit}
              onChange={(e) => setBulkLimit(e.target.value)}
            />
          </label>
        </div>
        <p className={styles.muted}>
          Sends from the CRM in small batches. To send from the Gmail app instead, use <strong>Export group for Gmail</strong> above.
        </p>
        <div className={styles.bulkSendRow} aria-busy={bulkSending}>
          <button
            type="button"
            className={styles.saveBtn}
            disabled={bulkSending}
            onClick={async () => {
              setBulkMessage("");
              setBulkError("");
              setBulkSendCounts(null);
              setBulkSending(true);
              const batchSize = 10;
              const maxRecipients = Math.min(Math.max(Number(bulkLimit || 100), 1), 1200);
              let offset = 0;
              let totalSent = 0;
              let totalFailed = 0;
              let totalAttempted = 0;
              try {
                while (offset < maxRecipients) {
                  setBulkMessage(`Sending batch… ${Math.min(offset, maxRecipients)}/${maxRecipients}`);
                  const res = await fetch("/api/crm/send-bulk", {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      audience: bulkAudience,
                      groupId: bulkAudience === "group" ? bulkGroupId : undefined,
                      templateId: bulkTemplateId,
                      limit: maxRecipients,
                      offset,
                      batchSize,
                    }),
                  });
                  const json = await readCrmResponseJson<{
                    ok?: boolean;
                    message?: string;
                    attempted?: number;
                    sent?: number;
                    failed?: number;
                    hasMore?: boolean;
                    nextOffset?: number;
                    totalInAudience?: number;
                    primaryFailureReason?: string;
                    failures?: Array<{ email: string; reason: string }>;
                  }>(res);
                  if (!res.ok || !json.ok) {
                    setBulkError(json.message || "Bulk send failed.");
                    if (totalAttempted > 0) {
                      setBulkSendCounts({ sent: totalSent, failed: totalFailed, attempted: totalAttempted });
                    }
                    return;
                  }
                  const attempted = json.attempted ?? 0;
                  const sent = json.sent ?? 0;
                  const failed = json.failed ?? 0;
                  totalSent += sent;
                  totalFailed += failed;
                  totalAttempted += attempted;
                  setBulkSendCounts({ sent: totalSent, failed: totalFailed, attempted: totalAttempted });
                  if (failed > 0 && sent === 0 && totalAttempted === attempted) {
                    setBulkError(
                      json.message ||
                        `All sends failed: ${json.primaryFailureReason || json.failures?.[0]?.reason || "unknown"}`,
                    );
                    setBulkMessage("");
                    return;
                  }
                  offset = json.nextOffset ?? offset + attempted;
                  if (!json.hasMore || attempted === 0) break;
                  await new Promise((resolve) => setTimeout(resolve, 400));
                }
                setBulkMessage(
                  `Bulk send complete. Attempted ${totalAttempted}, sent ${totalSent}, failed ${totalFailed}.`,
                );
              } finally {
                setBulkSending(false);
              }
            }}
          >
            {bulkSending ? "Sending…" : "Send bulk"}
          </button>
          <span
            className={`${styles.bulkSendStatus} ${bulkSending ? styles.bulkSendStatusSending : ""}`}
            aria-live="polite"
          >
            {bulkSending ? (
              <>Sending emails…</>
            ) : bulkSendCounts ? (
              <>
                {bulkSendCounts.sent} sent
                {bulkSendCounts.failed > 0 ? ` · ${bulkSendCounts.failed} failed` : ""}
                {bulkSendCounts.attempted > 0
                  ? ` (${bulkSendCounts.attempted} attempted)`
                  : ""}
              </>
            ) : null}
          </span>
        </div>
        {bulkMessage ? <p className={styles.muted}>{bulkMessage}</p> : null}
        {bulkError ? <p className={styles.err}>{bulkError}</p> : null}
      </section>
    </main>
  );
}
