import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Compass, HeartHandshake, Lightbulb, UsersRound } from "lucide-react";
import { CtaBanner, Eyebrow, FeatureCard, Photo, SectionHeading } from "@/components/ui";
import { CtaLink } from "@/components/cta-link";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Business Coaching for Purpose-Driven Founders",
  description: "Find practical business coaching, readiness tools, and sustainable growth support for your next step.",
  path: "/",
  image: "/assets/images/herophoto.png",
});
const pathways = [
  { icon: Lightbulb, title: "Start or grow a business", text: "Explore an idea, start a side hustle, or improve an existing business.", cta: "Check my readiness", href: "/assessment" },
  { icon: Compass, title: "Move an existing idea forward", text: "Clarify your offer, reach customers, improve marketing, or plan your next stage.", cta: "Explore coaching", href: "/business-coaching" },
  { icon: UsersRound, title: "Explore programs and partnerships", text: "Connect with training, community programs, workshops, or collaborative initiatives.", cta: "View programs", href: "/accelerator" },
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
          <p>Whether you are starting a business, moving an existing idea forward, or exploring a partnership, find the clearest next step for where you are today.</p>
          <div className="button-row">
            <CtaLink className="button" ctaId="take_smarter_hustle_assessment" sourcePage="home_hero">Take the Readiness Check <ArrowRight size={17} /></CtaLink>
            <CtaLink className="button button-outline" ctaId="book_coaching_session" sourcePage="home_hero">Request a Coaching Session</CtaLink>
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
          <SectionHeading eyebrow="WHAT ARE YOU TRYING TO MAKE HAPPEN?" title="Choose the path that fits you." centered>
            Start where you are. SriiiConsulting will help you identify a practical next step.
          </SectionHeading>
          <div className="card-grid three visitor-pathways">
            {pathways.map((item) => (
              <FeatureCard key={item.title} icon={item.icon} title={item.title}>
                {item.text}
                {item.href === "/business-coaching" ? (
                  <CtaLink className="text-link pathway-link" ctaId="view_business_coaching" sourcePage="home_pathways">{item.cta} <ArrowUpRight size={16} /></CtaLink>
                ) : <Link className="text-link pathway-link" href={item.href}>{item.cta} <ArrowUpRight size={16} /></Link>}
              </FeatureCard>
            ))}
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
      <section className="container section-bottom"><CtaBanner title="Let's make your next move a meaningful one." text="Request a free conversation to talk through your goals and explore the right support for you." buttonLabel="Request a Free Conversation" href="/booking" /></section>
    </>
  );
}
