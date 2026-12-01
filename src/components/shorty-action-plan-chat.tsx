"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Bot, Check, Download, RotateCcw } from "lucide-react";

type PlanField = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "email" | "radio";
  placeholder?: string;
  options?: string[];
};

const fields: PlanField[] = [
  { name: "businessName", label: "Your business or side hustle name", type: "text", placeholder: "e.g. Brenda's Bold Bites" },
  { name: "mission", label: "What does your business stand for? Who do you serve?", type: "textarea", placeholder: "We bring families and communities together with..." },
  { name: "idealClient", label: "Who is your ideal customer? Give them a name, then describe them.", type: "textarea", placeholder: "Meet Sophia..." },
  { name: "lifestyle", label: "What kind of life do you want this business to support?", type: "textarea", placeholder: "Freedom to pick up my children, travel, and protect my time..." },
  { name: "personalIncome", label: "How much income do you want to personally earn from this business?", type: "text", placeholder: "$3,000 per month" },
  { name: "annualRevenue", label: "How much total revenue would you like your business to generate this year?", type: "text", placeholder: "$40,000 this year" },
  { name: "incomeStreams", label: "How will your business make money? (Products, services, etc.)", type: "textarea", placeholder: "Catering packages, meal prep, and party bundles." },
  { name: "businessType", label: "Is this a side hustle or full-time business?", type: "radio", options: ["Side Hustle", "Full-Time Business"] },
  { name: "goals", label: "What are your top 3 goals for the next 30 to 90 days?", type: "textarea", placeholder: "Launch my website, book 3 clients, and create a monthly budget." },
  { name: "smarterGoal", label: "Write 1 SMARTER Goal based on one of your Top 3 Goals.", type: "textarea", placeholder: "Book 3 new clients in 30 days by posting two promotions each week." },
  { name: "email", label: "Where should we email your completed plan?", type: "email", placeholder: "you@example.com" },
];

export function ShortyActionPlanChat() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [chat, setChat] = useState<{ role: "coach" | "user"; text: string }[]>([
    { role: "coach", text: "Hi, I’m Coach Sam. Let’s build your plan one practical step at a time." },
  ]);
  const [coachLoading, setCoachLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const [saving, setSaving] = useState(false);

  const current = fields[step];

  async function askCoach() {
    if (!current) return;
    setCoachLoading(true);
    try {
      const response = await fetch("/api/sbap-ai-help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field: current.name, context: values[current.name] || "" }),
      });
      const result = await response.json() as { success?: boolean; data?: { suggestion?: string }; message?: string };
      const text = result.data?.suggestion || result.message || "Start simple: what is the clearest result you want in the next 30 to 90 days?";
      setChat((currentChat) => [...currentChat, { role: "coach", text }]);
    } finally {
      setCoachLoading(false);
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
      setComplete(true);
      return;
    }
    setStep(step + 1);
  }

  async function savePlan() {
    setSaving(true);
    try {
      await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completed: true,
          score: 20,
          name: values.businessName,
          email: values.email,
          message: JSON.stringify(values),
          source: "shorty_action_plan",
        }),
      }).catch(() => undefined);
    } finally {
      setSaving(false);
    }
  }

  function restart() {
    setStep(0);
    setValues({});
    setComplete(false);
    setChat([{ role: "coach", text: "Hi, I’m Coach Sam. Let’s build your plan one practical step at a time." }]);
  }

  if (complete) {
    return (
      <section className="sbap-layout">
        <div className="sbap-result-card">
          <span className="sbap-kicker">Plan complete</span>
          <h2>Your Shorty Business Action Plan</h2>
          <div className="sbap-plan-grid">
            {fields.filter((field) => field.name !== "email").map((field) => (
              <article key={field.name}><strong>{field.label}</strong><p>{values[field.name] || "Not provided"}</p></article>
            ))}
          </div>
          <div className="button-row">
            <button className="button" type="button" onClick={() => window.print()}><Download size={16} /> Print / Save PDF</button>
            <button className="button button-outline" type="button" onClick={savePlan} disabled={saving}><Check size={16} /> {saving ? "Saving…" : "Save plan"}</button>
            <button className="button button-outline" type="button" onClick={restart}><RotateCcw size={16} /> Start again</button>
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
          <div className="sbap-chat-header"><span><Bot size={18} /> Coach Sam</span><small>Practical planning assistant</small></div>
          <div className="sbap-chat-messages" aria-live="polite">
            {chat.map((message, index) => (
              <div className={`sbap-message ${message.role}`} key={`${message.role}-${index}`}>{message.text}</div>
            ))}
          </div>
        </div>
        <form className="sbap-answer" onSubmit={submitAnswer}>
          <span className="sbap-kicker">Current question</span>
          <h2>{current.label}</h2>
          {current.type === "textarea" ? (
            <textarea name="answer" key={current.name} defaultValue={values[current.name] || ""} placeholder={current.placeholder} required rows={5} />
          ) : current.type === "radio" ? (
            <div className="sbap-radio-list">
              {current.options?.map((option) => (
                <label key={option}><input type="radio" name="answer" value={option} required /> <span>{option}</span></label>
              ))}
            </div>
          ) : (
            <input name="answer" key={current.name} type={current.type || "text"} defaultValue={values[current.name] || ""} placeholder={current.placeholder} required />
          )}
          <div className="button-row">
            <button className="button" type="submit">Continue <ArrowRight size={16} /></button>
            {step > 0 && <button className="button button-outline" type="button" onClick={() => setStep(step - 1)}>Back</button>}
            <button className="button button-outline" type="button" onClick={askCoach} disabled={coachLoading}><Bot size={16} /> {coachLoading ? "Thinking…" : "Ask Coach Sam"}</button>
          </div>
          {current.name === "smarterGoal" && (
            <details className="sbap-smarter"><summary>View the SMARTER framework</summary><p><strong>S</strong>pecific · <strong>M</strong>easurable · <strong>A</strong>ligned · <strong>R</strong>ealistic · <strong>T</strong>ime-Bound · <strong>E</strong>cosystem-Informed · <strong>R</strong>egenerative</p></details>
          )}
        </form>
      </div>
    </section>
  );
}
