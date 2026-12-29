"use client";

import { FormEvent, useState } from "react";
import { useRef } from "react";
import { ArrowRight, Bot, Check, Download, Mail, RotateCcw } from "lucide-react";
import { getCta, trackCtaLink } from "@/config/ctas";
import { formatCoachReply } from "@/lib/coach-reply";
import { trackGaEvent } from "@/lib/analytics";
import { TurnstileWidget } from "@/components/turnstile-widget";

type PlanField = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "email" | "radio";
  placeholder?: string;
  maxLength?: number;
  options?: string[];
};

const fields: PlanField[] = [
  { name: "businessName", label: "Your business or side hustle name", type: "text", placeholder: "e.g. Brenda's Bold Bites", maxLength: 160 },
  { name: "contactName", label: "Your name", type: "text", placeholder: "Full name", maxLength: 120 },
  { name: "mission", label: "What does your business stand for? Who do you serve?", type: "textarea", placeholder: "We bring families and communities together with...", maxLength: 2000 },
  { name: "idealClient", label: "Who is your ideal customer? Give them a name, then describe them.", type: "textarea", placeholder: "Meet Sophia...", maxLength: 2000 },
  { name: "lifestyle", label: "What kind of life do you want this business to support?", type: "textarea", placeholder: "Freedom to pick up my children, travel, and protect my time...", maxLength: 2000 },
  { name: "personalIncome", label: "How much income do you want to personally earn from this business?", type: "text", placeholder: "$3,000 per month", maxLength: 160 },
  { name: "annualRevenue", label: "How much total revenue would you like your business to generate this year?", type: "text", placeholder: "$40,000 this year", maxLength: 160 },
  { name: "incomeStreams", label: "How will your business make money? (Products, services, etc.)", type: "textarea", placeholder: "Catering packages, meal prep, and party bundles.", maxLength: 2000 },
  { name: "businessType", label: "Is this a side hustle or full-time business?", type: "radio", options: ["Side Hustle", "Full-Time Business"] },
  { name: "goals", label: "What are your top 3 goals for the next 30 to 90 days?", type: "textarea", placeholder: "Launch my website, book 3 clients, and create a monthly budget.", maxLength: 2000 },
  { name: "smarterGoal", label: "Write 1 SMARTER Goal based on one of your Top 3 Goals.", type: "textarea", placeholder: "Book 3 new clients in 30 days by posting two promotions each week.", maxLength: 2000 },
  { name: "email", label: "Where should we email your completed plan?", type: "email", placeholder: "you@example.com", maxLength: 254 },
];

type ChatMessage = {
  role: "coach" | "user";
  text: string;
  field?: string;
  suggestion?: string;
};

