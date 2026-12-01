"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { funnelBucketLabel } from "@/lib/funnel-store";

import styles from "./crm-dashboard-hub.module.css";

type Kpis = {
  totalContacts: number;
  followUpQueue: number;
  contactedThisWeek: number;
  newLeadsThisWeek: number;
  clients: number;
  discoveryPipeline: number;
  funnelEventsThisMonth: number;
  uniqueSessions: number;
};

type DashboardPayload = {
  kpis: Kpis;
  statusBreakdown: Record<string, number>;
  funnel: {
    totals: { totalEvents: number; conversionRate: number };
    funnelCounts: Record<string, number>;
    trend: Array<{ day: string; count: number }>;
  };
  recentContacts: Array<{ name: string; email: string; lastInbound: string; status: string }>;
  tasks: Array<{
    id: string;
    title: string;
    assignee: string;
    dueAt: string;
    status: string;
    priority: string;
  }>;
  plans: { weekKey: string; monthKey: string; week: string; month: string };
  assigneeOptions: string[];
};

const DONUT_COLORS = ["#6366f1", "#f97316", "#10b981", "#ec4899", "#0ea5e9", "#a855f7", "#14b8a6"];

function conicFromCounts(counts: Record<string, number>): {
  style: CSSProperties;
  legend: Array<{ label: string; value: number; color: string }>;
} {
  const entries = Object.entries(counts)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const total = entries.reduce((s, [, c]) => s + c, 0) || 1;
  let acc = 0;
  const parts: string[] = [];
  const legend: Array<{ label: string; value: number; color: string }> = [];
  entries.forEach(([label, v], i) => {
    const deg = entries.length === 1 ? 360 : (v / total) * 360;
    const start = acc;
    acc += deg;
    const color = DONUT_COLORS[i % DONUT_COLORS.length];
    parts.push(`${color} ${start}deg ${acc}deg`);
    legend.push({ label: funnelBucketLabel(label), value: v, color });
  });
  if (!parts.length) {
    return { style: { background: "#e2e8f0" }, legend: [] };
  }
  return { style: { background: `conic-gradient(${parts.join(", ")})` }, legend };
}

