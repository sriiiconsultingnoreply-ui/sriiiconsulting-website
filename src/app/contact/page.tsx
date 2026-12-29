import { ArrowRight, CalendarDays, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CtaLink } from "@/components/cta-link";
import { Eyebrow, HeroStats, Photo } from "@/components/ui";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Contact SriiiConsulting",
  description: "Contact SriiiConsulting about business coaching, the accelerator, partnerships, or general inquiries.",
  path: "/contact",
  image: "/assets/images/woman.png",
});

export default function ContactPage() {
  return (
    <>
      <section className="hero page-hero contact-hero">
        <div className="hero-copy">
          <Eyebrow>GET IN TOUCH</Eyebrow>
          <h1 className="sr-only">Contact SriiiConsulting</h1>
          <h2 className="contact-hero-title">
            <span className="contact-hero-line">Let&apos;s Build Something</span>
            <span className="contact-hero-line"><span className="contact-hero-accent">Impactful</span> Together.</span>
          </h2>
          <p>Whether you&apos;re looking to scale your side hustle or refine your corporate strategy, we&apos;re here to provide the clarity and coaching you need.</p>
          <div className="button-row"><a className="button" href="#contact-form">Send an Inquiry <ArrowRight size={17} /></a><CtaLink className="button button-outline" ctaId="book_free_discovery_call" sourcePage="contact_hero">Request a Discovery Call</CtaLink></div>
          <HeroStats variant="contact" stats={[
            { value: "1", label: "business-day response target" },
            { value: "Remote", label: "coaching and support" },
            { value: "Multi", label: "ways to connect" },
          ]} />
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
            <div className="contact-card"><span className="icon-bubble"><CalendarDays size={20} /></span><div><h3>Request a call</h3><p>Tell us what support you need and we&apos;ll follow up with the next step.</p><CtaLink className="text-link" ctaId="book_coaching_session" sourcePage="contact_details">Request a Session</CtaLink></div></div>
            <div className="contact-card"><span className="icon-bubble"><MapPin size={20} /></span><div><h3>Location</h3><p>Remote-first coaching, based in USA.</p><strong>United States / Philadelphia</strong></div></div>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="section container faq-section" id="faq">
        <div><Eyebrow>GOOD TO KNOW</Eyebrow><h2>A few quick answers.</h2></div>
        <div className="faq-list">
          <details><summary>What happens in a discovery call?</summary><p>We&apos;ll learn about your business, what you want to change, and whether our coaching is a good fit. There is no pressure to sign up.</p></details>
          <details><summary>Do you work with clients outside the Philadelphia area?</summary><p>Yes. Our coaching is remote-first, and we work with founders wherever they are based.</p></details>
          <details><summary>How soon will I hear back?</summary><p>We aim to reply to every inquiry within one business day. You can also email us directly at coach.reed@sriiiconsulting.org.</p></details>
        </div>
      </section>
    </>
  );
}
