"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Compass, RotateCcw, Sparkles, X } from "lucide-react";
import { trackGaEvent } from "@/lib/analytics";

type Category = "idea" | "side-hustle" | "established" | "direction";
type Phase = "welcome" | "category" | "direction" | "destination";

type ConciergeStep = {
  href: string;
  selector: string;
  title: string;
  message: string;
};

const journeys: Record<Category, ConciergeStep[]> = {
  idea: [
    { href: "/assessment", selector: "#readiness-check, [data-concierge-target='assessment']", title: "Start with clarity", message: "Start with the Smarter Hustle Readiness Check. It helps you understand where your business idea stands today." },
    { href: "/resources", selector: "[data-concierge-target='resources'], main", title: "Build with practical tools", message: "Explore the Resource Library for practical guides and templates you can use next." },
    { href: "/booking", selector: "[data-concierge-target='booking'], .booking-layout", title: "Talk it through", message: "When you are ready, a coaching conversation can help turn the next step into a clear plan." },
  ],
  "side-hustle": [
    { href: "/accelerator", selector: "[data-concierge-target='accelerator'], .button-row", title: "Move from hustle to structure", message: "The Sustainable Side Hustle Accelerator offers practical strategy and support for what you are building." },
    { href: "/business-coaching", selector: "[data-concierge-target='coaching'], .button-row", title: "Get focused coaching", message: "Business coaching can help you strengthen your offer, systems, and sustainable growth." },
  ],
  established: [
    { href: "/business-coaching", selector: "[data-concierge-target='coaching'], .button-row", title: "Strengthen your next stage", message: "Business coaching is a good place for strategic focus, stronger systems, and intentional growth." },
    { href: "/accelerator", selector: "[data-concierge-target='accelerator'], .button-row", title: "Consider the accelerator", message: "The accelerator can add structure and practical momentum to an existing business." },
  ],
  direction: [
    { href: "/assessment", selector: "#readiness-check, [data-concierge-target='assessment']", title: "Your useful starting point", message: "The Smarter Hustle Readiness Check is a low-pressure way to identify a practical next step." },
  ],
};

const categoryOptions: Array<{ value: Category; label: string }> = [
  { value: "idea", label: "I have a business idea and want to get started." },
  { value: "side-hustle", label: "I already have a side hustle." },
  { value: "established", label: "I have an established business and want to grow." },
  { value: "direction", label: "I'm exploring opportunities and need direction." },
];

const sessionKey = "srii_concierge_session";

function readSession() {
  try {
    return JSON.parse(sessionStorage.getItem(sessionKey) || "null") as
      | { dismissed?: boolean; category?: Category; step?: number }
      | null;
  } catch {
    return null;
  }
}

function saveSession(value: { dismissed?: boolean; category?: Category; step?: number }) {
  try {
    sessionStorage.setItem(sessionKey, JSON.stringify(value));
  } catch {
    // The tour remains usable if browser storage is unavailable.
  }
}

