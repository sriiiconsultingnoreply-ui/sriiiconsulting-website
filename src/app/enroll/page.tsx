import { Check } from "lucide-react";
import { AcceleratorEnrollmentForm } from "@/components/accelerator-enrollment-form";
import { CtaLink } from "@/components/cta-link";
import { Eyebrow, HeroStats, Photo } from "@/components/ui";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Enroll in the Side Hustle Accelerator",
  description: "Apply for the SriiiConsulting Sustainable Side Hustle Accelerator.",
  path: "/enroll",
  image: "/assets/images/edited.png",
});

export default function EnrollPage() {
  return (
    <>
      <section className="hero page-hero">
        <div className="hero-copy">
          <Eyebrow>SIDe HUSTLE ACCELERATOR APPLICATION</Eyebrow>
          <h1>Turn your idea into <span>a practical plan.</span></h1>
          <p>Apply to learn the fundamentals, build your Shorty Business Action Plan, and move forward with clarity, accountability, and community.</p>
          <div className="accelerator-application-trust">
            <span><Check size={15} /> Practical business foundations</span>
            <span><Check size={15} /> Guidance and accountability</span>
          </div>
          <HeroStats stats={[
            { value: "12", label: "step action plan" },
            { value: "Hands-on", label: "practical learning" },
            { value: "Guided", label: "accountability" },
          ]} />
        </div>
        <Photo className="hero-photo" src="/assets/images/edited.png" alt="SriiiConsulting Side Hustle Accelerator" priority />
      </section>
      <section className="section section-muted">
        <div className="container enrollment-layout">
          <aside>
            <Eyebrow>WHAT YOU WILL BUILD</Eyebrow>
            <h2>A clear path from idea to action.</h2>
            <ul className="check-list">
              <li><Check size={16} /> Your mission and customer clarity</li>
              <li><Check size={16} /> Revenue and income targets</li>
              <li><Check size={16} /> A 30–90 day action plan</li>
              <li><Check size={16} /> A 2–3 page Shorty Business Action Plan</li>
            </ul>
            <p>Want to map your ideas before applying? <CtaLink ctaId="build_shorty_business_action_plan" sourcePage="enroll">Build your Shorty Action Plan</CtaLink>.</p>
          </aside>
          <AcceleratorEnrollmentForm />
        </div>
      </section>
    </>
  );
}
