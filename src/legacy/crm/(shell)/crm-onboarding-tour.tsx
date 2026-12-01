"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import styles from "./crm-onboarding-tour.module.css";

const STORAGE_DONE = "sriii_crm_tour_v1_done";
const SESSION_REPLAY = "sriii_crm_tour_replay";

type Step = {
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
};

const STEPS: Step[] = [
  {
    title: "Welcome to the CRM",
    body: "This workspace is separate from the public site. Use the left sidebar to jump between areas. This short tour explains what each section is for — use Next, or Skip tour anytime.",
  },
  {
    title: "Dashboard",
    body: "Your daily snapshot: KPIs, follow-up queue count, funnel summary, recent leads, team tasks, and week/month plans.",
    href: "/crm",
    linkLabel: "Open Dashboard",
  },
  {
    title: "Contacts",
    body: "Master contact list, statuses, CSV import, email sends, and lead details (source, notes). Filter to the follow-up queue when you only want people who need outreach.",
    href: "/crm/contacts",
    linkLabel: "Open leads",
  },
  {
    title: "Form inbox",
    body: "Contact form messages and booking requests (with full text and fields) land here. Insights shows funnel volumes only—open Form inbox when you need what someone actually wrote.",
    href: "/crm/submissions",
    linkLabel: "Open form inbox",
  },
  {
    title: "Mail & templates",
    body: "Templates hold reusable email copy for faster outreach and follow-ups.",
    href: "/crm/templates",
    linkLabel: "Mail & templates",
  },
  {
    title: "Knowledge Hub, Impacts & Insights",
    body: "Internal resources and impact tracking. Insights pulls site funnel and trends from Supabase (plus quarterly KPIs on the same page).",
    href: "/crm/insights",
    linkLabel: "Insights",
  },
  {
    title: "Insights & reporting",
    body: "Insights combines funnel tracking and key CRM metrics. You’re done — Finish closes the tour, or jump to Insights now.",
    href: "/crm/insights",
    linkLabel: "Open Insights",
  },
];

function markDone(): void {
  try {
    localStorage.setItem(STORAGE_DONE, "1");
  } catch {
    /* ignore */
  }
}

export function CrmOnboardingTour() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      if (localStorage.getItem(STORAGE_DONE) === "1") {
        if (sessionStorage.getItem(SESSION_REPLAY) === "1") {
          sessionStorage.removeItem(SESSION_REPLAY);
        } else {
          return;
        }
      }
    } catch {
      return;
    }

    const w = window as unknown as { __sriiiCrmTourScheduled?: boolean };
    if (w.__sriiiCrmTourScheduled) return;
    w.__sriiiCrmTourScheduled = true;

    setOpen(true);
    setIndex(0);
  }, []);

  const finish = useCallback(() => {
    markDone();
    setOpen(false);
  }, []);

  const skip = useCallback(() => {
    markDone();
    setOpen(false);
  }, []);

  if (!open) return null;

  const step = STEPS[index];
  const last = index === STEPS.length - 1;

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="crm-tour-title">
      <button type="button" className={styles.backdrop} onClick={skip} aria-label="Skip tour" />
      <div className={styles.card}>
        <p className={styles.step}>
          Step {index + 1} of {STEPS.length}
        </p>
        <h2 id="crm-tour-title" className={styles.title}>
          {step.title}
        </h2>
        <p className={styles.body}>{step.body}</p>
        {step.href ? (
          <Link
            href={step.href}
            className={styles.link}
            onClick={() => {
              markDone();
              setOpen(false);
            }}
          >
            {step.linkLabel || "Open this area"} →
          </Link>
        ) : null}
        <div className={styles.actions}>
          {index > 0 ? (
            <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={() => setIndex((i) => i - 1)}>
              Back
            </button>
          ) : null}
          {last ? (
            <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={finish}>
              Finish
            </button>
          ) : (
            <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => setIndex((i) => i + 1)}>
              Next
            </button>
          )}
          <button type="button" className={styles.btnSkip} onClick={skip}>
            Skip tour
          </button>
        </div>
      </div>
    </div>
  );
}

export { SESSION_REPLAY, STORAGE_DONE };
