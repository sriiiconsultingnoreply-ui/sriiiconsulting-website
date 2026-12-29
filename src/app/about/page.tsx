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
          <HeroStats variant="about" stats={[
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
      <section className="about-purpose-section">
        <div className="about-purpose-intro">
          <span>OUR ORIGIN</span>
          <h2>Where Purpose Meets Smart Hustle</h2>
        </div>
        <div className="about-purpose-grid">
          <article>
            <strong>01</strong>
            <p>You&apos;ve got vision. Maybe it&apos;s a side hustle, a small business, or an idea that won&apos;t leave you alone. You want to build something real? That&apos;s where we come in.</p>
            <p>SriiConsulting exists to help entrepreneurs like you turn passion into purpose-driven ventures. With the right strategy, tools, and support, we help you work smarter, not harder, and build a business that fits your life.</p>
          </article>
          <article className="about-coach-story">
            <span>A COACH WHO&apos;S WALKED THE WALK</span>
            <h3>Built from real hustle, education, and service.</h3>
            <p>Coach Reed (Samuel Reed, III) started hustling early, from selling newspapers in Philly to launching a tech training company in Botswana after earning his MBA and serving in the U.S. Peace Corps. Back home, he merged his experience as an entrepreneur and educator to launch SriiiConsulting, a mission-driven practice helping others build smarter, with clarity and purpose.</p>
          </article>
          <article className="about-purpose-why">
            <strong>WHY WE EXIST</strong>
            <p>Because you don&apos;t need more hustle. You need focus, feedback, and a framework. You need someone in your corner. That&apos;s what we&apos;re here for.</p>
            <p>This isn&apos;t just coaching, it&apos;s a movement to grow what matters and create space for generational wealth, joy, and freedom.</p>
          </article>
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
