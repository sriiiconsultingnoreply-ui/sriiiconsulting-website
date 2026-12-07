declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[][];
  }
}

export const GA_MEASUREMENT_ID = "G-P1DNDGG9YP";

export function hasAnalyticsConsent() {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem("srii_analytics_consent") === "granted";
  } catch {
    return false;
  }
}

export function trackGaEvent(
  eventName: string,
  parameters: Record<string, string | number | boolean> = {},
) {
  if (!hasAnalyticsConsent() || !window.gtag) return;
  window.gtag("event", eventName, parameters);
}

export function captureCampaignAttribution() {
  if (!hasAnalyticsConsent()) return {};
  const params = new URLSearchParams(window.location.search);
  const attribution: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"]) {
    const value = params.get(key);
    if (value) {
      attribution[key] = value.slice(0, 200);
      try {
        window.sessionStorage.setItem(`srii_${key}`, value.slice(0, 200));
      } catch {
        continue;
      }
    } else {
      try {
        const stored = window.sessionStorage.getItem(`srii_${key}`);
        if (stored) attribution[key] = stored;
      } catch {
        continue;
      }
    }
  }
  return attribution;
}
