"use client";

import { useState } from "react";
import { Brush, Sparkles } from "lucide-react";

export function CrmDataControls({ mode }: { mode: "clean" | "ai" }) {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function run() {
    setLoading(true);
    setStatus("");
    try {
      const response = await fetch(mode === "clean" ? "/api/crm/cleaning" : "/api/crm/ai/analyze", {
        method: "POST",
      });
      const result = await response.json() as {
        error?: string;
        report?: Record<string, number>;
        source?: string;
        verifiedData?: Record<string, unknown>;
      };
      if (!response.ok) throw new Error(result.error || "Could not run CRM analysis.");
      if (mode === "clean") {
        setStatus(`Cleaned ${result.report?.invalidEmailsRemoved || 0} invalid emails, ${result.report?.duplicateEntriesRemoved || 0} duplicates, and ${result.report?.suspiciousEntriesRemoved || 0} suspicious entries.`);
      } else {
        setStatus(`AI analysis completed from ${result.verifiedData?.tablesScanned ? "all CRM source tables" : "CRM data"} (${result.source || "deterministic"}).`);
      }
      window.setTimeout(() => window.location.reload(), 900);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not run the CRM action.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="crm-data-controls">
      <button type="button" onClick={run} disabled={loading}>
        {mode === "clean" ? <Brush size={16} /> : <Sparkles size={16} />}
        {loading ? "Working…" : mode === "clean" ? "Clean CRM data" : "Analyze real CRM data"}
      </button>
      {status && <span role="status">{status}</span>}
    </div>
  );
}
