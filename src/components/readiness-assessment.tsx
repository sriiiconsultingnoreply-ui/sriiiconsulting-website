"use client";

import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { useState } from "react";
import { trackGaEvent } from "@/lib/analytics";
import { TurnstileWidget } from "@/components/turnstile-widget";

const questions = [
  { prompt: "How clearly can you describe the problem your business solves?", answers: ["I'm still figuring out the problem.", "I have a good sense, but it needs focus.", "I know exactly who I help and how."] },
  { prompt: "How well do you understand the people you want to serve?", answers: ["I have not spoken to potential customers yet.", "I've had a few conversations and have some early insight.", "I regularly learn from customers and use their feedback."] },
  { prompt: "How confident are you in your offer and pricing?", answers: ["I haven't decided what to offer or charge.", "I have a starting offer and am testing my pricing.", "My offer is clear and my pricing supports my goals."] },
  { prompt: "How well do you know the money your business needs?", answers: ["I haven't worked out costs or revenue targets yet.", "I have a rough budget and a few assumptions.", "I track cash flow, costs, and the numbers that guide decisions."] },
  { prompt: "How consistently do you make time to work on the business?", answers: ["I fit it in whenever I can.", "I have some dedicated time, but it varies.", "I protect regular time for focused business-building."] },
  { prompt: "How ready are you to talk about what you do and find customers?", answers: ["I feel unsure about where or how to start.", "I am trying a few ways to reach people.", "I have a clear, repeatable way to attract and serve customers."] },
  { prompt: "How manageable are your current systems and workload?", answers: ["Most things depend on me remembering to do them.", "Some routines are in place, but things still feel scattered.", "I have simple systems that keep important work moving."] },
  { prompt: "How supported do you feel as you build this business?", answers: ["I am doing it mostly alone and could use guidance.", "I have a few people I can turn to.", "I have a trusted support system and useful accountability."] },
  { prompt: "How sustainable does your current plan feel for your life?", answers: ["It feels like I would need to sacrifice too much.", "It could work with a few changes and clearer boundaries.", "My plan accounts for my time, energy, and responsibilities."] },
  { prompt: "How prepared are you to adapt when your first plan needs to change?", answers: ["I am worried about getting it wrong.", "I expect to learn as I go, but want a little structure.", "I am comfortable testing, learning, and adjusting my approach."] },
];

const answerScores = [0, 1, 2];

function getResult(score: number) {
  if (score <= 7) return { title: "Start with strong foundations", text: "You have a vision worth exploring. Give yourself permission to start small, get curious about your customers, and build one useful foundation at a time.", focus: "Clarity, customer discovery, and a simple first offer" };
  if (score <= 14) return { title: "Turn your momentum into a plan", text: "You have good early momentum. The next step is to connect the pieces - your offer, finances, and time - into a focused plan you can keep building on.", focus: "Offer design, financial habits, and repeatable routines" };
  return { title: "Build for sustainable growth", text: "You have a strong base to build on. Focus on the systems, boundaries, and support that help your business grow without making your life smaller.", focus: "Healthy systems, sustainable growth, and support" };
}

export function ReadinessAssessment() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
  const [complete, setComplete] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [challengeVersion, setChallengeVersion] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function restart() {
    setStep(-1);
    setAnswers(Array(questions.length).fill(-1));
    setComplete(false);
    setTurnstileToken("");
    setIsSubmitted(false);
    setSubmitError("");
  }

  async function submitResult() {
    if (!turnstileToken || isSubmitting || isSubmitted) return;
    setIsSubmitting(true);
    setSubmitError("");
    const score = answers.reduce((total, answer) => total + answerScores[answer], 0);
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: true, score, cfTurnstileResponse: turnstileToken }),
      });
      if (!response.ok) {
        const result = await response.json() as { error?: string };
        throw new Error(result.error || "We couldn't record your anonymous completion.");
      }
      trackGaEvent("assessment_completed", { score });
      trackGaEvent("assessment_complete", { score });
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We couldn't record your anonymous completion.");
      setTurnstileToken("");
      setChallengeVersion((version) => version + 1);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (complete) {
    const score = answers.reduce((total, answer) => total + answerScores[answer], 0);
    const result = getResult(score);
    return <div className="assessment-result">
      <span className="result-check"><Check size={25} /></span>
      <span className="eyebrow">YOUR READINESS SNAPSHOT</span>
      <h2>{result.title}</h2><p>{result.text}</p>
      <div className="result-focus"><strong>Your next focus</strong><span>{result.focus}</span></div>
      {!isSubmitted && <div className="assessment-submit">
        <p>Your answers stay in your browser. You can optionally share an anonymous completion event to help us understand assessment usage.</p>
        <TurnstileWidget key={challengeVersion} action="assessment" onToken={setTurnstileToken} />
        {submitError && <p className="form-error" role="alert">{submitError}</p>}
        <button className="button" type="button" disabled={!turnstileToken || isSubmitting} onClick={submitResult}>
          {isSubmitting ? "Submitting..." : "Share Anonymous Completion"}
        </button>
      </div>}
      {isSubmitted && <p className="newsletter-status" role="status">Anonymous completion recorded. Your answers were not saved.</p>}
      <div className="button-row"><a href="/contact" className="button">Talk it through <ArrowRight size={16} /></a><button type="button" className="button button-outline" onClick={restart}><RotateCcw size={15} /> Retake assessment</button></div>
      <p className="result-note">Your answers are not stored. This snapshot is a starting point, not a measure of your potential.</p>
    </div>;
  }

  if (step === -1) {
    return <div className="assessment-intro">
      <span className="eyebrow">10-MINUTE SELF-DISCOVERY TOOL</span>
      <h2>Get a clearer picture of your next move.</h2>
      <p>Answer 10 practical questions about your business foundations. There are no wrong answers, and your responses stay right here in your browser.</p>
      <ul className="check-list"><li><Check size={16} />A quick snapshot across four business pillars</li><li><Check size={16} />A practical next step based on your answers</li><li><Check size={16} />No account or email required</li></ul>
      <button className="button" type="button" onClick={() => { trackGaEvent("assessment_started", { page_source: "/assessment" }); setStep(0); }}>Start the Assessment <ArrowRight size={16} /></button>
    </div>;
  }

  const question = questions[step];
  return <div className="assessment-question">
    <div className="assessment-progress"><span>QUESTION {step + 1} OF {questions.length}</span><span>{Math.round(((step + 1) / questions.length) * 100)}%</span></div>
    <div className="progress-track"><span style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>
    <h2>{question.prompt}</h2>
    <div className="answer-list">{question.answers.map((answer, index) => <label className={`answer-option${answers[step] === index ? " selected" : ""}`} key={answer}><input type="radio" name={`question-${step}`} checked={answers[step] === index} onChange={() => setAnswers((current) => current.map((value, i) => i === step ? index : value))} /><span className="answer-dot" /><span>{answer}</span></label>)}</div>
    <div className="assessment-actions"><button className="button button-outline" type="button" onClick={() => setStep(step - 1)} disabled={step === 0}><ArrowLeft size={16} /> Back</button><button className="button" type="button" disabled={answers[step] < 0} onClick={() => step === questions.length - 1 ? setComplete(true) : setStep(step + 1)}>{step === questions.length - 1 ? "See my snapshot" : "Next question"} <ArrowRight size={16} /></button></div>
  </div>;
}
