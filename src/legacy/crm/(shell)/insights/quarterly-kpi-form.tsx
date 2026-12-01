"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import styles from "./quarterly-kpi-form.module.css";

type Props = {
  year: number;
  quarter: number;
  notes: string;
  queryString: string;
};

export function QuarterlyKpiForm({ year, quarter, notes, queryString }: Props) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [nNew, setNNew] = useState("");
  const [nContacted, setNContacted] = useState("");
  const [nDiscovery, setNDiscovery] = useState("");
  const [nClient, setNClient] = useState("");
  const [noteText, setNoteText] = useState(notes);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);
    const res = await fetch("/api/crm/quarterly-kpis", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        year,
        quarter,
        newLeadsOverride: nNew.trim() === "" || Number.isNaN(Number(nNew)) ? null : Number(nNew),
        leadsContactedOverride:
          nContacted.trim() === "" || Number.isNaN(Number(nContacted)) ? null : Number(nContacted),
        discoveryCallsOverride:
          nDiscovery.trim() === "" || Number.isNaN(Number(nDiscovery)) ? null : Number(nDiscovery),
        coachingConversionsOverride: nClient.trim() === "" || Number.isNaN(Number(nClient)) ? null : Number(nClient),
        notes: noteText,
      }),
    });
    const json = (await res.json()) as { ok?: boolean; message?: string };
    if (res.status === 401) {
      window.location.href = "/crm/login";
      return;
    }
    if (!res.ok) {
      setError(json.message || "Save failed");
      return;
    }
    setMessage("Saved.");
    router.push(`/crm/insights?${queryString}`);
    router.refresh();
  }

  return (
    <section className={styles.section}>
      <h3 className={styles.h3}>Manual overrides (optional)</h3>
      <p className={styles.muted}>
        Leave blank to use computed values. Filled numbers replace the metric for this quarter only.
      </p>
      {message ? <p className={styles.ok}>{message}</p> : null}
      {error ? <p className={styles.err}>{error}</p> : null}
      <form className={styles.form} onSubmit={(ev) => void save(ev)}>
        <label className={styles.label}>
          New leads override
          <input type="number" min={0} value={nNew} onChange={(e) => setNNew(e.target.value)} placeholder="—" />
        </label>
        <label className={styles.label}>
          Contacted override
          <input type="number" min={0} value={nContacted} onChange={(e) => setNContacted(e.target.value)} placeholder="—" />
        </label>
        <label className={styles.label}>
          Discovery calls override
          <input type="number" min={0} value={nDiscovery} onChange={(e) => setNDiscovery(e.target.value)} placeholder="—" />
        </label>
        <label className={styles.label}>
          Coaching conversions override
          <input type="number" min={0} value={nClient} onChange={(e) => setNClient(e.target.value)} placeholder="—" />
        </label>
        <label className={`${styles.label} ${styles.full}`}>
          Notes
          <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} rows={3} />
        </label>
        <button type="submit" className={styles.submit}>
          Save overrides
        </button>
      </form>
    </section>
  );
}