export function ShortyActionPlanChat() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [chat, setChat] = useState<ChatMessage[]>([
    { role: "coach", text: "Hi, I’m Coach Sam, your SriiiConsulting digital planning assistant. Let’s build your plan one practical step at a time." },
  ]);
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachError, setCoachError] = useState("");
  const [complete, setComplete] = useState(false);
  const [pendingAction, setPendingAction] = useState<"save" | "email" | null>(null);
  const [submissionError, setSubmissionError] = useState("");
  const [submissionStatus, setSubmissionStatus] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [challengeVersion, setChallengeVersion] = useState(0);
  const [planId, setPlanId] = useState("");
  const answerFormRef = useRef<HTMLFormElement>(null);

  const current = fields[step];

  async function askCoach() {
    if (!current || coachLoading) return;
    setCoachLoading(true);
    setCoachError("");
    const formData = answerFormRef.current ? new FormData(answerFormRef.current) : null;
    const context = String(formData?.get("answer") ?? values[current.name] ?? "").trim();
    try {
      const response = await fetch("/api/sbap-ai-help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field: current.name, context }),
      });
      const result = await response.json() as { data?: { suggestion?: string }; error?: string };
      if (!response.ok) throw new Error(result.error || "Coach Sam couldn’t prepare a suggestion. Please try again.");
      const suggestion = formatCoachReply(result.data?.suggestion || "");
      setChat((currentChat) => [...currentChat, {
        role: "coach",
        text: suggestion,
        field: current.name,
        suggestion: current.type === "radio" ? undefined : suggestion,
      }]);
    } catch (error) {
      setCoachError(error instanceof Error ? error.message : "Coach Sam couldn’t prepare a suggestion. Please try again.");
    } finally {
      setCoachLoading(false);
    }
  }

  function applySuggestion(message: ChatMessage) {
    if (!current || message.field !== current.name || !message.suggestion || current.type === "radio") return;
    const answer = answerFormRef.current?.elements.namedItem("answer");
    if (answer instanceof HTMLInputElement || answer instanceof HTMLTextAreaElement) {
      answer.value = message.suggestion;
      answer.focus();
      trackGaEvent("sbap_coach_suggestion_used", { field: current.name });
    }
  }

  function submitAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const answer = String(formData.get("answer") || "").trim();
    if (!answer) return;
    setValues((currentValues) => ({ ...currentValues, [current.name]: answer }));
    setChat((currentChat) => [...currentChat, { role: "user", text: answer }]);
    if (step === fields.length - 1) {
      setPlanId(crypto.randomUUID());
      setComplete(true);
      return;
    }
    setStep(step + 1);
  }

  async function submitPlan(action: "save" | "email") {
    if (!consent) {
      setSubmissionError("Please agree to plan storage and follow-up before submitting.");
      return;
    }
    if (!turnstileToken) {
      setSubmissionError("Complete the security check before submitting your plan.");
      return;
    }
    const currentPlanId = planId || crypto.randomUUID();
    setPlanId(currentPlanId);
    setPendingAction(action);
    setSubmissionError("");
    setSubmissionStatus("");
    try {
      const response = await fetch("/api/shorty-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          planId: currentPlanId,
          contactName: values.contactName,
          email: values.email,
          plan: {
            businessName: values.businessName,
            mission: values.mission,
            idealClient: values.idealClient,
            lifestyle: values.lifestyle,
            personalIncome: values.personalIncome,
            annualRevenue: values.annualRevenue,
            incomeStreams: values.incomeStreams,
            businessType: values.businessType,
            goals: values.goals,
            smarterGoal: values.smarterGoal,
          },
          consent,
          cfTurnstileResponse: turnstileToken,
        }),
      });
      const result = await response.json() as {
        error?: string;
        leadId?: string;
        pending?: boolean;
        alreadySent?: boolean;
      };
      if (result.leadId) setPlanId(result.leadId);
      if (!response.ok) throw new Error(result.error || "We couldn't complete that request. Please try again.");
      if (action === "save") {
        setSubmissionStatus("Your plan is saved with SriiiConsulting. You can email it to yourself or print a PDF.");
        trackGaEvent("sbap_plan_saved");
      } else if (result.pending) {
        setSubmissionStatus("Your plan is saved and its email is already being processed.");
      } else if (result.alreadySent) {
        setSubmissionStatus(`Your plan was already emailed to ${values.email}.`);
      } else {
        setSubmissionStatus(`Your plan was emailed to ${values.email}.`);
        trackGaEvent("sbap_plan_emailed");
      }
    } catch (error) {
      setSubmissionError(error instanceof Error ? error.message : "We couldn't complete that request. Please try again.");
    } finally {
      setPendingAction(null);
      setTurnstileToken("");
      setChallengeVersion((version) => version + 1);
    }
  }

  function restart() {
    setStep(0);
    setValues({});
    setComplete(false);
    setPlanId("");
    setConsent(false);
    setSubmissionError("");
    setSubmissionStatus("");
    setTurnstileToken("");
    setChallengeVersion((version) => version + 1);
    setChat([{ role: "coach", text: "Hi, I’m Coach Sam, your SriiiConsulting digital planning assistant. Let’s build your plan one practical step at a time." }]);
  }

  async function downloadPlanPdf() {
    try {
      const { jsPDF } = await import("jspdf");
      const pdf = new jsPDF({ unit: "pt", format: "letter" });
      const margin = 54;
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      let y = 58;

      pdf.setFillColor(23, 39, 71);
      pdf.rect(0, 0, pageWidth, 92, "F");
      pdf.setTextColor(255, 255, 255);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(20);
      pdf.text("SriiiConsulting", margin, 44);
      pdf.setFontSize(11);
      pdf.text("Shorty Business Action Plan", margin, 66);

      y = 124;
      pdf.setTextColor(38, 54, 80);

      fields.filter((field) => field.name !== "email" && field.name !== "contactName").forEach((field) => {
        const answer = values[field.name]?.trim() || "Not provided";
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(10);
        const labelLines = pdf.splitTextToSize(field.label, pageWidth - margin * 2) as string[];
        if (y + 46 + labelLines.length * 12 > pageHeight - 54) {
          pdf.addPage();
          y = 54;
        }
        pdf.text(labelLines, margin, y);
        y += labelLines.length * 12 + 6;
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        const answerLines = pdf.splitTextToSize(answer, pageWidth - margin * 2) as string[];
        pdf.text(answerLines, margin, y);
        y += answerLines.length * 13 + 18;
      });

      pdf.setProperties({
        title: "SriiiConsulting Shorty Business Action Plan",
        subject: "Completed planning responses",
      });
      const safeName = (values.businessName || "Shorty-Business-Action-Plan")
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 60);
      pdf.save(`${safeName || "Shorty-Business-Action-Plan"}.pdf`);
      trackGaEvent("sbap_plan_pdf_downloaded");
    } catch (error) {
      setSubmissionError(error instanceof Error ? `PDF download could not start: ${error.message}` : "PDF download could not start. Please try again.");
    }
  }

  if (complete) {
    const bookCta = getCta("book_coaching_session");
    const acceleratorCta = getCta("apply_accelerator");
    return (
      <section className="sbap-layout">
        <div className="sbap-result-card">
          <span className="sbap-kicker">Plan complete</span>
          <h2>Your Shorty Business Action Plan</h2>
          <div className="sbap-plan-grid">
            {fields.filter((field) => field.name !== "email" && field.name !== "contactName").map((field) => (
              <article key={field.name}><strong>{field.label}</strong><p>{values[field.name] || "Not provided"}</p></article>
            ))}
          </div>
          <div className="button-row">
            <button className="button" type="button" onClick={downloadPlanPdf}><Download size={16} /> Download PDF</button>
            <button className="button button-outline" type="button" onClick={() => submitPlan("save")} disabled={pendingAction !== null || !turnstileToken || !consent}>
              <Check size={16} /> {pendingAction === "save" ? "Saving…" : "Save plan"}
            </button>
            <button className="button button-outline" type="button" onClick={() => submitPlan("email")} disabled={pendingAction !== null || !turnstileToken || !consent}>
              <Mail size={16} /> {pendingAction === "email" ? "Emailing…" : "Email me my plan"}
            </button>
            <button className="button button-outline" type="button" onClick={restart}><RotateCcw size={16} /> Start again</button>
          </div>
          <label className="sbap-consent">
            <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
            <span>I agree to have my plan stored securely and to receive it by email. SriiiConsulting may follow up with me about this plan; this is not a newsletter signup.</span>
          </label>
          <TurnstileWidget key={challengeVersion} action="shorty_plan" onToken={setTurnstileToken} />
          {submissionError && <p className="form-error" role="alert">{submissionError}</p>}
          {submissionStatus && <p className="sbap-submission-status" role="status">{submissionStatus}</p>}
          <div className="sbap-next-step">
            <p>Want support turning this plan into action?</p>
            <div className="button-row">
              <a className="button" href={bookCta.destination} onClick={() => trackCtaLink(bookCta, "shorty_plan_complete")}>{bookCta.label}</a>
              <a className="button button-outline" href={acceleratorCta.destination} onClick={() => trackCtaLink(acceleratorCta, "shorty_plan_complete")}>{acceleratorCta.label}</a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="sbap-layout">
      <div className="sbap-progress"><span>Step {step + 1} of {fields.length}</span><div><i style={{ width: `${((step + 1) / fields.length) * 100}%` }} /></div></div>
      <div className="sbap-chat-grid">
        <div className="sbap-chat">
          <div className="sbap-chat-header"><span><Bot size={18} /> Coach Sam</span><small>AI-assisted digital planning assistant</small></div>
          <div className="sbap-chat-messages" aria-live="polite">
            {chat.map((message, index) => (
              <div className={`sbap-message ${message.role}`} key={`${message.role}-${index}`}>
                {message.text}
                {message.suggestion && message.field === current.name && current.type !== "radio" && (
                  <button className="sbap-use-suggestion" type="button" onClick={() => applySuggestion(message)}>Use this suggestion</button>
                )}
              </div>
            ))}
          </div>
        </div>
        <form className="sbap-answer" onSubmit={submitAnswer} ref={answerFormRef}>
          <span className="sbap-kicker">Current question</span>
          <h2>{current.label}</h2>
          {current.type === "textarea" ? (
            <textarea name="answer" key={current.name} defaultValue={values[current.name] || ""} placeholder={current.placeholder} maxLength={current.maxLength} required rows={5} />
          ) : current.type === "radio" ? (
            <div className="sbap-radio-list">
              {current.options?.map((option) => (
                <label key={option}><input type="radio" name="answer" value={option} required /> <span>{option}</span></label>
              ))}
            </div>
          ) : (
            <input name="answer" key={current.name} type={current.type || "text"} defaultValue={values[current.name] || ""} placeholder={current.placeholder} maxLength={current.maxLength} required />
          )}
          <div className="button-row">
            <button className="button" type="submit">Continue <ArrowRight size={16} /></button>
            {step > 0 && <button className="button button-outline" type="button" onClick={() => setStep(step - 1)}>Back</button>}
            <button className="button button-outline" type="button" onClick={askCoach} disabled={coachLoading}><Bot size={16} /> {coachLoading ? "Thinking…" : "Ask Coach Sam"}</button>
          </div>
          {coachError && <p className="form-error" role="alert">{coachError}</p>}
          {current.name === "smarterGoal" && (
            <details className="sbap-smarter"><summary>View the SMARTER framework</summary><p><strong>S</strong>pecific · <strong>M</strong>easurable · <strong>A</strong>ligned · <strong>R</strong>ealistic · <strong>T</strong>ime-Bound · <strong>E</strong>cosystem-Informed · <strong>R</strong>egenerative</p></details>
          )}
        </form>
      </div>
    </section>
  );
}
