"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

import { safeCrmNextPath } from "@/lib/crm-safe-next";

import styles from "./login.module.css";

function CrmLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/crm/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok) {
        setError(json.message || "Sign in failed.");
        return;
      }
      const next = safeCrmNextPath(searchParams.get("next"));
      router.replace(next);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`${styles.page} crmLoginPage`}>
      <Link href="/" className={styles.backToSite}>
        ← Back to site
      </Link>
      <div className={styles.card}>
        <p className={styles.kicker}>SRIII · CRM</p>
        <h1 className={styles.title}>Sign in</h1>
        <p className={styles.lead}>Sign in with your CRM email and password.</p>
        <form onSubmit={onSubmit}>
          {error ? <p className={styles.err}>{error}</p> : null}
          <label className={styles.label} htmlFor="crm-email">
            Email
          </label>
          <input
            id="crm-email"
            className={styles.input}
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label className={styles.label} htmlFor="crm-password">
            Password
          </label>
          <input
            id="crm-password"
            className={styles.input}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function CrmLoginPage() {
  return (
    <Suspense
      fallback={
        <div className={`${styles.page} crmLoginPage`}>
          <p className={styles.lead}>Loading…</p>
        </div>
      }
    >
      <CrmLoginForm />
    </Suspense>
  );
}
