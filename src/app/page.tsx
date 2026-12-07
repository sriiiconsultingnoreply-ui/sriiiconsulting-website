import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock3, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { CtaBanner, Eyebrow, FeatureCard, Photo, SectionHeading } from "@/components/ui";

const audience = [
  { icon: Clock3, title: "The Overwhelmed Founder", text: "You built something with heart. Now let's make the day-to-day feel lighter with the right workflows and support.", items: ["Workflow automation", "Delegation frameworks", "Burnout recovery"] },
  { icon: ShieldCheck, title: "The Purposeful Scaler", text: "Your business is growing, and you want to grow with intention - not at the expense of your values.", items: ["Culture design", "Hiring strategy", "Impact measurement"] },
  { icon: Sparkles, title: "The Transitioning Artist", text: "Your creativity deserves a sustainable business model that gives your ideas room to thrive.", items: ["Revenue planning", "Brand systems", "Sustainable operations"] },
];

const services = [
  { title: "Strategic Business Foundations", text: "Build a clear business architecture, from your revenue model to the way you reach the people who need you.", image: "/assets/images/reed.JPG", bullets: ["Revenue and profit planning", "Customer acquisition mapping", "Financial literacy for founders"] },
  { title: "Human-Centric Operations", text: "Build systems that support people, protect your energy, and make your work easier to repeat.", image: "/assets/images/woman.png", bullets: ["Process and workflow design", "Team culture and leadership", "Practical automation"] },
  { title: "Sustainable Growth Systems", text: "Turn today's momentum into durable growth with simple, measurable steps and a plan you can keep.", image: "/assets/images/events/hero.JPG", bullets: ["Strategic growth planning", "Impact measurement", "Accountability and review"] },
];

export default function HomePage() {
  return (
    <>
      <section className="hero hero-home home-editorial-hero">
        <div className="hero-copy">
          <Eyebrow>WORK SMARTER. BUILD STRONGER.</Eyebrow>
          <h1>Turn purpose into <span>momentum.</span></h1>
          <p>SriiiConsulting helps founders turn vision into practical systems, clear decisions and sustainable growth, without sacrificing the life they are building for.</p>
          <div className="button-row">
            <Link className="button" href="/booking">Book a Coaching Session <ArrowRight size={17} /></Link>
            <Link className="button button-outline" href="/assessment">Take the Readiness Check</Link>
          </div>
          <div className="home-proof-line"><i /><span>Rooted in community · Built for real life · Designed for execution</span></div>
        </div>
        <div className="hero-visual">
          <Photo className="hero-photo" src="/assets/images/herophoto.png" alt="SriiiConsulting community members gathered for a business session" priority />
          <div className="floating-note"><span className="icon-bubble"><HeartHandshake size={20} /></span><div><strong>Personalized Strategy</strong><span>Every session is tailored to your unique market challenges.</span></div></div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading eyebrow="WHO WE SERVE" title="Is This Right for You?" centered>
            We support founders at a pivotal crossroads in their entrepreneurial journey.
          </SectionHeading>
          <div className="card-grid three">
            {audience.map((item) => <FeatureCard key={item.title} icon={item.icon} title={item.title}>{item.text}<ul className="mini-list">{item.items.map((text) => <li key={text}><Check size={14} />{text}</li>)}</ul></FeatureCard>)}
          </div>
        </div>
      </section>

      <section className="container" aria-label="SriiiConsulting services">
        <div className="service-lineup">
          <article><span>01 · PERSONAL COACHING</span><h3>Business Coaching</h3><p>Refine your vision, face obstacles clearly and move with an accountable plan.</p></article>
          <article><span>02 · HOST EDUCATION</span><h3>Airbnb Coaching</h3><p>Turn hosting experience into a thoughtful, profitable guest business.</p></article>
          <article><span>03 · PRACTICAL TRAINING</span><h3>Side Hustle Accelerator</h3><p>Build the strategy, systems and confidence to launch or strengthen your venture.</p></article>
        </div>
      </section>

      <section className="section container" id="coaching">
        <SectionHeading eyebrow="COACHING PILLARS" title="Build the business and the life you want.">
          Practical strategy, human-centered operations, and a steady path to sustainable growth.
        </SectionHeading>
        <div className="service-list">
          {services.map((service, index) => (
            <article className={`service-row${index % 2 ? " reverse" : ""}`} key={service.title}>
              <div className="service-copy">
                <Eyebrow>COACHING PILLAR {["ONE", "TWO", "THREE"][index]}</Eyebrow>
                <h3>{service.title}</h3><p>{service.text}</p>
                <ul className="check-list">{service.bullets.map((bullet) => <li key={bullet}><Check size={16} />{bullet}</li>)}</ul>
                <Link className="text-link" href="/business-coaching">Explore business coaching <ArrowUpRight size={16} /></Link>
              </div>
              <Photo src={service.image} alt={service.title} />
            </article>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container story-strip">
          <Photo src="/assets/images/events/hero.JPG" alt="SriiiConsulting community members at an event" />
          <div>
            <Eyebrow>GROW WITH A COMMUNITY</Eyebrow>
            <h2>Ambition is powerful. You don&apos;t have to do it alone.</h2>
            <p>Get the honest conversations, practical tools, and thoughtful support that make the next step feel possible.</p>
            <Link className="button button-outline" href="/about">Get to know us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading eyebrow="START WHERE YOU ARE" title="A thoughtful path to meaningful growth." centered />
        <div className="steps-grid">
          {[["01", "Get clear", "Name what you want your business to make possible."], ["02", "Build your plan", "Turn the big vision into focused, doable priorities."], ["03", "Grow sustainably", "Put your systems into action with support along the way."]].map(([number, title, text]) => <article className="step-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
      <section className="container section-bottom"><CtaBanner title="Let's make your next move a meaningful one." text="Book a free conversation to talk through your goals and explore the right support for you." /></section>
    </>
  );
}
