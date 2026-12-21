import { ShortyActionPlanChat } from "@/components/shorty-action-plan-chat";
import { HeroStats } from "@/components/ui";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Shorty Business Action Plan",
  description: "Build a clear business plan with practical goals and Coach Sam guidance.",
  path: "/shorty-business-action-plan",
  image: "/assets/images/sam.jpg",
});

export default function ShortyBusinessActionPlanPage() {
  return (
    <section>
      <section className="sbap-hero">
        <span className="sbap-kicker">Business Planning Tool</span>
        <h1>Build Your Shorty Business Action Plan</h1>
        <p>A no-fluff tool to map your business goals, income targets, and next actions so you can build with clarity, not chaos.</p>
        <HeroStats stats={[
          { value: "12", label: "guided planning steps" },
          { value: "Digital", label: "planning assistant" },
          { value: "Print", label: "save or share your plan" },
        ]} />
        <p className="sbap-digital-disclosure"><strong>Digital planning assistant:</strong> Coach Sam is an AI-assisted digital assistant. Suggestions support SriiiConsulting&apos;s planning methodology and may require your review; they are not a substitute for professional, legal, financial, or business advice.</p>
      </section>
      <ShortyActionPlanChat />
    </section>
  );
}
