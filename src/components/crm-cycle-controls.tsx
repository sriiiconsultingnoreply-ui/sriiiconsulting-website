"use client";

import { useState } from "react";
import { Play, RefreshCw } from "lucide-react";

export function CrmCycleControls() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function run(action: "run_cycle") {
    setLoading(true);
    setStatus("");
    try {
      const response = await fetch("/api/crm/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const result = await response.json() as { error?: string; report?: Record<string, number> };
      if (!response.ok) throw new Error(result.error || "CRM cycle could not run.");
      setStatus(`Cycle complete: ${result.report?.recommendationsCreated || 0} recommendations, ${result.report?.teamTasksCreated || 0} tasks.`);
      window.setTimeout(() => window.location.reload(), 700);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "CRM cycle could not run.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="crm-cycle-controls">
      <button type="button" onClick={() => run("run_cycle")} disabled={loading}>
        {loading ? <RefreshCw className="spin" size={15} /> : <Play size={15} />}
        {loading ? "Running cycle…" : "Run CRM cycle"}
      </button>
      {status && <span role="status">{status}</span>}
    </div>
  );
}
