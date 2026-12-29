import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("concierge is mounted globally without replacing Coach Sam", async () => {
  const layout = await readFile("src/app/layout.tsx", "utf8");
  const concierge = await readFile("src/components/concierge.tsx", "utf8");
  assert.match(layout, /<Concierge \/\>/);
  assert.match(layout, /<SiteChatWidget \/\>/);
  assert.match(concierge, /visitor_category_selected/);
  assert.match(concierge, /journey_completed/);
  assert.match(concierge, /tour_skipped/);
  assert.match(concierge, /recommended_cta_clicked/);
});

test("Turnstile has production-safe explicit loading and hostname diagnostics", async () => {
  const widget = await readFile("src/components/turnstile-widget.tsx", "utf8");
  const verification = await readFile("src/lib/turnstile.ts", "utf8");
  const status = await readFile("src/app/api/turnstile-status/route.ts", "utf8");
  assert.match(widget, /render=explicit/);
  assert.match(verification, /NEXT_PUBLIC_SITE_URL/);
  assert.match(verification, /TURNSTILE_HOSTNAMES/);
  assert.match(status, /siteKeyConfigured/);
  assert.match(status, /secretConfigured/);
});

test("homepage includes an interactive business journey and creative hero", async () => {
  const page = await readFile("src/app/page.tsx", "utf8");
  const journey = await readFile("src/components/business-journey.tsx", "utf8");
  assert.match(page, /<BusinessJourney/);
  assert.match(page, /hero-orbit-one/);
  assert.match(journey, /Idea/);
  assert.match(journey, /Validation/);
  assert.match(journey, /Launch/);
  assert.match(journey, /Growth/);
  assert.match(journey, /Scale/);
});

test("assessment and Shorty plan include the requested final actions", async () => {
  const assessment = await readFile("src/components/readiness-assessment.tsx", "utf8");
  const shorty = await readFile("src/components/shorty-action-plan-chat.tsx", "utf8");
  assert.doesNotMatch(assessment, /Retake the check/);
  assert.match(shorty, /Download PDF/);
  assert.match(shorty, /downloadPlanPdf/);
  assert.match(shorty, /jspdf/);
});