export function CrmDashboardHub() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [weekPlan, setWeekPlan] = useState("");
  const [monthPlan, setMonthPlan] = useState("");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState<"low" | "medium" | "high">("medium");
  const [planMessage, setPlanMessage] = useState<string | null>(null);
  const [taskMutationError, setTaskMutationError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    setTaskMutationError(null);
    try {
      const dashRes = await fetch("/api/crm/dashboard", { credentials: "include" });
      if (dashRes.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      const json = (await dashRes.json()) as { ok?: boolean; message?: string } & Partial<DashboardPayload>;
      if (!dashRes.ok || !json.ok) throw new Error(json.message || "Failed to load dashboard");
      setData({
        kpis: json.kpis!,
        statusBreakdown: json.statusBreakdown || {},
        funnel: json.funnel!,
        recentContacts: json.recentContacts || [],
        tasks: json.tasks || [],
        plans: json.plans!,
        assigneeOptions: json.assigneeOptions?.length ? json.assigneeOptions : ["NK", "KB", "SAM"],
      });
      setWeekPlan(json.plans?.week || "");
      setMonthPlan(json.plans?.month || "");
      const opts = json.assigneeOptions?.filter(Boolean);
      if (opts?.length) {
        setNewTaskAssignee((prev) => prev || opts[0] || "");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Load failed");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filteredLeads = useMemo(() => {
    if (!data?.recentContacts) return [];
    const q = search.trim().toLowerCase();
    if (!q) return data.recentContacts;
    return data.recentContacts.filter(
      (c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q),
    );
  }, [data, search]);

  const trend = data?.funnel.trend || [];
  const maxTrend = Math.max(...trend.map((t) => t.count), 1);

  const donut = useMemo(() => conicFromCounts(data?.funnel.funnelCounts || {}), [data]);

  async function savePlan(scope: "week" | "month") {
    if (!data) return;
    setPlanMessage(null);
    setTaskMutationError(null);
    const key = scope === "week" ? data.plans.weekKey : data.plans.monthKey;
    const content = scope === "week" ? weekPlan : monthPlan;
    const res = await fetch("/api/crm/team-plans", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scope, key, content }),
    });
    if (!res.ok) {
      const j = (await res.json().catch(() => ({}))) as { message?: string };
      setPlanMessage(j.message || `Could not save ${scope} plan (${res.status}).`);
      return;
    }
    setPlanMessage(scope === "week" ? "Week plan saved." : "Month plan saved.");
    await load();
  }

  async function addTask() {
    if (!newTaskTitle.trim() || !data) return;
    const assignee = (newTaskAssignee || data.assigneeOptions[0] || "NK").trim();
    setTaskMutationError(null);
    try {
      const res = await fetch("/api/crm/team-tasks", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTaskTitle,
          assignee,
          priority: newTaskPriority,
        }),
      });
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!res.ok || !j.ok) {
        setTaskMutationError(j.message || `Could not add task (${res.status}).`);
        return;
      }
      setNewTaskTitle("");
      await load();
    } catch (e) {
      setTaskMutationError(e instanceof Error ? e.message : "Could not add task.");
    }
  }

  async function patchTask(id: string, status: string) {
    setTaskMutationError(null);
    try {
      const res = await fetch(`/api/crm/team-tasks/${encodeURIComponent(id)}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!res.ok || !j.ok) {
        setTaskMutationError(j.message || `Could not update task (${res.status}).`);
        return;
      }
      await load();
    } catch (e) {
      setTaskMutationError(e instanceof Error ? e.message : "Could not update task.");
    }
  }

  async function patchTaskAssignee(id: string, assignee: string) {
    setTaskMutationError(null);
    try {
      const res = await fetch(`/api/crm/team-tasks/${encodeURIComponent(id)}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignee }),
      });
      if (res.status === 401) {
        window.location.href = "/crm/login";
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!res.ok || !j.ok) {
        setTaskMutationError(j.message || `Could not reassign task (${res.status}).`);
        return;
      }
      await load();
    } catch (e) {
      setTaskMutationError(e instanceof Error ? e.message : "Could not reassign task.");
    }
  }

  const assigneeSelectValues = useCallback(
    (current: string) => {
      const base = data?.assigneeOptions?.length ? data.assigneeOptions : ["NK", "KB", "SAM"];
      const cur = current.trim() || "NK";
      return Array.from(new Set([...base, cur]));
    },
    [data?.assigneeOptions],
  );

  if (loading && !data) {
    return <div className={styles.loading}>Loading your command center…</div>;
  }
  if (error && !data) {
    return <div className={styles.err}>{error}</div>;
  }
  if (!data) return null;

  return (
    <div className={styles.wrap}>
      <div className={styles.topBar}>
        <div className={styles.greeting}>
          <h1>Welcome back</h1>
          <p>SRIII Consulting — team hub, leads, and tasks in one place.</p>
        </div>
        <div className={styles.actions}>
          <input
            className={styles.search}
            placeholder="Search leads…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search leads"
          />
          <Link href="/crm/contacts" className={`${styles.btn} ${styles.btnGhost}`}>
            View contacts
          </Link>
          <Link href="/crm/submissions" className={`${styles.btn} ${styles.btnGhost}`}>
            Form inbox
          </Link>
          <Link href="/crm/templates" className={`${styles.btn} ${styles.btnPrimary}`}>
            + Email
          </Link>
        </div>
      </div>

      <div className={styles.quickStrip}>
        <Link href="/crm" className={styles.pill}>
          Today
        </Link>
        <Link href="/crm/contacts" className={styles.pill}>
          Leads
        </Link>
        <Link href="/crm/contacts?view=queue" className={styles.pill}>
          Follow-ups
        </Link>
        <Link href="/crm/submissions" className={styles.pill}>
          Form inbox
        </Link>
        <Link href="/crm/templates" className={styles.pill}>
          Templates
        </Link>
        <Link href="/crm/insights" className={styles.pill}>
          Insights
        </Link>
      </div>


      <section className={styles.kpiGrid} aria-label="Key metrics">
        <div className={`${styles.kpi} ${styles.kpiOrange}`}>
          <div className={styles.kpiIcon}>📥</div>
          <div className={styles.kpiValue}>{data.kpis.totalContacts.toLocaleString()}</div>
          <div className={styles.kpiLabel}>Contacts</div>
        </div>
        <div className={`${styles.kpi} ${styles.kpiPink}`}>
          <div className={styles.kpiIcon}>⚡</div>
          <div className={styles.kpiValue}>{data.kpis.followUpQueue.toLocaleString()}</div>
          <div className={styles.kpiLabel}>Follow-up queue</div>
        </div>
        <div className={`${styles.kpi} ${styles.kpiGreen}`}>
          <div className={styles.kpiIcon}>✉️</div>
          <div className={styles.kpiValue}>{data.kpis.contactedThisWeek.toLocaleString()}</div>
          <div className={styles.kpiLabel}>Contacted (7d)</div>
        </div>
        <div className={`${styles.kpi} ${styles.kpiBlue}`}>
          <div className={styles.kpiIcon}>🆕</div>
          <div className={styles.kpiValue}>{data.kpis.newLeadsThisWeek.toLocaleString()}</div>
          <div className={styles.kpiLabel}>New leads (7d)</div>
        </div>
        <div className={`${styles.kpi} ${styles.kpiPurple}`}>
          <div className={styles.kpiIcon}>📅</div>
          <div className={styles.kpiValue}>{data.kpis.funnelEventsThisMonth.toLocaleString()}</div>
          <div className={styles.kpiLabel}>Funnel events (mo)</div>
        </div>
        <div className={`${styles.kpi} ${styles.kpiRed}`}>
          <div className={styles.kpiIcon}>🎯</div>
          <div className={styles.kpiValue}>{data.kpis.discoveryPipeline.toLocaleString()}</div>
          <div className={styles.kpiLabel}>Discovery calls</div>
        </div>
      </section>

      {taskMutationError ? (
        <p className={styles.err} role="alert">
          {taskMutationError}
        </p>
      ) : null}

      <div className={styles.midGrid}>
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>Activity (last ~30 days)</h2>
          <div className={styles.trendBars}>
            {trend.length ? (
              trend.map((t) => {
                const pct = Math.round((t.count / maxTrend) * 100);
                return (
                  <div key={t.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", minWidth: 0 }}>
                    <div style={{ height: 100, width: "100%", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                      <div
                        className={styles.bar}
                        style={{
                          height: `${Math.max(8, pct)}%`,
                          width: "100%",
                          maxWidth: 28,
                        }}
                        title={`${t.day}: ${t.count}`}
                      />
                    </div>
                    <span className={styles.barLabel}>{t.day.slice(5)}</span>
                  </div>
                );
              })
            ) : (
              <p className={styles.taskMeta}>No funnel events yet — connect Supabase funnel tracking.</p>
            )}
          </div>
        </div>
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>Lead sources (funnel)</h2>
          <p className={styles.funnelHint}>
            Buckets group tracked events: <strong>Page views</strong> and <strong>Time on site</strong> come from every
            visit; <strong>FIFA</strong> / <strong>Booking</strong> are named actions.{" "}
            <strong>Other </strong> is only events we don&apos;t classify yet, not the same as &quot;page
            traffic&quot; once views are mapped.
          </p>
          <div className={styles.donutWrap}>
            <div className={styles.donut} style={donut.style} aria-hidden />
            <div className={styles.legend}>
              {donut.legend.length ? (
                donut.legend.map((row) => (
                  <div key={row.label} className={styles.legendRow}>
                    <span>
                      <span className={styles.legendDot} style={{ background: row.color }} />
                      {row.label}
                    </span>
                    <strong>{row.value}</strong>
                  </div>
                ))
              ) : (
                <p className={styles.taskMeta}>No funnel breakdown yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>Team tasks</h2>
          <ul className={styles.taskList}>
            {data.tasks.slice(0, 12).map((t) => (
              <li key={t.id} className={styles.taskItem}>
                <input
                  type="checkbox"
                  checked={t.status === "done"}
                  onChange={() => void patchTask(t.id, t.status === "done" ? "todo" : "done")}
                  aria-label={`Mark done ${t.title}`}
                />
                <div className={styles.taskBody}>
                  <div className={styles.taskTitle}>{t.title}</div>
                  <div className={styles.taskAssigneeRow}>
                    <label className={styles.visuallyHidden} htmlFor={`assignee-${t.id}`}>
                      Assignee
                    </label>
                    <select
                      id={`assignee-${t.id}`}
                      className={styles.taskAssigneeSelect}
                      value={t.assignee.trim() || "NK"}
                      onChange={(e) => void patchTaskAssignee(t.id, e.target.value)}
                    >
                      {assigneeSelectValues(t.assignee).map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                    <span className={styles.taskMeta}>
                      · {t.priority} · {new Date(t.dueAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.addTask}>
            <input
              placeholder="New task…"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
            />
            <select
              aria-label="Assign to"
              className={styles.taskAssigneeSelect}
              value={newTaskAssignee || data.assigneeOptions[0] || "NK"}
              onChange={(e) => setNewTaskAssignee(e.target.value)}
            >
              {data.assigneeOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <select value={newTaskPriority} onChange={(e) => setNewTaskPriority(e.target.value as "low" | "medium" | "high")}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => void addTask()}>
              Add task
            </button>
          </div>
        </div>

        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>Plans (week &amp; month)</h2>
          {planMessage ? <p className={styles.planFeedback}>{planMessage}</p> : null}
          <p className={styles.taskMeta}>Week of {data.plans.weekKey}</p>
          <textarea className={styles.planArea} value={weekPlan} onChange={(e) => setWeekPlan(e.target.value)} rows={4} />
          <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={() => void savePlan("week")}>
            Save week plan
          </button>
          <p className={styles.taskMeta} style={{ marginTop: "0.75rem" }}>
            Month {data.plans.monthKey}
          </p>
          <textarea className={styles.planArea} value={monthPlan} onChange={(e) => setMonthPlan(e.target.value)} rows={4} />
          <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={() => void savePlan("month")}>
            Save month plan
          </button>
        </div>
      </div>

      <div className={styles.panel} style={{ marginTop: "0.85rem" }}>
        <h2 className={styles.panelTitle}>Latest leads</h2>
        <table className={`${styles.table} ${styles.tableResponsive}`}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Last activity</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.slice(0, 12).map((c) => (
              <tr key={c.email}>
                <td data-label="Name">{c.name || "—"}</td>
                <td data-label="Email">{c.email}</td>
                <td data-label="Status">
                  <span className={styles.badge}>{c.status}</span>
                </td>
                <td data-label="Last activity">{new Date(c.lastInbound).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
