import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Philly Hosts Got Hustle",
  description: "FIFA World Cup 2026 host preparation and Airbnb hosting support from SriiiConsulting.",
};

const airbnbUrl = "https://www.airbnb.com/rp/sreed251?p=stay";

export default function AirbnbReferralPage() {
  return (
    <main className="airbnb-page">
      <section className="airbnb-hero">
        <div className="airbnb-hero-inner">
          <span className="airbnb-badge">⚽ WORLD CUP 2026 · PHILLY HOST PREP</span>
          <h1>PHILLY HOSTS<br />GOT HUSTLE</h1>
          <p>The FIFA World Cup is coming to Philly. We&apos;re helping hosts get ready.</p>
          <small>Community-led host education campaign by SriiiConsulting (not an Airbnb-sponsored event). We do not work for Airbnb.</small>
          <a className="button button-white" href={airbnbUrl} target="_blank" rel="noopener noreferrer">START HOSTING <ArrowRight size={16} /></a>
          <p className="airbnb-disclosure">We may earn a referral reward when you sign up through this link (no extra cost to you).</p>
        </div>
      </section>

      <section className="airbnb-section">
        <div className="container">
          <span className="eyebrow">THE GAME PLAN</span>
          <h2>Choose your starting point.</h2>
          <p>We&apos;ll help you get guest-ready for 2026.</p>
          <div className="airbnb-game-grid">
            <article><span>01</span><h3>FIFA World Cup 2026 Host Starter Guide</h3><p>This guide covers setup, pricing, guest expectations, and common mistakes so you can host with clarity and confidence.</p><a href="/assets/docs/FIFA-World-Cup-2026-Host-Starter-Guide.pdf" download>Download the guide <ArrowRight size={14} /></a></article>
            <article><span>02</span><h3>Optional: Host Strategy Session</h3><p>Fine-tune pricing, guest experience, and operations so hosting supports your bigger goals.</p><a href="/booking">Request a Session <ArrowRight size={14} /></a></article>
          </div>
        </div>
      </section>

      <section className="airbnb-section airbnb-muted">
        <div className="container airbnb-start-grid">
          <div>
            <span className="eyebrow">START HOSTING LINK</span>
            <h2>Use this link to start hosting.</h2>
            <p>We&apos;ll send you our World Cup Host Prep Toolkit to help you get ready.</p>
            <a className="button" href={airbnbUrl} target="_blank" rel="noopener noreferrer">CREATE YOUR LISTING <ArrowRight size={16} /></a>
          </div>
          <div className="airbnb-how">
            <h3>How it works</h3>
            {[["1", "Start your Airbnb host setup with the link above"], ["2", "Airbnb tracks the sign-up through the link"], ["3", "Airbnb issues eligible referral rewards based on its terms"], ["4", "We send the Host Prep Toolkit and next steps"]].map(([number, text]) => <p key={number}><strong>{number}</strong>{text}</p>)}
          </div>
        </div>
      </section>

      <section className="airbnb-section">
        <div className="container">
          <span className="eyebrow">AT A GLANCE</span>
          <h2>Three quick steps to get started</h2>
          <div className="airbnb-steps">
            <article><strong>1</strong><h3>Start Hosting</h3><p>Use the link above to start your Airbnb host setup.</p></article>
            <article><strong>2</strong><h3>Airbnb Tracks Your Sign-Up</h3><p>Airbnb tracks your sign-up and handles referral rewards directly.</p></article>
            <article><strong>3</strong><h3>Get the Host Prep Toolkit</h3><p>Receive our Host Prep Toolkit and high-level hosting support.</p></article>
          </div>
          <p className="airbnb-terms">Listing must be created by March 31, 2026 using the referral link. Qualifying bookings must occur within 180 days. Payout timing is set by Airbnb and eligibility or timing may vary.</p>
        </div>
      </section>

      <section className="airbnb-section airbnb-muted">
        <div className="container">
          <span className="eyebrow">4-WEEK HOST PREP PLAN</span>
          <h2>A simple plan to get guest-ready.</h2>
          <div className="airbnb-week-grid">
            {[["WEEK 1", "SETUP", "Lock in listing basics and starter pricing."], ["WEEK 2", "LAUNCH", "Go live and collect early feedback."], ["WEEK 3", "TUNE-UP", "Adjust pricing, photos, and listing wording."], ["WEEK 4", "GET GAME-DAY READY", "Finalize availability and guest experience."]].map(([week, title, text]) => <article key={week}><small>{week}</small><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="airbnb-section">
        <div className="container">
          <span className="eyebrow">HOST SPOTLIGHT</span>
          <h2>Real Philly hosts. Real lessons. Real hospitality.</h2>
          <div className="airbnb-host-grid">
            <article><Image src="/assets/images/romeo_listing.avif" alt="Romeo S., Superhost and engineer" width={800} height={290} /><h3>Romeo S.</h3><small>Superhost + Engineer · University City</small><p>&ldquo;An incredible host-very responsive and accommodating.&rdquo;</p></article>
            <article><Image src="/assets/images/glenda_listing.avif" alt="Ronda W., Superhost and entrepreneur" width={800} height={290} /><h3>Ronda W.</h3><small>Superhost + Entrepreneur · Balwynne Park</small><p>&ldquo;Providing a cozy home away from home.&rdquo;</p></article>
          </div>
        </div>
      </section>
    </main>
  );
}
