import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("circular CRM cycle has cleaning, qualification, reassessment, and human approval", async () => {
  const cycle = await readFile("src/lib/crm-cycle.ts", "utf8");
  const route = await readFile("src/app/api/cron/crm-cycle/route.ts", "utf8");
  const actions = await readFile("src/app/api/crm/actions/route.ts", "utf8");
  assert.match(cycle, /quarantinedContacts/);
  assert.match(cycle, /human_approval_required: true/);
  assert.match(cycle, /teamTasksCreated/);
  assert.match(cycle, /engagementReassessed/);
  assert.match(route, /CRON_SECRET/);
  assert.match(actions, /runCrmCycle/);
  assert.match(actions, /approve_recommendation/);
  assert.doesNotMatch(actions, /sendTransactionalEmail/);
});

test("email engagement webhook is signed and provider-neutral", async () => {
  const webhook = await readFile("src/app/api/crm/email-events/route.ts", "utf8");
  assert.match(webhook, /x-srii-signature/);
  assert.match(webhook, /timingSafeEqual/);
  assert.match(webhook, /replied_at/);
  assert.match(webhook, /clicked_at/);
  assert.match(webhook, /opened_at/);
});
