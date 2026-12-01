"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: {
        sitekey: string;
        action: string;
        callback: (token: string) => void;
        "expired-callback"?: () => void;
        "error-callback"?: () => void;
      }) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export function TurnstileWidget({
  action,
  onToken,
}: {
  action: "contact" | "booking" | "newsletter" | "assessment" | "accelerator";
  onToken: (token: string) => void;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey || !elementRef.current) return;
    let widgetId = "";

    const render = () => {
      if (!window.turnstile || !elementRef.current) return;
      widgetId = window.turnstile.render(elementRef.current, {
        sitekey: siteKey,
        action,
        callback: onToken,
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    };

    const existing = document.querySelector<HTMLScriptElement>("script[data-srii-turnstile]");
    if (existing) {
      if (window.turnstile) render();
      else existing.addEventListener("load", render, { once: true });
    } else {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.defer = true;
      script.dataset.sriiTurnstile = "true";
      script.onload = render;
      document.head.appendChild(script);
    }

    return () => {
      if (widgetId && window.turnstile) window.turnstile.reset(widgetId);
    };
  }, [action, onToken, siteKey]);

  if (!siteKey) return null;
  return <div ref={elementRef} className="turnstile-widget" />;
}
