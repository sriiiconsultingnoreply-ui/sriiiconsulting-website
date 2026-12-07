import type { Metadata } from "next";
import { ArrowRight, CalendarDays, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, Photo } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <section className="hero page-hero contact-hero">
        <div className="hero-copy">
          <Eyebrow>GET IN TOUCH</Eyebrow>
          <h2 className="contact-hero-title">
            <span className="contact-hero-line">Let&apos;s Build Something</span>
            <span className="contact-hero-line"><span className="contact-hero-accent">Impactful</span> Together.</span>
          </h2>
          <p>Whether you&apos;re looking to scale your side hustle or refine your corporate strategy, we&apos;re here to provide the clarity and coaching you need.</p>
          <div className="button-row"><a className="button" href="#contact-form">Book a Free Consult <ArrowRight size={17} /></a><a className="button button-outline" href="#faq">View FAQ</a></div>
        </div>
        <Photo className="hero-photo" src="/assets/images/woman.png" alt="SriiiConsulting community members in conversation" priority />
      </section>
      <section className="section section-muted" id="contact-form">
        <div className="container contact-layout">
          <div className="contact-details">
            <Eyebrow>HOW CAN WE HELP?</Eyebrow>
            <h2>Tell us what you are building.</h2>
            <p>Our team typically responds within one business day. Choose the method that works best for you.</p>
            <div className="contact-card"><span className="icon-bubble"><Mail size={20} /></span><div><h3>Email us</h3><p>For general inquiries and coaching details.</p><a href="mailto:coach.reed@sriiiconsulting.org">coach.reed@sriiiconsulting.org</a></div></div>
            <div className="contact-card"><span className="icon-bubble"><CalendarDays size={20} /></span><div><h3>Book a call</h3><p>Request a discovery or coaching session.</p><a href="/booking">Book a Session</a></div></div>
            <div className="contact-card"><span className="icon-bubble"><MapPin size={20} /></span><div><h3>Location</h3><p>Remote-first coaching, based in USA.</p><strong>United States / Philadelphia</strong></div></div>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="section container faq-section" id="faq">
        <div><Eyebrow>GOOD TO KNOW</Eyebrow><h2>A few quick answers.</h2></div>
        <div className="faq-list">
          <details><summary>What happens in a discovery call?</summary><p>We&apos;ll learn about your business, what you want to change, and whether our coaching is a good fit. There is no pressure to sign up.</p></details>
          <details><summary>Do you work with clients outside the UK?</summary><p>Yes. Our coaching is remote-first, and we work with founders wherever they are based.</p></details>
          <details><summary>How soon will I hear back?</summary><p>We aim to reply to every inquiry within one business day. You can also email us directly at coach.reed@sriiiconsulting.org.</p></details>
        </div>
      </section>
    </>
  );
}
