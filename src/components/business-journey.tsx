"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Compass, Lightbulb, Rocket, TrendingUp, Waypoints } from "lucide-react";

const stages = [
  {
    id: "idea",
    label: "Idea",
    icon: Lightbulb,
    challenge: "You have an idea, but need clarity on the problem, customer, and practical first move.",
    action: "Test the idea",
    href: "/assessment",
    detail: "Use the Smarter Hustle Readiness Check to reflect on the foundations around your idea.",
  },
  {
    id: "validation",
    label: "Validation",
    icon: Compass,
    challenge: "Turn assumptions into focused questions and learn what a real customer needs.",
    action: "Explore resources",
    href: "/resources",
    detail: "Browse practical frameworks and tools that help clarify an offer and validate interest.",
  },
  {
    id: "launch",
    label: "Launch",
    icon: Rocket,
    challenge: "Build a usable offer, simple systems, and a repeatable way to reach customers.",
    action: "Explore the accelerator",
    href: "/accelerator",
    detail: "The Sustainable Side Hustle Accelerator offers structured, hands-on learning and accountability.",
  },
  {
    id: "growth",
    label: "Growth",
    icon: TrendingUp,
    challenge: "Strengthen operations and make your time, offer, pricing, and support work together.",
    action: "Explore coaching",
    href: "/business-coaching",
    detail: "One-to-one business coaching can help turn priorities into a clear sustainable plan.",
  },
  {
    id: "scale",
    label: "Scale",
    icon: Waypoints,
    challenge: "Create stronger systems, delegate intentionally, and protect the energy behind the business.",
    action: "Request a conversation",
    href: "/booking",
    detail: "Request a focused consultation to discuss the stage your business is in and the support that may fit.",
  },
] as const;

export function BusinessJourney() {
  const [activeId, setActiveId] = useState<(typeof stages)[number]["id"]>("idea");
  const active = stages.find((stage) => stage.id === activeId) || stages[0];
  const Icon = active.icon;

  return (
    <section className="business-journey" aria-labelledby="business-journey-title">
      <div className="business-journey-heading">
        <div>
          <span className="creative-kicker">EXPLORE YOUR NEXT STAGE</span>
          <h2 id="business-journey-title">From idea to intentional growth.</h2>
        </div>
        <p>Select the stage that feels closest to where you are now.</p>
      </div>
      <div className="journey-map" role="tablist" aria-label="Business journey stages">
        {stages.map((stage, index) => {
          const StageIcon = stage.icon;
          const selected = stage.id === activeId;
          return (
            <button
              className={`journey-stage${selected ? " active" : ""}`}
              type="button"
              role="tab"
              aria-selected={selected}
              key={stage.id}
              onClick={() => setActiveId(stage.id)}
            >
              <span className="journey-node"><StageIcon size={20} /></span>
              <span className="journey-index">0{index + 1}</span>
              <strong>{stage.label}</strong>
            </button>
          );
        })}
      </div>
      <div className="journey-insight" role="tabpanel">
        <div className="journey-insight-icon"><Icon size={26} /></div>
        <div>
          <span>STAGE FOCUS · {active.label.toUpperCase()}</span>
          <h3>{active.challenge}</h3>
          <p>{active.detail}</p>
        </div>
        <Link className="journey-action" href={active.href}>
          {active.action} <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
