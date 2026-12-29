import type { Metadata } from "next";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Eyebrow, HeroStats, Photo } from "@/components/ui";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Book a Coaching Consultation",
  description: "Request a SriiiConsulting coaching consultation and tell us what support you need.",
  path: "/booking",
  image: "/assets/images/reed.JPG",
});

export default function BookingPage() {
  return (
    <>
      <section className="hero page-hero booking-hero">
        <div className="hero-copy">
          <Eyebrow>LET&apos;S CONNECT</Eyebrow>
          <h1>Find the next move for <span>your business.</span></h1>
          <p>Tell us what support you are looking for. Qualified requests will receive next steps and a personalized scheduling link.</p>
          <HeroStats variant="booking" stats={[
            { value: "30–90", label: "minute options" },
            { value: "1:1", label: "personal conversation" },
            { value: "Remote", label: "wherever you are" },
          ]} />
        </div>
        <Photo className="hero-photo" src="/assets/images/reed.JPG" alt="SriiiConsulting coaching conversation" priority />
      </section>
      <section className="section section-muted">
        <div className="container booking-layout">
          <aside className="booking-summary">
            <Eyebrow>WHAT TO EXPECT</Eyebrow>
            <h2>A focused conversation, not a sales pitch.</h2>
            <ul className="check-list">
              <li><CheckCircle2 size={16} /> Share the stage your business is in</li>
              <li><CheckCircle2 size={16} /> Identify the support that would help most</li>
              <li><CheckCircle2 size={16} /> Receive personalized follow-up and next steps</li>
            </ul>
            <div className="booking-note">
              <CalendarDays size={18} />
              <p><strong>Request-based scheduling</strong><br />This form sends a booking request. It does not confirm a calendar appointment until SriiiConsulting schedules it.</p>
            </div>
            <div className="booking-path" aria-label="Booking conversation path">
              <div><span>01</span><strong>Share your context</strong></div>
              <div><span>02</span><strong>Clarify the next move</strong></div>
              <div><span>03</span><strong>Receive follow-up</strong></div>
            </div>
          </aside>
          <span data-concierge-target="booking"><BookingForm /></span>
        </div>
      </section>
    </>
  );
}
