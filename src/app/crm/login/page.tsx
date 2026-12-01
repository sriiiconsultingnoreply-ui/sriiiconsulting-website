"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";

export default function CrmLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/crm/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });
    const result = await response.json() as { error?: string };
    if (!response.ok) {
      setError(result.error || "Sign-in failed.");
      setLoading(false);
      return;
    }
    router.replace("/crm");
    router.refresh();
  }

  return (
    <main className="crm-login">
      <form className="crm-login-card" onSubmit={submit}>
        <span className="crm-kicker">SRIII CONSULTING · CRM</span>
        <h1>Secure sign in</h1>
        <p>Access is limited to authorized SriiiConsulting team members.</p>
        <label>Email<input name="email" type="email" autoComplete="username" required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
        {error && <p className="crm-login-error" role="alert">{error}</p>}
        <button type="submit" disabled={loading}><LockKeyhole size={16} />{loading ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}
