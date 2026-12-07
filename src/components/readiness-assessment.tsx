"use client";

import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { useState } from "react";
import { trackGaEvent } from "@/lib/analytics";
import { TurnstileWidget } from "@/components/turnstile-widget";

const questions = [
  "I have ideas about what I want to create, learn, or build - whether it is a project, skill, or side hustle.",
  "I believe I can grow my skills or hustle without burning out or sacrificing my well-being.",
  "I know what motivates me and can use that purpose to stay focused.",
  "I trust myself to take action, learn as I go, and improve over time.",
  "I feel comfortable asking for help, support, or mentorship when I need it.",
  "I set aside time for the project, job, skill, or hustle that matters to me.",
  "I can explain my idea or what I am working on in a clear, simple way.",
  "I check my progress using goals, lists, or simple tracking.",
  "I use basic tools or routines to stay organized.",
  "I know which actions move me forward and take small steps each week.",
  "I am open to exploring new opportunities, projects, skills, or side hustles.",
];

function getCategory(score: number) {
  if (score <= 54) return { title: "Curious Starter", className: "curious", text: "You have useful ideas and a starting point. Build clarity by learning, testing one simple idea, and choosing a small first step." };
  if (score <= 93) return { title: "Motivated Mover", className: "mover", text: "You have momentum and enough structure to keep moving. Turn your ideas into a focused plan, repeatable actions, and measurable progress." };
  return { title: "Smart Hustler", className: "hustler", text: "You have a strong foundation. Focus on sustainable systems, clear offers, strong customer relationships, and support that protects your capacity." };
}

