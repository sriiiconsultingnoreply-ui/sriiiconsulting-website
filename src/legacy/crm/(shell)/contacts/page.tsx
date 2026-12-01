import { Suspense } from "react";

import { CrmApp } from "../crm-app";

export default function CrmContactsPage() {
  return (
    <Suspense fallback={<div style={{ padding: "2rem", color: "#64748b" }}>Loading…</div>}>
      <CrmApp
        title="Contacts"
        subtitle="People in your CRM. Use Log ✓ or contact details to record follow-ups from personal email or calls (no company inbox required). Conversation notes capture what was said. Tabs filter the same list."
        showTemplates={false}
      />
    </Suspense>
  );
}
