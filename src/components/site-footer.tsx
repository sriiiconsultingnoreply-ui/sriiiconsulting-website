"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import { getCta, trackCtaLink } from "@/config/ctas";
import { FormEvent, useState } from "react";
import { trackGaEvent } from "@/lib/analytics";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { PrivacySettingsButton } from "@/components/privacy-settings-button";

export function SiteFooter() {
  const bookingCta = getCta("book_free_discovery_call");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [challengeVersion, setChallengeVersion] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setNewsletterStatus("Subscribing...");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, consent: values.consent === "on", sourcePage: window.location.pathname, cfTurnstileResponse: turnstileToken }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Unable to subscribe.");
      trackGaEvent("newsletter_subscription", { page_source: window.location.pathname });
      trackGaEvent("newsletter_signup", { page_source: window.location.pathname });
      setNewsletterStatus("You're subscribed.");
      form.reset();
    } catch (error) {
      setNewsletterStatus(error instanceof Error ? error.message : "Unable to subscribe.");
    } finally {
      setTurnstileToken("");
      setChallengeVersion((version) => version + 1);
      setIsSubmitting(false);
    }
  }
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" href="/">
            <Image src="/assets/images/logo.png" alt="" width={42} height={42} className="brand-logo" />
            <span className="brand-identity">
              <span className="brand-name">Sriii<span>Consulting™</span></span>
              <span className="brand-slogan">Work Smarter, Not Harder</span>
            </span>
          </Link>
          <p>Build a business that works for your life.</p>
          <div className="social-links">
            <a href="https://www.linkedin.com/in/sriiiconsulting/" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="https://www.instagram.com/srii2000/" aria-label="Instagram"><Instagram size={18} /></a>
          </div>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link href="/business-coaching">Business Coaching</Link>
          <Link href="/accelerator">Side Hustle Accelerator</Link>
          <Link href="/resources">Resource Library</Link>
          <Link href="/assessment">Hustle Readiness Check</Link>
        </div>
        <div className="footer-column">
          <h3>Get in touch</h3>
          <Link href="/about">Our story</Link>
          <Link href="/contact">Contact us</Link>
          <a href="mailto:coach.reed@sriiiconsulting.org">coach.reed@sriiiconsulting.org</a>
          <Link
            className="footer-link-cta"
            href={bookingCta.destination}
            onClick={() => trackCtaLink(bookingCta, "global_footer")}
          >
            {bookingCta.label} <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="footer-column footer-newsletter" id="newsletter">
          <h3>Newsletter</h3>
          <p>Occasional practical ideas for building sustainably.</p>
          <form onSubmit={subscribe}>
            <input name="firstName" type="text" placeholder="First name" maxLength={80} />
            <input name="email" type="email" placeholder="Email address" required maxLength={254} />
            <label><input name="consent" type="checkbox" required /> I agree to receive SriiiConsulting emails.</label>
            <input name="website" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <TurnstileWidget key={challengeVersion} action="newsletter" onToken={setTurnstileToken} />
            <button type="submit" disabled={!turnstileToken || isSubmitting}>Subscribe Now</button>
          </form>
          {newsletterStatus && <span className="newsletter-status" role="status">{newsletterStatus}</span>}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SriiiConsulting. All rights reserved.</span>
        <div className="footer-privacy-links">
          <Link href="/privacy">Privacy Notice</Link>
          <PrivacySettingsButton />
          <span>Thoughtful strategy. Sustainable growth.</span>
        </div>
      </div>
    </footer>
  );
}
