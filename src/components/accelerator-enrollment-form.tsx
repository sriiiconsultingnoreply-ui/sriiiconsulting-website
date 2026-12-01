"use client";

import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { trackGaEvent } from "@/lib/analytics";
import { TurnstileWidget } from "@/components/turnstile-widget";

export function AcceleratorEnrollmentForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [challengeVersion, setChallengeVersion] = useState(0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completed: true,
          score: 12,
          name: values.name,
          email: values.email,
          stage: values.stage,
          applicationType: "accelerator",
          consent: values.consent === "on",
          website: values.website,
          cfTurnstileResponse: turnstileToken,
          message: JSON.stringify({ ...values, applicationType: "accelerator" }),
        }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Unable to submit your application.");
      trackGaEvent("accelerator_application", { page_source: "/enroll" });
      trackGaEvent("accelerator_signup", { page_source: "/enroll" });
      trackGaEvent("generate_lead", { page_source: "/enroll" });
      setState("success");
      form.reset();
    } catch (caught) {
      setState("error");
      setError(caught instanceof Error ? caught.message : "Unable to submit your application.");
    } finally {
      setTurnstileToken("");
      setChallengeVersion((version) => version + 1);
    }
  }

  if (state === "success") {
    return <div className="booking-success" role="status"><CheckCircle2 size={38} /><h2>Your application is received.</h2><p>SriiiConsulting will review your application and follow up with next steps.</p></div>;
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Full name<input name="name" required maxLength={120} /></label>
        <label>Email address<input name="email" type="email" required maxLength={254} /></label>
      </div>
      <div className="form-grid">
        <label>Business name<input name="businessName" maxLength={160} placeholder="Optional" /></label>
        <label>Business stage<select name="stage" required defaultValue=""><option value="" disabled>Select...</option><option value="idea">Idea stage</option><option value="just_starting">Just starting</option><option value="early_growth">In early growth</option><option value="looking_to_scale">Looking to scale</option></select></label>
      </div>
      <label>What would you like to accomplish in the accelerator?<textarea name="goals" rows={5} required maxLength={3000} /></label>
      <label className="consent-row"><input name="consent" type="checkbox" required /> I agree to be contacted about this application.</label>
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <TurnstileWidget key={challengeVersion} action="accelerator" onToken={setTurnstileToken} />
      {state === "error" && <p className="form-error" role="alert">{error}</p>}
      <button className="button form-submit" type="submit" disabled={state === "sending" || !turnstileToken}>{state === "sending" ? <><LoaderCircle className="spin" size={17} /> Submitting...</> : <>Submit Application <Send size={16} /></>}</button>
    </form>
  );
}