export function ReadinessAssessment({ modal = false }: { modal?: boolean }) {
  const [step, setStep] = useState(-1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState<number[]>(Array(11).fill(5));
  const [complete, setComplete] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [challengeVersion, setChallengeVersion] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);

  const score = answers.reduce((total, answer) => total + answer, 0);
  const category = getCategory(score);
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  async function submitAssessment() {
    if (!name.trim() || !email.trim() || !consent || !turnstileToken || submitting) return false;
    setSubmitting(true);
    setSubmitError("");
    const answerMap = Object.fromEntries(questions.map((_, index) => [`q${index + 1}`, answers[index]]));
    const formData = {
      firstName: name.trim(),
      email: email.trim(),
      score,
      category: category.title,
      timestamp: new Date().toISOString(),
      source: "SriiiConsulting Website",
      ...answerMap,
    };
    try {
      window.localStorage.setItem(`formBackup_${Date.now()}`, JSON.stringify(formData));
    } catch {
      // Submission should continue even if browser storage is unavailable.
    }
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completed: true,
          name: name.trim(),
          email: email.trim(),
          score,
          category: category.title,
          answers: answerMap,
          consent,
          cfTurnstileResponse: turnstileToken,
        }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "We could not save your readiness check.");
      setSubmitted(true);
      try {
        window.localStorage.setItem("lastSubmission", JSON.stringify({ ...formData, saved: true, time: new Date().toISOString() }));
      } catch {
        // Submission has already reached the CRM.
      }
      trackGaEvent("assessment_completed", { score, category: category.title });
      return true;
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We could not save your readiness check.");
      setTurnstileToken("");
      setChallengeVersion((version) => version + 1);
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setStep(-1);
    setName("");
    setEmail("");
    setAnswers(Array(11).fill(5));
    setComplete(false);
    setSubmitted(false);
    setSubmitError("");
    setConsent(false);
  }

  if (complete) {
    return (
      <div className="hustle-result">
        <span className="eyebrow">YOUR RESULTS ARE IN</span>
        <h2>{category.title}</h2>
        <div className="hustle-score" aria-label={`Score ${score} out of 110`}>{score}<span>/ 110</span></div>
        <p>{category.text}</p>
        <div className="hustle-result-message">
          <p><strong>Resources and coaching opportunities</strong></p>
          <p>Based on your score, use the next-step options below to help you level up your hustle.</p>
        </div>
        <div className="hustle-actions">
          {score <= 93 ? (
            <>
              <a className="button" href="/accelerator">Take the Accelerator <ArrowRight size={16} /></a>
              <a className="button button-outline" href="/resources">Visit Resources</a>
            </>
          ) : (
            <>
              <a className="button" href="/accelerator">Take the Accelerator <ArrowRight size={16} /></a>
              <a className="button button-outline" href="/resources">Visit Resources</a>
              <a className="button" href="/booking">Book a Consultation <ArrowRight size={16} /></a>
            </>
          )}
        </div>
        {submitted ? (
          <p className="hustle-status" role="status"><Check size={16} /> Your result was saved and added to the SriiiConsulting follow-up system.</p>
        ) : submitting ? (
          <p className="hustle-status" role="status">Saving your result...</p>
        ) : submitError ? (
          <div className="hustle-save-retry">
            <p className="form-error" role="alert">{submitError}</p>
            <TurnstileWidget key={challengeVersion} action="assessment" onToken={setTurnstileToken} />
            <button type="button" className="button" disabled={!turnstileToken} onClick={submitAssessment}>Retry saving my result</button>
          </div>
        ) : (
          <p className="hustle-status">Your result is shown above. We are saving it to SriiiConsulting&apos;s follow-up system.</p>
        )}
        <button type="button" className="button button-outline hustle-reset" onClick={reset}><RotateCcw size={15} /> Retake the check</button>
      </div>
    );
  }

  return (
    <div className={`hustle-assessment${modal ? " hustle-assessment-modal" : ""}`}>
      {step === -1 ? (
        <div className="assessment-intro hustle-intro">
          <span className="eyebrow">SMART HUSTLER ASSESSMENT</span>
          <h2>Discover your entrepreneurial readiness.</h2>
          <p>Answer 11 quick questions, one at a time. It takes about 2 minutes.</p>
          <div className="hustle-personal">
            <label>Full name<input value={name} onChange={(event) => setName(event.target.value)} required maxLength={160} placeholder="Enter your full name" /></label>
            <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} placeholder="you@example.com" /></label>
            <label className="consent-row"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} /> I agree to be contacted about relevant resources and next steps.</label>
          </div>
          <button
            type="button"
            className="button hustle-submit"
            disabled={!name.trim() || !emailIsValid || !consent}
            onClick={() => {
              trackGaEvent("assessment_started", { page_source: "/assessment" });
              setStep(0);
            }}
          >
            Start the Assessment <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <>
          <div className="hustle-assessment-header">
            <span className="eyebrow">SMART HUSTLER ASSESSMENT</span>
            <h2>Question {step + 1} of {questions.length}</h2>
            <p>Choose the number that feels most true for you.</p>
          </div>
          <div className="hustle-progress" aria-label={`Question ${step + 1} of ${questions.length}`}>
            <span style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
          </div>
          <div className="hustle-progress-labels"><span>Question {step + 1}</span><span>{Math.round(((step + 1) / questions.length) * 100)}% complete</span></div>
          <div className="hustle-questions">
            <div className="hustle-question" key={questions[step]}>
              <div className="hustle-question-top"><span>{step + 1}</span><strong>{questions[step]}</strong></div>
              <div className="hustle-range-label"><span>Not really</span><b>{answers[step]}</b><span>Absolutely</span></div>
              <input
                type="range"
                min="1"
                max="10"
                value={answers[step]}
                onChange={(event) => setAnswers((current) => current.map((answer, answerIndex) => answerIndex === step ? Number(event.target.value) : answer))}
                aria-label={questions[step]}
              />
            </div>
          </div>
          {step === questions.length - 1 && <TurnstileWidget key={challengeVersion} action="assessment" onToken={setTurnstileToken} />}
          {submitError && <p className="form-error" role="alert">{submitError}</p>}
          <div className="assessment-actions hustle-step-actions">
            <button type="button" className="button button-outline" disabled={step === 0} onClick={() => setStep((current) => current - 1)}>
              Back
            </button>
            {step < questions.length - 1 ? (
              <button type="button" className="button" onClick={() => setStep((current) => current + 1)}>
                Next Question <ArrowRight size={16} />
              </button>
            ) : (
              <button type="button" className="button" disabled={!turnstileToken || submitting} onClick={async () => {
                setComplete(true);
                await submitAssessment();
              }}>
                {submitting ? "Saving..." : "Get My Smart Hustler Score"} <ArrowRight size={16} />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
