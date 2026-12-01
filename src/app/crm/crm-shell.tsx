"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  ContactRound,
  Download,
  LayoutDashboard,
  Settings,
  Sparkles,
  UserRoundCheck,
  Workflow,
} from "lucide-react";

const nav = [
  { href: "/crm", label: "Executive overview", icon: LayoutDashboard },
  { href: "/crm/contacts", label: "Contacts", icon: ContactRound },
  { href: "/crm/enquiries", label: "Enquiries", icon: UserRoundCheck },
  { href: "/crm/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/crm/journeys", label: "Journeys", icon: Workflow },
  { href: "/crm/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/crm/resources", label: "Resources", icon: Download },
  { href: "/crm/insights", label: "AI intelligence", icon: Sparkles },
  { href: "/crm/follow-ups", label: "Follow-ups", icon: UserRoundCheck },
  { href: "/crm/automation", label: "Automation", icon: Workflow },
  { href: "/crm/cleaning", label: "Data cleaning", icon: UserRoundCheck },
  { href: "/crm/settings", label: "Settings", icon: Settings },
];

export function CrmShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/crm/login") return <>{children}</>;

  return (
    <div className="crm-shell">
      <aside className="crm-sidebar">
        <Link className="crm-brand" href="/crm" aria-label="SriiiConsulting CRM">
          <span>S</span>
          <div><strong>SriiiConsulting</strong><small>INTELLIGENCE · CRM</small></div>
        </Link>
        <nav aria-label="CRM navigation">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = href === "/crm" ? pathname === "/crm" : pathname.startsWith(href);
            return <Link className={active ? "active" : ""} href={href} key={href}><Icon size={17} /><span>{label}</span></Link>;
          })}
        </nav>
        <Link className="crm-return" href="/">← Public website</Link>
      </aside>
      <div className="crm-main">{children}</div>
    </div>
  );
}
