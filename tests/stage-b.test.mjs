import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("actual brand logo exists", () => {
  assert.equal(existsSync(new URL("public/assets/images/logo.png", root)), true);
  assert.equal(existsSync(new URL("public/assets/images/logo.png.webp", root)), true);
});

test("every configured resource PDF exists", () => {
  const source = readFileSync(new URL("src/data/resources.ts", root), "utf8");
  const filePaths = [...source.matchAll(/filePath:\s*["']([^"']+)["']/g)]
    .map((match) => match[1])
    .filter((path) => path.startsWith("/assets/docs/"));

  assert.equal(filePaths.length, 6);
  for (const filePath of filePaths) {
    const relative = filePath.replace(/^\/assets\//, "public/assets/");
    assert.equal(existsSync(new URL(relative, root)), true, `${filePath} should exist`);
  }
});

test("CTA registry contains required business journeys", () => {
  const source = readFileSync(new URL("src/config/ctas.ts", root), "utf8");
  for (const id of [
    "take_smarter_hustle_assessment",
    "explore_coaching_pathways",
    "view_business_coaching",
    "book_coaching_session",
    "book_free_discovery_call",
    "apply_accelerator",
    "philly_host_support",
    "download_toolkit",
    "subscribe_now",
    "visit_knowledge_hub",
  ]) {
    assert.match(source, new RegExp(`${id}:\\s*\\{`));
  }
});

test("Stage C booking and CRM routes exist", () => {
  assert.equal(existsSync(new URL("src/app/booking/page.tsx", root)), true);
  assert.equal(existsSync(new URL("src/app/api/booking/route.ts", root)), true);
  assert.equal(existsSync(new URL("src/app/crm/page.tsx", root)), true);
  assert.equal(existsSync(new URL("src/app/crm/login/page.tsx", root)), true);
});

test("Automation ecosystem core files exist", () => {
  for (const file of [
    "src/lib/ai-intelligence.ts",
    "src/lib/email-service.ts",
    "src/lib/workflow-engine.ts",
    "src/app/api/newsletter/route.ts",
    "src/app/api/assessment/route.ts",
    "src/app/api/crm/ai/analyze/route.ts",
    "src/app/crm/[module]/page.tsx",
    "supabase/migrations/20261201_automation_automation_center.sql",
  ]) {
    assert.equal(existsSync(new URL(file, root)), true, `${file} should exist`);
  }
});

test("Stage D public experience routes exist", () => {
  for (const file of [
    "src/app/shorty-business-action-plan/page.tsx",
    "src/components/shorty-action-plan-chat.tsx",
    "src/app/api/sbap-ai-help/route.ts",
    "src/app/fifa-airbnb-referral/page.tsx",
  ]) {
    assert.equal(existsSync(new URL(file, root)), true, `${file} should exist`);
  }
});

test("Global chat, sitemap and old-route protections exist", () => {
  for (const file of [
    "src/components/site-chat-widget.tsx",
    "src/app/sitemap.ts",
    "src/app/robots.ts",
    "src/app/enroll/page.tsx",
  ]) {
    assert.equal(existsSync(new URL(file, root)), true, `${file} should exist`);
  }
  const accelerator = readFileSync(new URL("src/app/accelerator/page.tsx", root), "utf8");
  assert.doesNotMatch(accelerator, /https:\/\/sriiiconsulting\.org\/(?:enroll|accelerator-course|booking)/);
});

test("Analytics and visual transformation foundations exist", () => {
  for (const file of [
    "src/components/analytics.tsx",
    "src/lib/analytics.ts",
    "src/app/crm/crm-shell.tsx",
  ]) {
    assert.equal(existsSync(new URL(file, root)), true, `${file} should exist`);
  }
  const pkg = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
  assert.equal(Boolean(pkg.dependencies["@vercel/analytics"]), true);
  assert.equal(Boolean(pkg.dependencies["@vercel/speed-insights"]), true);
});

test("GA browser measurement ID matches the verified production stream", () => {
  const source = readFileSync(new URL("src/lib/analytics.ts", root), "utf8");
  assert.match(source, /G-P1DNDGG9YP/);
  assert.doesNotMatch(source, /G-00RB9ZSJYB/);
});

test("Transactional sender and legacy-address repair", () => {
  const emailSource = readFileSync(new URL("src/lib/email-service.ts", root), "utf8");
  assert.match(emailSource, /noreply@sriiiconsulting\.org/);
  const publicSourceFiles = [
    "src/app/contact/page.tsx",
    "src/components/site-footer.tsx",
    "src/app/api/booking/route.ts",
  ];
  for (const file of publicSourceFiles) {
    const source = readFileSync(new URL(file, root), "utf8");
    assert.doesNotMatch(source, /hello@sriiiconsulting\.com/);
  }
});

test("Missing CRM migration is documented and contains required audit tables", () => {
  const migration = readFileSync(new URL("supabase/migrations/20261201_automation_automation_center.sql", root), "utf8");
  for (const table of [
    "automation_email_deliveries",
    "automation_runs",
    "crm_cleaning_actions",
    "crm_ai_recommendations",
    "crm_approval_queue",
    "crm_communication_consent",
    "crm_contact_merges",
  ]) {
    assert.match(migration, new RegExp(`create table if not exists public\\.${table}`));
  }
  assert.doesNotMatch(migration, /drop table|truncate/i);
});
