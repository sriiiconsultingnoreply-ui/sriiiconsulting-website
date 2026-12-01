"use client";

import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { trackGaEvent } from "@/lib/analytics";
import { TurnstileWidget } from "@/components/turnstile-widget";

type FormState = "idle" | "sending" | "success" | "error";

const services = [
  { value: "clarity_call", label: "Clarity Call", duration: "30 mins", text: "Explore your goals and how SriiiConsulting can support you." },
  { value: "coaching_session", label: "Coaching Session", duration: "60 mins", text: "One-on-one support to clarify your next moves." },
  { value: "strategy_session", label: "Strategy Session", duration: "90 mins", text: "Co-create an action plan tailored to your business." },
  { value: "workshop_accelerator", label: "Workshop or Accelerator Info", duration: "Next cohort", text: "Learn about workshops or the Side Hustle Accelerator." },
];

export function BookingForm() {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [challengeVersion, setChallengeVersion] = useState(0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    values.cfTurnstileResponse = turnstileToken;
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json() as { error?: string; bookingId?: string };
      if (!response.ok) throw new Error(result.error || "We couldn't submit your booking request.");
      trackGaEvent("booking_request", { page_source: "/booking" });
      trackGaEvent("generate_lead", { page_source: "/booking" });
      setBookingId(result.bookingId || "");
      setState("success");
      form.reset();
    } catch (caught) {
      setState("error");
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
    } finally {
      setTurnstileToken("");
      setChallengeVersion((version) => version + 1);
    }
  }

  if (state === "success") {
    return (
      <div className="booking-success" role="status">
        <CheckCircle2 size={38} />
        <h2>Your booking request is in.</h2>
        <p>SriiiConsulting will review your request and follow up with the most appropriate next step.</p>
        {bookingId && <small>Request reference: {bookingId}</small>}
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <fieldset>
        <legend>What are you interested in?</legend>
        <div className="booking-options">
          {services.map((service) => (
            <label className="booking-option" key={service.value}>
              <input type="radio" name="service" value={service.value} required />
              <span><strong>{service.label}</strong><small>{service.duration}</small><em>{service.text}</em></span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="form-grid">
        <label>Full name<input name="fullName" autoComplete="name" required maxLength={120} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <div className="form-grid">
        <label>Business name<input name="businessName" maxLength={160} placeholder="Optional" /></label>
        <label>Business stage<select name="stage" required defaultValue=""><option value="" disabled>Select...</option><option value="just_starting">Just starting</option><option value="early_growth">In early growth</option><option value="looking_to_scale">Looking to scale</option></select></label>
      </div>
      <label>Preferred date <span className="optional">(optional)</span><input name="preferredDate" type="date" /></label>
      <label>Preferred time <span className="optional">(optional)</span><input name="preferredTime" type="time" /></label>
      <label>Anything else we should know?<textarea name="notes" rows={5} maxLength={3000} placeholder="Goals, questions or context..." /></label>
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input type="hidden" name="cfTurnstileResponse" value={turnstileToken} />
      <TurnstileWidget key={challengeVersion} action="booking" onToken={setTurnstileToken} />
      {state === "error" && <p className="form-error" role="alert">{error}</p>}
      <button className="button form-submit" type="submit" disabled={state === "sending" || !turnstileToken}>
        {state === "sending" ? <><LoaderCircle className="spin" size={17} /> Submitting...</> : <>Submit Booking Request <Send size={16} /></>}
      </button>
    </form>
  );
}
