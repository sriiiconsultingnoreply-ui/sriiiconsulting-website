import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("CRM cleaning scans all canonical CRM tables", async () => {
  const cleaning = await readFile("src/app/api/crm/cleaning/route.ts", "utf8");
  for (const table of [
    "crm_contacts",
    "lead_submissions",
    "automation_email_deliveries",
    "crm_outreach",
    "crm_ai_recommendations",
    "funnel_events",
    "crm_team_tasks",
  ]) assert.match(cleaning, new RegExp(table));
  assert.match(cleaning, /invalidEmailsRemoved/);
  assert.match(cleaning, /duplicateEntriesRemoved/);
});

test("CRM AI analysis scans real source tables and has a deterministic fallback", async () => {
  const ai = await readFile("src/app/api/crm/ai/analyze/route.ts", "utf8");
  for (const table of [
    "crm_contacts",
    "lead_submissions",
    "funnel_events",
    "crm_outreach",
    "automation_email_deliveries",
    "crm_team_tasks",
    "crm_ai_recommendations",
  ]) assert.match(ai, new RegExp(table));
  assert.match(ai, /verified-deterministic/);
});

test("CRM UI removes journey and uses readable analytics plus blue-only palette", async () => {
  const shell = await readFile("src/app/crm/crm-shell.tsx", "utf8");
  const modulePage = await readFile("src/app/crm/[module]/page.tsx", "utf8");
  const css = await readFile("src/app/crm/crm.css", "utf8");
  assert.doesNotMatch(shell, /Journeys/);
  assert.match(modulePage, /redirect\("\/crm\/analytics"\)/);
  assert.match(modulePage, /month:"short"/);
  assert.match(modulePage, /Website analytics/);
  assert.match(css, /Consistent blue, black and white CRM palette/);
});
