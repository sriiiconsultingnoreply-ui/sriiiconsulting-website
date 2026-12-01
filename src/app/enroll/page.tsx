import type { Metadata } from "next";
import { Check } from "lucide-react";
import { AcceleratorEnrollmentForm } from "@/components/accelerator-enrollment-form";
import { Eyebrow, Photo } from "@/components/ui";

export const metadata: Metadata = {
  title: "Enroll in the Side Hustle Accelerator",
  description: "Apply for the SriiiConsulting Sustainable Side Hustle Accelerator.",
};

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
          </aside>
          <AcceleratorEnrollmentForm />
        </div>
      </section>
    </>
  );
}
