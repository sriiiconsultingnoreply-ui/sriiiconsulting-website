import type { Metadata } from "next";
import { ShortyActionPlanChat } from "@/components/shorty-action-plan-chat";

export const metadata: Metadata = {
  title: "Shorty Business Action Plan",
  description: "Build a clear business plan with practical goals and Coach Sam guidance.",
};

export default function ShortyBusinessActionPlanPage() {
  return (
    <main>
      <section className="sbap-hero">
        <span className="sbap-kicker">Business Planning Tool</span>
        <h1>Build Your Shorty Business Action Plan</h1>
        <p>A no-fluff tool to map your business goals, income targets, and next actions so you can build with clarity, not chaos.</p>
      </section>
      <ShortyActionPlanChat />
    </main>
  );
}
