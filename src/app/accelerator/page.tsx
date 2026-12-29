import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, Compass, Lightbulb, UsersRound } from "lucide-react";
import { CtaBanner, Eyebrow, FeatureCard, HeroStats, Photo, SectionHeading } from "@/components/ui";
import { CtaLink } from "@/components/cta-link";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Side Hustle Accelerator",
  description: "Explore a practical accelerator for side hustlers and founders building sustainable businesses.",
  path: "/accelerator",
  image: "/assets/images/edited.png",
});


export default function AcceleratorPage() {
  return (
    <>
      <section className="hero page-hero">
        <div className="hero-copy">
          <Eyebrow>SRIIICONSULTING SUSTAINABLE SIDE HUSTLE ACCELERATOR</Eyebrow>
          <h1>Turn Hustle into <span>Impact</span></h1>
          <p>A hands-on accelerator for side hustlers, creatives, and change-makers ready to move from idea to income with clarity, strategy, and community.</p>
          <div className="button-row"><a className="button" href="/enroll" data-concierge-target="accelerator">Register Now <ArrowRight size={17} /></a></div>
          <HeroStats variant="accelerator" stats={[
            { value: "12", label: "step planning experience" },
            { value: "Hands-on", label: "practical learning" },
            { value: "Community", label: "accountability and support" },
          ]} />
        </div>
        <div className="hero-visual">
          <Photo className="hero-photo" src="/assets/images/edited.png" alt="SriiiConsulting accelerator" priority />
        </div>
      </section>
      <section className="section section-muted">
        <div className="container"><SectionHeading eyebrow="WHY WE BUILT THIS ACCELERATOR" title="A practical path through the real challenges." centered />
          <div className="card-grid three">
            <FeatureCard icon={Lightbulb} title="The Challenge">Starting a business is difficult when you are also working, caregiving, or navigating systems that were not made for you. Brilliant ideas are often held back by burnout, confusion, or lack of access.</FeatureCard>
            <FeatureCard icon={Compass} title="Our Solution">The accelerator is more than a course—it is a thinking partner. We blend smart strategy, real accountability, and practical tools to help you build a business that works for your life.</FeatureCard>
            <FeatureCard icon={UsersRound} title="Built Around You">Whether you are just getting started or refining what already works, the program meets you where you are and grows with you.</FeatureCard>
          </div>
        </div>
      </section>
      <section className="section container" id="curriculum">
        <SectionHeading eyebrow="BY THE END OF THIS PROGRAM" title="You will know how to…" centered />
        <div className="accelerator-outcomes">
          {["Define your Why and draft a smart, mission-driven business plan.", "Handle legal basics: registration, licenses, and accounts.", "Identify your ideal customers and what makes them tick.", "Make your first sales and stand out through marketing strategy.", "Track progress using metrics that matter.", "Find your support squad and build accountability.", "Complete a clear, 2–3 page Shorty Business Action Plan you can grow with."].map((item) => <p key={item}><Check size={16} /> {item}</p>)}
        </div>
      </section>
      <section className="section section-muted">
        <div className="container"><SectionHeading eyebrow="INSIDE THE COURSE" title="Your learning journey." centered />
          <div className="accelerator-modules">
            <details open><summary><span>Introduction</span> Course Kick Off</summary><ul><li>Welcome to the Biz 101 Side Hustle Accelerator</li><li>Side Hustle Pre-Assessment</li><li>Biz 101 Side Hustle Course Guide (2023)</li></ul></details>
            <details><summary><span>Module 1</span> Side Hustle Why &amp; Mission Statements and Vision Board</summary><p>Build a mission and vision that connect your business to your purpose and lifestyle.</p></details>
            <details><summary><span>Module 2</span> Research, Package &amp; Monetize</summary><p>Understand customers, shape your offer, and identify practical revenue streams.</p></details>
            <details><summary><span>Module 3</span> Finance, Budgeting &amp; Tracking</summary><p>Learn essential money practices and track progress with useful metrics.</p></details>
            <details><summary><span>Module 4</span> Shorty Business Blueprint</summary><p>Complete a clear Shorty Business Action Plan you can continue using.</p><p><CtaLink ctaId="build_shorty_business_action_plan" sourcePage="accelerator" className="button button-outline">Build your plan <ArrowRight size={16} /></CtaLink></p></details>
          </div>
          <div className="accelerator-signup"><a className="button" href="/enroll">SIGN ME UP!</a></div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading eyebrow="HEAR FROM OUR THRIVING ENTREPRENEURS" title="Graduate experiences." centered />
        <div className="accelerator-testimonials">
          {[["/assets/images/sayonna.png","Sayonna Davis","Great Course. I am glad I did this program. I could follow along at my own pace."],["/assets/images/zina.png","Zina Lorick","The Accelerator Zoom meetings were very important and knowledgeable. They give information that can help with ideas for your project."],["/assets/images/delilah.jpg","Delilah Herbin","Excellent course. Reed provides all the information needed to start your own business and explains each step with examples."]].map(([image,name,quote]) => <article key={name}><Image src={image} alt={name} width={86} height={86} /><h3>{name}</h3><small>Side Hustle Accelerator Graduate</small><p>&ldquo;{quote}&rdquo;</p></article>)}
        </div>
      </section>
      <section className="container section-bottom"><CtaBanner title="Ready to start your journey?" text="Request a free consultation to discuss your goals and the support that could fit." buttonLabel="Request a Free Consultation" href="/booking" /></section>
    </>
  );
}
