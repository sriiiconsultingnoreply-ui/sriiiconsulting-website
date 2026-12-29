"use client";

import { useEffect, useRef, useState } from "react";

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
      remove?: (widgetId: string) => void;
    };
  }
}

let turnstileLoadPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (turnstileLoadPromise) return turnstileLoadPromise;

  let script = document.querySelector<HTMLScriptElement>("script[data-srii-turnstile]");
  if (script?.dataset.sriiFailed === "true") {
    script.remove();
    script = null;
  }

  const loadPromise = new Promise<void>((resolve, reject) => {
    const target = script || document.createElement("script");
    const handleLoad = () => {
      target.dataset.sriiLoaded = "true";
      if (window.turnstile) resolve();
      else {
        target.dataset.sriiFailed = "true";
        reject(new Error("Turnstile loaded without its API."));
      }
    };
    const handleError = () => {
      target.dataset.sriiFailed = "true";
      reject(new Error("Turnstile could not be loaded."));
    };

    target.addEventListener("load", handleLoad, { once: true });
    target.addEventListener("error", handleError, { once: true });
    if (!script) {
      target.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      target.async = true;
      target.defer = true;
      target.dataset.sriiTurnstile = "true";
      document.head.appendChild(target);
    } else if (target.dataset.sriiLoaded === "true") {
      handleLoad();
    }
  });

  turnstileLoadPromise = loadPromise;
  loadPromise.catch(() => {
    if (turnstileLoadPromise === loadPromise) turnstileLoadPromise = null;
  });
  return loadPromise;
}

export function TurnstileWidget({
  action,
  onToken,
}: {
  action: "contact" | "booking" | "newsletter" | "assessment" | "accelerator" | "shorty_plan";
  onToken: (token: string) => void;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [status, setStatus] = useState<"loading" | "ready" | "expired" | "error">(
    siteKey ? "loading" : "error",
  );
  const [retryVersion, setRetryVersion] = useState(0);

  useEffect(() => {
    let disposed = false;
    let widgetId = "";
    onToken("");

    if (!siteKey) return;

    loadTurnstileScript().then(() => {
      if (disposed || !elementRef.current || !window.turnstile) return;
      try {
        widgetId = window.turnstile.render(elementRef.current, {
          sitekey: siteKey,
          action,
          callback: (token) => {
            setStatus("ready");
            onToken(token);
          },
          "expired-callback": () => {
            setStatus("expired");
            onToken("");
          },
          "error-callback": () => {
            setStatus("error");
            onToken("");
          },
        });
        setStatus("ready");
      } catch (error) {
        console.error("Unable to render Turnstile widget:", error instanceof Error ? error.message : "Unknown error");
        setStatus("error");
        onToken("");
      }
    }).catch((error: unknown) => {
      if (disposed) return;
      console.error("Unable to load Turnstile widget:", error instanceof Error ? error.message : "Unknown error");
      setStatus("error");
      onToken("");
    });

    return () => {
      disposed = true;
      if (!widgetId || !window.turnstile) return;
      if (window.turnstile.remove) window.turnstile.remove(widgetId);
      else window.turnstile.reset(widgetId);
    };
  }, [action, onToken, retryVersion, siteKey]);

  return (
    <div className="turnstile-widget">
      <div ref={elementRef} />
      {status === "loading" && <p role="status">Loading the security check…</p>}
      {status === "expired" && <p role="status">The security check expired. Please complete it again.</p>}
      {status === "error" && (
        <div className="turnstile-error" role="alert">
          <p>Security verification could not load. Retry, or contact us at <a href="mailto:coach.reed@sriiiconsulting.org">coach.reed@sriiiconsulting.org</a>.</p>
          <button
            type="button"
            onClick={() => {
              setStatus("loading");
              setRetryVersion((version) => version + 1);
            }}
          >
            Retry security check
          </button>
        </div>
      )}
    </div>
  );
}
