"use client";

import { useState } from "react";

export function CrmRecordActions({
  action,
  id,
  email,
  label,
}: {
  action: "approve_recommendation" | "dismiss_recommendation" | "complete_task" | "start_task" | "restore_cleaning";
  id: string;
  email?: string;
  label: string;
}) {
  const [status, setStatus] = useState("");

  async function run() {
    setStatus("Saving...");
    try {
      const response = await fetch("/api/crm/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, id, email }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Action could not be saved.");
      setStatus("Saved");
      window.setTimeout(() => window.location.reload(), 400);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Action could not be saved.");
    }
  }

  return (
    <span className="crm-record-action">
      <button type="button" onClick={run}>{label}</button>
      {status && <small role="status">{status}</small>}
    </span>
  );
}
