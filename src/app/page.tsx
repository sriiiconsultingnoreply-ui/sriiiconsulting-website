import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, GraduationCap, Lightbulb, Network, UsersRound } from "lucide-react";
import { CtaBanner, Eyebrow, FeatureCard, HeroStats, Photo, SectionHeading } from "@/components/ui";
import { CtaLink } from "@/components/cta-link";
import { BusinessJourney } from "@/components/business-journey";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Business Coaching for Purpose-Driven Founders",
  description: "Find practical business coaching, readiness tools, and sustainable growth support for your next step.",
  path: "/",
  image: "/assets/images/herophoto.png",
});
const pathways = [
  { icon: Lightbulb, title: "Start", text: "Explore an idea, begin a side hustle, or find the most useful next step.", cta: "Check my readiness", href: "/assessment" },
  { icon: Compass, title: "Grow", text: "Clarify your offer, strengthen operations, and move an existing business forward.", cta: "Explore coaching", href: "/business-coaching" },
  { icon: UsersRound, title: "Partner", text: "Explore training, institutional programs, community initiatives, and collaboration.", cta: "Start a conversation", href: "/contact" },
];

const services = [
  { title: "Strategic Business Foundations", text: "Clarify your revenue model and the customers you serve." },
  { title: "Human-Centered Operations", text: "Build simple systems that protect your time and energy." },
  { title: "Sustainable Growth Systems", text: "Turn momentum into manageable, measurable priorities." },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero hero-home home-editorial-hero">
        <div className="hero-copy">
          <Eyebrow>SRIIICONSULTING™ | WORK SMARTER, NOT HARDER</Eyebrow>
          <h1>Build a business that <span>works for you</span>.</h1>
          <p>Practical coaching and tools for entrepreneurs building sustainable businesses.</p>
          <div className="button-row">
            <CtaLink className="button" ctaId="take_smarter_hustle_assessment" sourcePage="home_hero"><span data-concierge-target="assessment">Take the Readiness Check <ArrowRight size={17} /></span></CtaLink>
            <CtaLink className="button button-outline" ctaId="book_coaching_session" sourcePage="home_hero"><span data-concierge-target="booking">Request a Coaching Session</span></CtaLink>
          </div>
          <HeroStats variant="home" stats={[
            { value: "20+", label: "years of experience" },
            { value: "250+", label: "initiative participants" },
            { value: "1,000+", label: "new hosts reached" },
          ]} />
        </div>
        <div className="hero-visual">
          <div className="hero-orbit hero-orbit-one"><span>IDEA</span></div>
          <div className="hero-orbit hero-orbit-two"><span>NEXT STEP</span></div>
          <Photo className="hero-photo" src="/assets/images/herophoto.png" alt="SriiiConsulting community members gathered for a business session" priority />
        </div>
      </section>

      <BusinessJourney />

      <section className="section section-muted">
        <div className="container">
          <SectionHeading eyebrow="START / GROW / PARTNER" title="Choose the path that fits you." centered>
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

      <section className="section container" aria-label="SriiiConsulting signature planning tools">
        <SectionHeading eyebrow="DISCOVER AND PLAN" title="Turn reflection into next step." centered>
          Use SriiiConsulting&apos;s signature tools to clarify readiness and begin shaping a business plan.
        </SectionHeading>
        <div className="signature-tools">
          <article>
            <Eyebrow>HUSTLE READINESS CHECK</Eyebrow>
            <h3>Find out where you stand and what to do next.</h3>
            <p>A short self-reflection tool for identifying a focused next step.</p>
            <Link className="text-link" href="/assessment">Take the Readiness Check <ArrowUpRight size={16} /></Link>
          </article>
          <article>
            <Eyebrow>SHORTY BUSINESS ACTION PLAN</Eyebrow>
            <h3>Move from ideas and goals to a plan you can use.</h3>
            <p>A practical 12-step planning experience with guided assistance and a completed deliverable.</p>
            <Link className="text-link" href="/shorty-business-action-plan">Build your action plan <ArrowUpRight size={16} /></Link>
          </article>
        </div>
      </section>

      <section className="section section-muted credibility-section">
        <div className="container">
          <SectionHeading eyebrow="CREDIBILITY WITH CONTEXT" title="Entrepreneurship. Education. Community." centered>
            Experience in practice, built through people and partnerships.
          </SectionHeading>
          <div className="credibility-reveal-grid">
            <article className="credibility-reveal-card" tabIndex={0}>
              <div className="credibility-card-main">
                <span className="credibility-icon"><Lightbulb size={24} /></span>
                <span className="credibility-kicker">01 / BUILD</span>
                <h3>Entrepreneurship</h3>
                <p>From idea to sustainable venture.</p>
                <strong className="credibility-stat">20+ <span>years of experience</span></strong>
              </div>
              <div className="credibility-card-detail">
                <strong>Founder-tested perspective</strong>
                <p>Practical strategy shaped by years of entrepreneurship and hands-on coaching.</p>
              </div>
            </article>
            <article className="credibility-reveal-card" tabIndex={0}>
              <div className="credibility-card-main">
                <span className="credibility-icon"><GraduationCap size={24} /></span>
                <span className="credibility-kicker">02 / LEARN</span>
                <h3>Education</h3>
                <p>Tools that turn insight into action.</p>
                <strong className="credibility-stat">250+ <span>participants since COVID</span></strong>
              </div>
              <div className="credibility-card-detail">
                <strong>Teaching that travels</strong>
                <p>Consulting and program experience that meets learners where they are and supports next steps.</p>
              </div>
            </article>
            <article className="credibility-reveal-card" tabIndex={0}>
              <div className="credibility-card-main">
                <span className="credibility-icon"><Network size={24} /></span>
                <span className="credibility-kicker">03 / CONNECT</span>
                <h3>Community</h3>
                <p>Local roots and global reach.</p>
                <strong className="credibility-stat">1,000+ <span>new hosts · Philadelphia to Botswana</span></strong>
              </div>
              <div className="credibility-card-detail">
                <strong>Philadelphia to Botswana</strong>
                <p>Community initiatives and entrepreneurship work spanning local, national, and international settings.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section container" id="coaching">
        <SectionHeading eyebrow="COACHING PILLARS" title="Build the business and life you want." />
        <div className="coaching-pillars">
          {services.map((service, index) => (
            <article key={service.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{service.title}</h3><p>{service.text}</p></div>
            </article>
          ))}
          <Link className="text-link" href="/business-coaching">Explore business coaching <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <section className="container section-bottom"><CtaBanner title="Let's make your next move a meaningful one." text="Request a free conversation to talk through your goals and explore the right support for you." buttonLabel="Request a Free Conversation" href="/booking" /></section>
    </div>
  );
}
