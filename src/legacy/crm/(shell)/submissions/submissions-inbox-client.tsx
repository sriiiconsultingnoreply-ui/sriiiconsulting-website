"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { readCrmResponseJson } from "@/lib/crm-parse-response";
import type { LeadSubmission, LeadType } from "@/lib/lead-store";
import { SITE_FORM_LEAD_TYPES } from "@/lib/lead-store";

import styles from "./submissions.module.css";

function typeLabel(type: LeadType): string {
  switch (type) {
    case "contact":
      return "Contact form";
    case "consultation":
      return "Booking request";
    case "booking":
      return "Booking (checkout)";
    case "lead_magnet":
      return "Lead magnet";
    case "newsletter":
      return "Newsletter";
    case "fifa_guide":
      return "FIFA guide";
    case "event_registration":
      return "Event signup";
    case "sbap_plan":
      return "SBAP plan";
    case "sbap_email":
      return "SBAP email";
    default:
      return type === "other" ? "Other" : String(type);
  }
}

function stripAttribution(payload: Record<string, unknown>): Record<string, unknown> {
  const { attribution: _a, ...rest } = payload;
  return rest;
}

function submissionMessage(row: LeadSubmission): string {
  const n = row.notes?.trim();
  if (n) return n;
  const p = row.payload;
  if (!p || typeof p !== "object") return "";
  const o = p as Record<string, unknown>;
  const keys = ["message", "challenge", "goals", "must_discuss", "anything_else", "interest", "excited_about"];
  for (const k of keys) {
    const v = o[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

type Props = {
  initialRows: LeadSubmission[];
  scopeAll: boolean;
};

export function SubmissionsInboxClient({ initialRows, scopeAll }: Props) {
  const [rows, setRows] = useState(initialRows);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");
  const [bulkBusy, setBulkBusy] = useState(false);

  const filtered = useMemo(
    () => (scopeAll ? rows : rows.filter((r) => SITE_FORM_LEAD_TYPES.includes(r.type))),
    [rows, scopeAll],
  );
  const limited = filtered.slice(0, 400);
  const scopeLabel = scopeAll ? "all submission types" : "contact & booking submissions";

  async function deleteOne(id: string, label: string) {
    if (!window.confirm(`Permanently delete this ${label} entry? This cannot be undone.`)) return;
    setError("");
    setMessage("");
    setBusyId(id);
    try {
      const res = await fetch("/api/crm/submissions", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id }),
      });
      const json = await readCrmResponseJson<{ ok?: boolean; message?: string }>(res);
      if (!res.ok || !json.ok) {
        setError(json.message || "Could not delete submission.");
        return;
      }
      setRows((prev) => prev.filter((r) => r.id !== id));
      setMessage("Submission deleted.");
    } finally {
      setBusyId("");
    }
  }

  async function deleteAllInView() {
    if (!limited.length) return;
    const confirmText = scopeAll
      ? "Permanently delete ALL submissions in the database (every type)? This cannot be undone."
      : "Permanently delete ALL contact & booking submissions? Newsletter, FIFA, and other types will stay. This cannot be undone.";
    if (!window.confirm(confirmText)) return;
    setError("");
    setMessage("");
    setBulkBusy(true);
    try {
      const res = await fetch("/api/crm/submissions", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "deleteAll", scope: scopeAll ? "all" : "forms" }),
      });
      const json = await readCrmResponseJson<{ ok?: boolean; deletedCount?: number; message?: string }>(res);
      if (!res.ok || !json.ok) {
        setError(json.message || "Could not delete submissions.");
        return;
      }
      setRows((prev) => (scopeAll ? [] : prev.filter((r) => !SITE_FORM_LEAD_TYPES.includes(r.type))));
      setMessage(`Deleted ${json.deletedCount ?? 0} submission(s).`);
    } finally {
      setBulkBusy(false);
    }
  }

  return (
    <>
      <p className={styles.hint}>
        <strong>Funnel vs inbox:</strong> <Link href="/crm/insights#site-funnel">Insights → Site funnel</Link> is for
        volume and trends. This page is the source of truth for form copy, challenges, and contact details.{" "}
        <strong>Delete</strong> removes inbox rows permanently (CRM contacts are not removed).
      </p>

      {message ? <p className={styles.bannerOk}>{message}</p> : null}
      {error ? <p className={styles.bannerErr}>{error}</p> : null}

      <div className={styles.filters} role="navigation" aria-label="Submission scope">
        <span className={styles.filtersLabel}>Show</span>
        <Link href="/crm/submissions" className={`${styles.filterLink}${!scopeAll ? ` ${styles.filterOn}` : ""}`}>
          Contact &amp; booking
        </Link>
        <Link href="/crm/submissions?scope=all" className={`${styles.filterLink}${scopeAll ? ` ${styles.filterOn}` : ""}`}>
          All submission types
        </Link>
      </div>

      {limited.length ? (
        <div className={styles.toolbar}>
          <span className={styles.toolbarCount}>
            {limited.length} {scopeLabel}
            {filtered.length > limited.length ? ` (showing first ${limited.length})` : ""}
          </span>
          <button
            type="button"
            className={styles.btnDanger}
            disabled={bulkBusy}
            onClick={() => void deleteAllInView()}
          >
            {bulkBusy ? "Deleting…" : scopeAll ? "Delete all submissions" : "Delete all in this view"}
          </button>
        </div>
      ) : null}

      {limited.length === 0 ? (
        <div className={styles.empty}>
          {scopeAll
            ? "No submissions recorded yet. When Supabase lead tracking is connected, entries appear here."
            : "No contact or booking submissions yet. Try “All submission types”, or confirm the site forms post to the lead API."}
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>When</th>
                <th>Type</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Message / details</th>
                <th>Page</th>
                <th>CRM</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {limited.map((row) => {
                const msg = submissionMessage(row);
                const displayMsg = msg || "—";
                const payload =
                  row.payload && typeof row.payload === "object"
                    ? stripAttribution(row.payload as Record<string, unknown>)
                    : {};
                const hasPayload = Object.keys(payload).length > 0;
                const when = row.createdAt ? new Date(row.createdAt).toLocaleString() : "—";
                const contactHref = row.email
                  ? `/crm/contacts?q=${encodeURIComponent(row.email)}`
                  : "/crm/contacts";

                return (
                  <tr key={row.id}>
                    <td className={styles.mono}>{when}</td>
                    <td>
                      <span className={styles.typePill}>{typeLabel(row.type)}</span>
                    </td>
                    <td>{row.name || "—"}</td>
                    <td className={styles.mono}>{row.email || "—"}</td>
                    <td className={styles.mono}>{row.phone || "—"}</td>
                    <td>
                      <div className={styles.message} title={msg.length > 160 ? msg : undefined}>
                        {displayMsg}
                      </div>
                      {hasPayload ? (
                        <details>
                          <summary className={styles.detailsBtn}>Raw fields</summary>
                          <pre className={styles.pre}>{JSON.stringify(payload, null, 2)}</pre>
                        </details>
                      ) : null}
                    </td>
                    <td className={styles.mono}>{row.page || row.source || "—"}</td>
                    <td>
                      {row.email ? (
                        <Link href={contactHref} className={styles.link}>
                          Open contact
                        </Link>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        className={styles.btnDangerSm}
                        disabled={busyId === row.id}
                        onClick={() => void deleteOne(row.id, typeLabel(row.type))}
                      >
                        {busyId === row.id ? "…" : "Delete"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