export function Concierge() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("welcome");
  const [category, setCategory] = useState<Category | null>(null);
  const [step, setStep] = useState(0);
  const [directionAnswer, setDirectionAnswer] = useState("");
  const [directionSuggestion, setDirectionSuggestion] = useState("");
  const [directionLoading, setDirectionLoading] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  const currentSteps = category ? journeys[category] : [];
  const currentStep = currentSteps[step];

  useEffect(() => {
    const session = readSession();
    if (!session?.dismissed && pathname === "/" && !session?.category) {
      const timer = window.setTimeout(() => {
        setOpen(true);
        setPhase("welcome");
        trackGaEvent("concierge_opened", { surface: "homepage" });
      }, 900);
      return () => window.clearTimeout(timer);
    }
    if (!session?.dismissed && session?.category && typeof session.step === "number") {
      queueMicrotask(() => {
        setCategory(session.category || null);
        setStep(session.step || 0);
        setPhase("destination");
        setOpen(true);
      });
    }
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("concierge-open", open);
    if (open) panelRef.current?.focus();
    return () => document.body.classList.remove("concierge-open");
  }, [open]);

  useEffect(() => {
    if (!open || phase !== "destination" || !currentStep) return;
    const timer = window.setTimeout(() => {
      const target = document.querySelector(currentStep.selector);
      if (!target) return;
      document.querySelectorAll(".concierge-highlight").forEach((element) => element.classList.remove("concierge-highlight"));
      target.classList.add("concierge-highlight");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      trackGaEvent("destination_highlighted", { destination: currentStep.href });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [open, phase, step, pathname, currentStep]);

  function closeTour(abandoned = true) {
    document.querySelectorAll(".concierge-highlight").forEach((element) => element.classList.remove("concierge-highlight"));
    setOpen(false);
    saveSession({ dismissed: true, category: category || undefined, step });
    if (abandoned) trackGaEvent("tour_abandoned", { step: String(step) });
  }

  function skipTour() {
    closeTour(false);
    trackGaEvent("tour_skipped", { step: String(step) });
  }

  function chooseCategory(nextCategory: Category) {
    setCategory(nextCategory);
    setStep(0);
    saveSession({ category: nextCategory, step: 0 });
    trackGaEvent("visitor_category_selected", { category: nextCategory });
    trackGaEvent("journey_started", { category: nextCategory });
    if (nextCategory === "direction") {
      setPhase("direction");
      return;
    }
    setPhase("destination");
    const firstStep = journeys[nextCategory][0];
    if (pathname !== firstStep.href) router.push(firstStep.href);
  }

  async function chooseDirection(answer: string) {
    setDirectionAnswer(answer);
    setDirectionLoading(true);
    trackGaEvent("welcome_interaction", { selection: answer });
    if (typeof window !== "undefined" && !navigator.onLine) {
      setDirectionLoading(false);
      setPhase("destination");
      return;
    }
    try {
      const response = await fetch("/api/concierge-followup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answer }),
      });
      const result = await response.json() as { data?: { suggestion?: string } };
      setDirectionSuggestion(result.data?.suggestion || "");
    } catch {
      // Predefined navigation remains authoritative; AI is optional.
    } finally {
      setDirectionLoading(false);
      setPhase("destination");
    }
  }

  function nextDestination() {
    if (!category || !currentSteps[step + 1]) {
      trackGaEvent("journey_completed", { category: category || "unknown" });
      closeTour(false);
      return;
    }
    const nextStep = step + 1;
    setStep(nextStep);
    saveSession({ category, step: nextStep });
    if (pathname !== currentSteps[nextStep].href) router.push(currentSteps[nextStep].href);
  }

  function previousDestination() {
    if (phase === "direction") {
      setPhase("category");
      return;
    }
    if (phase === "category") {
      setPhase("welcome");
      return;
    }
    if (step > 0) {
      const previousStep = step - 1;
      setStep(previousStep);
      saveSession({ category: category || undefined, step: previousStep });
      if (pathname !== currentSteps[previousStep].href) router.push(currentSteps[previousStep].href);
    } else {
      setPhase("category");
    }
  }

  function restartTour() {
    saveSession({});
    setCategory(null);
    setStep(0);
    setDirectionAnswer("");
    setDirectionSuggestion("");
    setPhase("welcome");
  }

  return (
    <>
      {!open && (
        <button className="concierge-launcher" type="button" aria-label="Open website concierge" onClick={() => {
          setOpen(true);
          setPhase(category ? "destination" : "welcome");
          trackGaEvent("concierge_opened", { surface: "launcher" });
        }}>
          <span className="concierge-mini-avatar" aria-hidden="true"><i /></span>
          <span>Guided tour</span>
        </button>
      )}
      {open && (
        <section ref={panelRef} className="concierge-panel" role="dialog" aria-modal="false" aria-label="SriiiConsulting website concierge" tabIndex={-1}>
          <div className="concierge-avatar" aria-label="SriiiConsulting business guide">
            <span className="concierge-head"><i /></span>
            <span className="concierge-body" />
            <span className="concierge-arm" />
          </div>
          <div className="concierge-card">
            <header>
              <div><Compass size={15} /><strong>Sriii Guide</strong></div>
              <div className="concierge-header-actions">
                <button type="button" aria-label="Restart tour" onClick={restartTour}><RotateCcw size={15} /></button>
                <button type="button" aria-label="Close concierge" onClick={() => closeTour(true)}><X size={16} /></button>
              </div>
            </header>
            <div className="concierge-progress" aria-label={category ? `Tour step ${step + 1} of ${currentSteps.length}` : "Tour introduction"}>
              <span style={{ width: category ? `${((step + 1) / currentSteps.length) * 100}%` : "25%" }} />
            </div>
            <div className="concierge-content" aria-live="polite">
              {phase === "welcome" && (
                <>
                  <span className="concierge-kicker"><Sparkles size={13} /> Welcome to SriiiConsulting</span>
                  <h2>Hey there! What brings you here today?</h2>
                  <p>I’ll help you find the most useful place to begin.</p>
                  <button className="concierge-primary" type="button" onClick={() => setPhase("category")}>Choose your next step <ArrowRight size={15} /></button>
                </>
              )}
              {phase === "category" && (
                <>
                  <h2>Where are you on your business journey?</h2>
                  <div className="concierge-options">
                    {categoryOptions.map((option) => (
                      <button key={option.value} type="button" onClick={() => chooseCategory(option.value)}>{option.label}<ArrowRight size={14} /></button>
                    ))}
                  </div>
                </>
              )}
              {phase === "direction" && (
                <>
                  <h2>What would help most right now?</h2>
                  <div className="concierge-options">
                    {[
                      "I want to validate my business idea.",
                      "I want to organise or improve my side hustle.",
                      "I want to grow an established business.",
                    ].map((answer) => (
                      <button key={answer} type="button" disabled={directionLoading} onClick={() => chooseDirection(answer)}>{answer}<ArrowRight size={14} /></button>
                    ))}
                  </div>
                </>
              )}
              {phase === "destination" && currentStep && (
                <>
                  <span className="concierge-kicker">Your guided next step</span>
                  <h2>{currentStep.title}</h2>
                  <p>{directionSuggestion || (directionAnswer ? `${directionAnswer} Great — ${currentStep.message}` : currentStep.message)}</p>
                  <div className="concierge-actions">
                    <button type="button" className="concierge-primary" onClick={() => {
                      trackGaEvent("recommended_cta_clicked", { destination: currentStep.href });
                      router.push(currentStep.href);
                    }}>Go to this page <ArrowRight size={15} /></button>
                    {step + 1 < currentSteps.length && <button type="button" className="concierge-secondary" onClick={nextDestination}>Next stop</button>}
                  </div>
                </>
              )}
            </div>
            <footer>
              <button type="button" onClick={previousDestination} disabled={phase === "welcome"}><ArrowLeft size={14} /> Back</button>
              <button type="button" onClick={skipTour}>Skip tour</button>
            </footer>
          </div>
        </section>
      )}
    </>
  );
}
