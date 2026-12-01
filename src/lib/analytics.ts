declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_MEASUREMENT_ID = "G-00RB9ZSJYB";

export function trackGaEvent(
  eventName: string,
  parameters: Record<string, string | number | boolean> = {},
) {
  if (typeof window === "undefined" || !window.gtag) return;
  const consent = window.localStorage?.getItem("srii_analytics_consent");
  if (consent !== "granted") return;
  window.gtag("event", eventName, parameters);
}

export function captureCampaignAttribution() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const attribution: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"]) {
    const value = params.get(key);
    if (value) {
      attribution[key] = value.slice(0, 200);
      window.sessionStorage.setItem(`srii_${key}`, value.slice(0, 200));
    } else {
      const stored = window.sessionStorage.getItem(`srii_${key}`);
      if (stored) attribution[key] = stored;
    }
  }
  return attribution;
}
