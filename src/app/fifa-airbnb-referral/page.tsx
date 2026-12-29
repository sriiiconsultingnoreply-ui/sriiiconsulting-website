import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Compass, Settings2, Sparkles } from "lucide-react";
import { CtaLink } from "@/components/cta-link";
import { CtaBanner, Eyebrow, HeroStats } from "@/components/ui";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Philly Hosting Business Support",
  description: "Practical coaching for Philadelphia-area short-term rental hosts building reliable guest experiences and sustainable operations.",
  path: "/fifa-airbnb-referral",
  image: "/assets/images/romeo_listing.avif",
});

const hostingPillars = [
  {
    number: "01",
    title: "Clarify your offer",
    description: "Define the guests you want to serve and the experience you can reliably provide.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Strengthen operations",
    description: "Create repeatable routines for preparation, communication, and guest turnover.",
    icon: Settings2,
  },
  {
    number: "03",
    title: "Improve with care",
    description: "Use guest feedback and simple measures to make steady, sustainable improvements.",
    icon: Sparkles,
  },
];

export default function PhillyHostingSupportPage() {
  return (
    <section className="airbnb-page">
      <section className="airbnb-hero">
        <div className="airbnb-hero-inner">
          <div className="airbnb-hero-copy">
            <span className="airbnb-badge"><Sparkles size={14} /> PHILLY HOSTING · BUSINESS SUPPORT</span>
            <h1>Make hosting <span>feel more manageable.</span></h1>
            <p>Build thoughtful guest experiences on top of clear, repeatable systems—with practical coaching for Philadelphia-area hosts.</p>
            <div className="airbnb-hero-actions">
              <CtaLink className="button" ctaId="book_coaching_session" sourcePage="philly_hosting_hero">
                Talk through your goals <ArrowRight size={16} />
              </CtaLink>
              <Link className="airbnb-explore-link" href="#hosting-support">
                Explore the support <ArrowDown size={15} />
              </Link>
            </div>
            <HeroStats variant="coaching" stats={[
              { value: "Evergreen", label: "host education" },
              { value: "Independent", label: "coaching support" },
              { value: "Local", label: "Philadelphia focus" },
            ]} />
            <p className="airbnb-hero-note"><Check size={15} /> Independent coaching, grounded in your real hosting setup.</p>
            <small>Independent business coaching. SriiiConsulting is not affiliated with or endorsed by Airbnb.</small>
          </div>
          <div className="airbnb-hero-visual">
            <div className="airbnb-photo-frame">
              <Image
                src="/assets/images/romeo_listing.avif"
                alt="Bright living room in a short-term rental property"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 46vw"
              />
              <div className="airbnb-photo-shade" />
            </div>
            <div className="airbnb-photo-caption">
              <span><Sparkles size={17} /></span>
              <div>
                <strong>Welcoming stays start with good systems.</strong>
                <small>Thoughtful hosting, built to last.</small>
              </div>
            </div>
            <div className="airbnb-location-tag">PHILADELPHIA HOST SUPPORT</div>
          </div>
        </div>
      </section>

      <section className="airbnb-section" id="hosting-support">
        <div className="container">
          <div className="airbnb-section-heading">
            <div>
              <Eyebrow>HOST WITH A PLAN</Eyebrow>
              <h2>Make the work more manageable.</h2>
            </div>
            <p>Get support with the foundations behind a consistent, welcoming guest experience.</p>
          </div>
          <div className="airbnb-game-grid">
            {hostingPillars.map(({ number, title, description, icon: Icon }) => (
              <article className="airbnb-pillar-card" key={number}>
                <div className="airbnb-pillar-top">
                  <span>{number}</span>
                  <span className="airbnb-pillar-icon"><Icon size={20} /></span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="airbnb-section airbnb-muted">
        <div className="container airbnb-start-grid">
          <div>
            <Eyebrow>YOUR NEXT STEP</Eyebrow>
            <h2>Talk through your hosting goals.</h2>
            <p>Share where you are in your hosting journey and what feels most challenging. We&apos;ll review your request and follow up with a practical next step.</p>
            <CtaLink className="button" ctaId="book_coaching_session" sourcePage="philly_hosting_support">
              Request a hosting session <ArrowRight size={16} />
            </CtaLink>
          </div>
          <div className="airbnb-how">
            <span className="airbnb-how-label">A PRACTICAL FIRST CONVERSATION</span>
            <h3>Good support starts with your goals.</h3>
            {[
              "Talk through your current hosting setup",
              "Identify what feels hardest to manage",
              "Leave with a clear, realistic next step",
            ].map((text) => <p key={text}><Check size={17} />{text}</p>)}
            <small>No promises of bookings or income—just practical, independent coaching.</small>
          </div>
        </div>
      </section>

      <section className="container section-bottom">
        <CtaBanner
          title="Ready to make hosting more sustainable?"
          text="Request a conversation about the systems and support that could help."
          buttonLabel="Request a Hosting Session"
          href="/booking"
        />
      </section>
    </section>
  );
}
