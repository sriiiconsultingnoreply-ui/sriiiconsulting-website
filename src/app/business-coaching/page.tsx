import type { Metadata } from "next";
import { ArrowRight, BarChart3, Compass, Heart, Layers3, UsersRound } from "lucide-react";
import { CtaBanner, Eyebrow, FeatureCard, HeroStats, Photo, SectionHeading } from "@/components/ui";
import { CtaLink } from "@/components/cta-link";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Business Coaching",
  description: "One-to-one business coaching to clarify strategy, strengthen systems, and grow sustainably.",
  path: "/business-coaching",
  image: "/assets/images/reed.JPG",
});

export default function BusinessCoachingPage() {
  return (
    <>
      <section className="hero page-hero">
        <div className="hero-copy">
          <Eyebrow>STRATEGIC BUSINESS COACHING</Eyebrow>
          <h1>Build a business that can <span>grow with you.</span></h1>
          <p>One-to-one coaching for purpose-driven founders who want a clearer strategy, stronger systems, and room to lead without losing themselves.</p>
          <div className="button-row"><CtaLink className="button" ctaId="book_free_discovery_call" sourcePage="business_coaching_hero"><span data-concierge-target="coaching">Request a Discovery Call <ArrowRight size={17} /></span></CtaLink><a className="button button-outline" href="#approach">Explore the approach</a></div>
          <HeroStats variant="coaching" stats={[
            { value: "1:1", label: "personal coaching" },
            { value: "20+", label: "years of experience" },
            { value: "Remote", label: "coaching wherever you are" },
          ]} />
        </div>
        <Photo className="hero-photo" src="/assets/images/reed.JPG" alt="SriiiConsulting business coaching session" priority />
      </section>
      <section className="section section-muted">
        <div className="container"><SectionHeading eyebrow="A COACHING PARTNERSHIP" title="A business plan that feels like yours." centered>Clear-eyed advice and caring accountability for the decisions that shape your next chapter.</SectionHeading>
          <div className="card-grid three">
            <FeatureCard icon={Compass} title="Find your focus">Make room to step back, see the whole picture, and decide what matters most now.</FeatureCard>
            <FeatureCard icon={Layers3} title="Create strong foundations">Align your offer, finances, and operations so progress feels manageable.</FeatureCard>
            <FeatureCard icon={Heart} title="Lead on your terms">Grow with your values intact and make space for the life you want to live.</FeatureCard>
          </div>
        </div>
      </section>
      <section className="section container" id="approach">
        <div className="story-strip">
          <Photo src="/assets/images/woman.png" alt="SriiiConsulting community members planning business strategy" />
          <div><Eyebrow>HOW WE WORK</Eyebrow><h2>Thoughtful strategy. Practical next steps.</h2><p>We start with your real context: what is working, what feels heavy, and where you want to go. Together we&apos;ll shape a clear plan and turn it into steady, sustainable action.</p><ul className="check-list"><li><BarChart3 size={16} />Business and financial foundations</li><li><UsersRound size={16} />People-first systems and operations</li><li><Compass size={16} />A growth plan that fits your values</li></ul></div>
        </div>
      </section>
      <section className="container section-bottom"><CtaBanner title="Ready for a more intentional way to grow?" text="Tell us what you are building. We will help you find a practical place to begin." /></section>
    </>
  );
}
