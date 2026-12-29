import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, Clock3, ShieldCheck, Sparkles } from "lucide-react";
import { ReadinessAssessment } from "@/components/readiness-assessment";
import { Eyebrow, FeatureCard, HeroStats, Photo, SectionHeading } from "@/components/ui";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Smarter Hustle Readiness Check",
  description: "Reflect on your business readiness and get a practical next step with this 11-question self-assessment.",
  path: "/assessment",
  image: "/assets/images/sam.jpg",
});

export default function AssessmentPage() {
  return (
    <>
      <section className="hero page-hero assessment-hero">
        <div className="hero-copy">
          <Eyebrow>SELF-DISCOVERY TOOL</Eyebrow>
          <h1>Work <span>Smarter.</span> Measure Your Hustle Readiness.</h1>
          <p>Scaling a business requires more than long hours. It takes a strategic mindset and sustainable systems. This assessment helps you reflect on your readiness in about 2 minutes.</p>
          <p><strong>This check is for self-reflection, not a validated diagnostic or professional determination.</strong></p>
          <div className="button-row"><a className="button" href="#readiness-check" data-concierge-target="assessment">Take the Smarter Hustle Readiness Check <ArrowRight size={17} /></a><a className="button button-outline" href="#sample-report">View Sample Report</a></div>
          <HeroStats variant="assessment" stats={[
            { value: "11", label: "questions" },
            { value: "~2 min", label: "to complete" },
            { value: "Private", label: "and consent-led" },
          ]} />
        </div>
        <div className="hero-visual">
          <Photo className="hero-photo assessment-photo" src="/assets/images/sam.jpg" alt="A SriiiConsulting business coaching portrait" priority />
          <div className="floating-note"><span className="icon-bubble"><BarChart3 size={20} /></span><div><strong>YOUR NEXT STEP</strong><span>A thoughtful snapshot, tailored to where you are now.</span></div></div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container"><SectionHeading eyebrow="WHY TAKE THE CHECK?" title="Unlock Your Business Potential" centered>Stop guessing where your time should go. Reflect on the foundations that support sustainable growth.</SectionHeading>
          <div className="card-grid four">
            <FeatureCard icon={BarChart3} title="Operational Efficiency">Build useful routines and reduce the admin that holds you back.</FeatureCard>
            <FeatureCard icon={Sparkles} title="Strategic Growth">Get focused about the customer, offer, and opportunity in front of you.</FeatureCard>
            <FeatureCard icon={ShieldCheck} title="Founder Resilience">Make room for boundaries and support that protect your capacity.</FeatureCard>
            <FeatureCard icon={Clock3} title="Time Mastery">Use your time intentionally across work, life, and the business.</FeatureCard>
          </div>
        </div>
      </section>
      <section className="section container assessment-section" id="readiness-check">
        <div className="assessment-layout"><div><Eyebrow>YOUR READINESS CHECK</Eyebrow><h2>A small moment of clarity can change what comes next.</h2><p>Choose the answers that feel most true today. This self-reflection check is not a validated diagnostic; its results help identify practical areas to explore and, with your consent, may be saved for follow-up.</p><div className="assessment-trust"><ShieldCheck size={18} /><span>Your information is protected and only used for relevant next steps.</span></div></div><ReadinessAssessment /></div>
      </section>
      <section className="section section-muted" id="sample-report">
        <div className="container sample-report"><div><Eyebrow>YOUR PERSONAL SNAPSHOT</Eyebrow><h2>A useful next step, not another score to chase.</h2><p>Your results connect your answers to a few practical focus areas, so you can put your energy where it will help most.</p><Link className="text-link" href="/contact">Talk through your results <ArrowRight size={16} /></Link></div><div className="report-card"><div className="report-header"><span>READINESS SNAPSHOT</span><span className="report-chip">SAMPLE</span></div><div className="report-score"><strong>68</strong><span>/ 110<br />Growing foundations</span></div><div className="report-bars">{[["Business clarity", 73], ["Financial confidence", 55], ["Sustainable systems", 68], ["Founder support", 76]].map(([label, amount]) => <div className="report-bar" key={label}><div><span>{label}</span><strong>{amount}%</strong></div><span className="report-track"><i style={{ width: `${amount}%` }} /></span></div>)}</div></div></div>
      </section>
    </>
  );
}
