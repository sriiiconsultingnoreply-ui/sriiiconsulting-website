"use client";

import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { trackGaEvent } from "@/lib/analytics";
import { TurnstileWidget } from "@/components/turnstile-widget";

type FormState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [challengeVersion, setChallengeVersion] = useState(0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());
    values.cfTurnstileResponse = turnstileToken;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "We couldn't send your message. Please try again.");
      trackGaEvent("contact_submission", { page_source: "/contact" });
      trackGaEvent("contact_form_submit", { page_source: "/contact" });
      trackGaEvent("generate_lead", { page_source: "/contact" });
      setState("success");
      form.reset();
    } catch (caught) {
      setState("error");
      setError(caught instanceof Error ? caught.message : "Something went wrong. Please try again.");
    } finally {
      setTurnstileToken("");
      setChallengeVersion((version) => version + 1);
    }
  }

  if (state === "success") {
    return <div className="form-success" role="status"><CheckCircle2 size={36} /><h2>Thank you for reaching out.</h2><p>Your note is on its way. Our team will be in touch within one business day.</p><button className="text-link" type="button" onClick={() => setState("idle")}>Send another message</button></div>;
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-grid">
        <label>First name<input name="firstName" autoComplete="given-name" placeholder="Jane" required maxLength={80} /></label>
        <label>Last name<input name="lastName" autoComplete="family-name" placeholder="Smith" required maxLength={80} /></label>
      </div>
      <label>Email address<input name="email" type="email" autoComplete="email" placeholder="jane.smith@example.com" required maxLength={254} /></label>
      <fieldset><legend>Interest area</legend><div className="interest-grid">
        {["Business Coaching", "Hosting & Hospitality Coaching", "Side Hustle Accelerator", "Hustle Readiness Check", "Shorty Business Action Plan", "Institutional Partnership", "General Inquiry"].map((item) => <label className="interest-option" key={item}><input type="radio" name="interest" value={item} required /><span>{item}</span></label>)}
      </div></fieldset>
      <label>Message<textarea name="message" rows={5} placeholder="Tell us a bit about your business or goals..." required maxLength={3000} /></label>
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input type="hidden" name="cfTurnstileResponse" value={turnstileToken} />
      <TurnstileWidget key={challengeVersion} action="contact" onToken={setTurnstileToken} />
      {state === "error" && <p className="form-error" role="alert">{error}</p>}
      <button className="button form-submit" type="submit" disabled={state === "sending" || !turnstileToken}>{state === "sending" ? <><LoaderCircle className="spin" size={17} /> Sending...</> : <>Send Message <Send size={16} /></>}</button>
      <p className="form-privacy">Your details are only used to respond to your inquiry.</p>
    </form>
  );
}
