"use client";

import { Fragment } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { CrmOnboardingTour } from "./crm-onboarding-tour";
import styles from "./shell.module.css";

const crmItems: Array<{ href: string; label: string; icon: string }> = [
  { href: "/crm", label: "Dashboard", icon: "◎" },
  { href: "/crm/contacts", label: "Contacts", icon: "◆" },
  { href: "/crm/submissions", label: "Form inbox", icon: "📥" },
  { href: "/crm/templates", label: "Mail & templates", icon: "✉" },
  { href: "/crm/automation", label: "Campaign send", icon: "⟳" },
  { href: "/crm/knowledge-hub", label: "Knowledge Hub", icon: "▤" },
  { href: "/crm/impacts", label: "Impacts", icon: "◇" },
  { href: "/crm/insights", label: "Insights", icon: "📊" },
];

function isCrmNavActive(pathname: string, href: string): boolean {
  if (href === "/crm") return pathname === "/crm";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function CrmShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  async function logout() {
    await fetch("/api/crm/auth/logout", { method: "POST", credentials: "include" });
    window.location.href = "/crm/login";
  }

  return (
    <div className={styles.shell} data-crm-app>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>SRIIICONSULTING · CRM</div>

        <Link href="/" className={styles.backToSite}>
          ← Back to site
        </Link>


        <nav className={styles.nav} aria-label="CRM">
          {crmItems.map((n, i) => {
            const active = isCrmNavActive(pathname, n.href);
            const isLast = i === crmItems.length - 1;
            return (
              <Fragment key={n.href}>
                {isLast ? (
                  <>
                    <p className={styles.navDividerLabel}>Map</p>
                    <div className={styles.navDivider} aria-hidden />
                  </>
                ) : null}
                <Link
                  href={n.href}
                  className={`${active ? styles.navActive : styles.navLink}${isLast ? ` ${styles.navWayfinding}` : ""}`}
                >
                  <span className={styles.icon} aria-hidden>
                    {n.icon}
                  </span>
                  {n.label}
                </Link>
              </Fragment>
            );
          })}
        </nav>

        <button type="button" className={styles.logout} onClick={() => void logout()}>
          Log out
        </button>
      </aside>
      <div className={styles.main} data-crm-main>
        {children}
      </div>
      <CrmOnboardingTour />
    </div>
  );
}
