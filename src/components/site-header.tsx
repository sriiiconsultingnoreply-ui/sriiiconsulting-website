"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getCta, trackCtaLink } from "@/config/ctas";

const links = [
  { href: "/", label: "Home" },
  { href: "/business-coaching", label: "Business Coaching" },
  { href: "/accelerator", label: "Side Hustle Accelerator" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const bookingCta = getCta("book_coaching_session");

  useEffect(() => {
    function closeOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    }
    function closeWithEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMoreOpen(false);
    }
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeWithEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeWithEscape);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" href="/" aria-label="SriiiConsulting home" onClick={() => setMenuOpen(false)}>
          <Image src="/assets/images/logo.png" alt="" width={42} height={42} className="brand-logo" priority />
          <span className="brand-identity"><span className="brand-name">Sriii<span>Consulting™</span></span><span className="brand-slogan">Work Smarter, Not Harder</span></span>
        </Link>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="nav-dropdown" ref={dropdownRef}>
            <button type="button" className="nav-dropdown-toggle" aria-expanded={moreOpen} onClick={() => setMoreOpen(!moreOpen)}>
              More <ChevronDown size={14} />
            </button>
            {moreOpen && (
              <div className="nav-dropdown-menu">
                <Link href="/shorty-business-action-plan" onClick={() => { setMoreOpen(false); setMenuOpen(false); }}>Shorty Business Action Plan</Link>
                <Link href="/assessment" onClick={() => { setMoreOpen(false); setMenuOpen(false); }}>Smarter Hustle Readiness Check</Link>
                <Link href="/about" onClick={() => { setMoreOpen(false); setMenuOpen(false); }}>About</Link>
                <Link href="/fifa-airbnb-referral" onClick={() => { setMoreOpen(false); setMenuOpen(false); }}>Airbnb Referral</Link>
              </div>
            )}
          </div>
          <Link
            className="button button-small nav-cta"
            href={bookingCta.destination}
            onClick={() => {
              setMenuOpen(false);
              trackCtaLink(bookingCta, "global_header");
            }}
          >
            {bookingCta.label} <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
