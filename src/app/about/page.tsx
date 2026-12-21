import Link from "next/link";
import { ArrowRight, Heart, Lightbulb, ShieldCheck } from "lucide-react";
import { CtaBanner, Eyebrow, FeatureCard, HeroStats, Photo, SectionHeading } from "@/components/ui";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "About SriiiConsulting",
  description: "Meet SriiiConsulting and learn about its practical, people-centered approach to business coaching.",
  path: "/about",
  image: "/assets/images/sam.jpg",
});

export default function AboutPage() {
  return (
    <>
      <section className="hero page-hero">
        <div className="hero-copy">
          <Eyebrow>ABOUT US</Eyebrow>
          <h1>Building Dreams, <span>Scaling Success</span></h1>
          <p>At SriiiConsulting, we are passionate about empowering entrepreneurs and small business owners to build sustainable, profitable ventures without the burnout. With years of experience in business coaching, training, and strategic consulting, we&apos;ve helped hundreds of business owners transform their ideas into thriving enterprises.</p>
          <div className="button-row"><Link className="button" href="/business-coaching">Explore Our Services <ArrowRight size={17} /></Link><Link className="button button-outline" href="/contact">Get In Touch</Link></div>
          <HeroStats stats={[
            { value: "20+", label: "years of experience" },
            { value: "250+", label: "initiative participants" },
            { value: "Global", label: "Philadelphia to Botswana" },
          ]} />
        </div>
        <Photo className="hero-photo" src="/assets/images/herophoto.png" alt="A SriiiConsulting community gathering" priority />
      </section>
      <section className="section section-muted">
        <div className="container story-strip founder-strip">
          <Photo src="/assets/images/sam.jpg" alt="Sam Reed, SriiiConsulting business coach" />
          <div><Eyebrow>OUR STORY</Eyebrow><h2>Success is not about working harder.</h2><p>We believe success isn&apos;t about working harder, it&apos;s about working smarter. Our mission is to provide you with the tools, knowledge, and support you need to scale your business while maintaining work-life balance.</p></div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading eyebrow="OUR MISSION" title="Start and grow a thriving business." centered>To help entrepreneurs and small business owners start and grow thriving businesses through expert coaching, practical training, and strategic guidance—enabling you to achieve financial freedom without sacrificing your well-being.</SectionHeading>
        <div className="card-grid three">
          <FeatureCard icon={ShieldCheck} title="Integrity">We believe in honest, transparent communication and ethical practices in everything we do.</FeatureCard>
          <FeatureCard icon={Lightbulb} title="Empowerment">We empower you with knowledge and tools to make informed decisions about your business.</FeatureCard>
          <FeatureCard icon={Heart} title="Excellence & Community">We deliver exceptional value and build a supportive community where entrepreneurs help each other grow.</FeatureCard>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container"><SectionHeading eyebrow="WHAT WE OFFER" title="Support for where you are, and where you&apos;re going." centered /><div className="card-grid three"><FeatureCard icon={Lightbulb} title="Personalized Coaching">One-on-one mentoring tailored to your unique business challenges.</FeatureCard><FeatureCard icon={ShieldCheck} title="Comprehensive Training">Structured courses covering business fundamentals, marketing, operations, and growth.</FeatureCard><FeatureCard icon={Heart} title="Knowledge Hub Resources">Articles, guides, toolkits, and templates to accelerate your business journey.</FeatureCard></div></div>
      </section>
      <section className="container section-bottom"><CtaBanner title="Ready to get started?" text="Whether you are just starting or looking to scale, we are here to help." buttonLabel="Get In Touch" href="/contact" /></section>
    </>
  );
}
