"use client";

import Link from "next/link";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { formatCoachReply } from "@/lib/coach-reply";

type ChatMessage = { role: "coach" | "visitor"; text: string };

export function SiteChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "coach", text: "Hi! I’m Coach Sam. Ask me about coaching, the accelerator, the Shorty plan, or hosting." },
  ]);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const message = String(formData.get("message") || "").trim();
    if (!message) return;
    setMessages((current) => [...current, { role: "visitor", text: message }]);
    form.reset();
    setLoading(true);
    try {
      const response = await fetch("/api/sbap-ai-help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field: "general", context: message }),
      });
      const result = await response.json() as { data?: { suggestion?: string }; error?: string };
      if (!response.ok) throw new Error(result.error || "Coach Sam couldn’t prepare a reply. Please try again.");
      setMessages((current) => [
        ...current,
        { role: "coach", text: formatCoachReply(result.data?.suggestion || "I can help you find the right next step. Try the Shorty Business Action Plan or request a coaching consultation.") },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        { role: "coach", text: error instanceof Error ? error.message : "Coach Sam couldn’t prepare a reply. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {open && (
        <section className="site-chat-panel" aria-label="Coach Sam chat">
          <header>
            <div><Bot size={18} /><strong>Coach Sam</strong></div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}><X size={18} /></button>
          </header>
          <div className="site-chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div className={`site-chat-message ${message.role}`} key={`${message.role}-${index}`}>{message.text}</div>
            ))}
            {loading && <div className="site-chat-message coach">Thinking…</div>}
          </div>
          <nav className="site-chat-links" aria-label="Helpful pages">
            <Link href="/shorty-business-action-plan" onClick={() => setOpen(false)}>Shorty Plan</Link>
            <Link href="/booking" onClick={() => setOpen(false)}>Book</Link>
            <Link href="/accelerator" onClick={() => setOpen(false)}>Accelerator</Link>
          </nav>
          <form onSubmit={submit}>
            <label className="sr-only" htmlFor="global-chat-message">Message Coach Sam</label>
            <input id="global-chat-message" name="message" placeholder="Ask Coach Sam..." maxLength={1000} required />
            <button type="submit" aria-label="Send message" disabled={loading}><Send size={16} /></button>
          </form>
        </section>
      )}
      <button
        className="site-chat-launcher"
        type="button"
        aria-label={open ? "Close Coach Sam chat" : "Open Coach Sam chat"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </>
  );
}
