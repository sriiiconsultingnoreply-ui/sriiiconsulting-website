import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { AnimatedMetric } from "@/components/animated-metric";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export function HeroStats({
  stats,
  variant = "default",
}: {
  stats: Array<{ value: string; label: string }>;
  variant?: "default" | "home" | "coaching" | "accelerator" | "assessment" | "booking" | "contact" | "resources" | "about" | "shorty";
}) {
  return (
    <div className={`hero-stats hero-stats--${variant}`} aria-label="Highlights">
      {stats.map((stat) => (
        <div key={`${stat.value}-${stat.label}`}>
          <AnimatedMetric value={stat.value} />
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  centered = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading${centered ? " text-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function Photo({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`photo-frame ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized priority={priority} />
    </div>
  );
}

export function FeatureCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="feature-card">
      <span className="icon-bubble"><Icon size={20} strokeWidth={1.8} /></span>
      <h3>{title}</h3>
      <div className="feature-card-copy">{children}</div>
    </article>
  );
}

export function CtaBanner({
  title,
  text,
  buttonLabel = "Request a Consultation",
  href = "/booking",
}: {
  title: string;
  text: string;
  buttonLabel?: string;
  href?: string;
}) {
  return (
    <section className="cta-banner">
      <div>
        <Eyebrow>YOUR NEXT CHAPTER STARTS HERE</Eyebrow>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <Link href={href} className="button button-white">{buttonLabel}<span aria-hidden="true">→</span></Link>
    </section>
  );
}
