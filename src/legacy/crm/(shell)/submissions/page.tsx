import type { Metadata } from "next";
import Link from "next/link";

import { readLeadSubmissions } from "@/lib/lead-store";

import { SubmissionsInboxClient } from "./submissions-inbox-client";
import styles from "./submissions.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Form inbox · CRM",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams?: Promise<{ scope?: string }>;
};

export default async function CrmSubmissionsPage({ searchParams }: PageProps) {
  const params = (await searchParams) || {};
  const scopeAll = params.scope === "all";
  const rows = await readLeadSubmissions();

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.heroKicker}>Website</p>
        <h1 className={styles.heroTitle}>Form inbox</h1>
        <p className={styles.heroLead}>
          Every contact form message and booking request is stored here with full text. The funnel under Insights only
          shows event counts (how many clicks and submits), not the words people typed—use this inbox for the actual
          messages.
        </p>
        <Link href="/crm" className={styles.heroBack}>
          ← CRM dashboard
        </Link>
      </header>

      <SubmissionsInboxClient initialRows={rows} scopeAll={scopeAll} />
    </main>
  );
}
