import fs from "fs/promises";
import path from "node:path";

const SUPABASE_URL = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "");
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

if (!SUPABASE_URL || !KEY) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.\nSet them (e.g. via .env) and re-run: node scripts/dump-automation-db.mjs");
  process.exit(1);
}

const outDir = path.join(process.cwd(), ".data");
await fs.mkdir(outDir, { recursive: true });

const tables = [
  "crm_campaign_automations",
  "crm_campaign_automation_state",
  "crm_campaign_automation_runs",
  "crm_campaign_automation_deletions",
  "crm_campaign_delivery_audit",
];

async function fetchTable(table) {
  const url = `${SUPABASE_URL}/rest/v1/${table}?select=*`;
  const res = await fetch(url, {
    method: "GET",
    headers: {
      apikey: KEY,
      Authorization: `Bearer ${KEY}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Request failed for ${table}: ${res.status} ${text}`);
  }
  return res.json();
}

(async () => {
  try {
    for (const table of tables) {
      console.log(`Fetching ${table}...`);
      const rows = await fetchTable(table).catch((e) => {
        console.error(`Could not fetch ${table}:`, e.message || e);
        return null;
      });
      if (!rows) continue;
      const outJson = path.join(outDir, `${table}.json`);
      await fs.writeFile(outJson, JSON.stringify(rows, null, 2), "utf8");
      console.log(`Wrote ${outJson} (${rows.length} rows)`);

      // For the automations config table, also write an ndjson file compatible with local fallback
      if (table === "crm_campaign_automations") {
        const ndjsonPath = path.join(outDir, "crm-campaign-automation.ndjson");
        const lines = rows.map((r) => JSON.stringify(r)).join("\n") + (rows.length ? "\n" : "");
        await fs.writeFile(ndjsonPath, lines, "utf8");
        console.log(`Wrote ${ndjsonPath}`);
      }
    }
    console.log("Done.");
    console.log("Next: verify .data files and ensure your app's .env contains SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  } catch (e) {
    console.error("Dump failed:", e.message || e);
    process.exit(2);
  }
})();
