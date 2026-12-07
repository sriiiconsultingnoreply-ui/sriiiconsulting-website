"use client";

import Script from "next/script";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { captureCampaignAttribution, GA_MEASUREMENT_ID } from "@/lib/analytics";

let googleAnalyticsConfigured = false;

export function AnalyticsConsentAndTracking() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);
  const [storageWarning, setStorageWarning] = useState(false);

  useEffect(() => {
    const stored = (() => {
      try {
        return window.localStorage.getItem("srii_analytics_consent");
      } catch {
        queueMicrotask(() => setStorageWarning(true));
        return null;
      }
    })();
    queueMicrotask(() => {
      setConsent(stored === "granted" || stored === "denied" ? stored : null);
    });
    const openSettings = () => {
      window.gtag?.("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      setConsent(null);
    };
    window.addEventListener("srii:open-privacy-settings", openSettings);
    return () => window.removeEventListener("srii:open-privacy-settings", openSettings);
  }, []);

  useEffect(() => {
    if (consent === "denied") {
      window.gtag?.("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      return;
    }
    if (consent !== "granted") return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || ((...args: unknown[]) => window.dataLayer?.push(args));
    if (!googleAnalyticsConfigured) {
      window.gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      window.gtag("js", new Date());
      window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false, anonymize_ip: true });
      googleAnalyticsConfigured = true;
    }
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }, [consent]);

  useEffect(() => {
    if (consent !== "granted" || !window.gtag) return;
    const attribution = captureCampaignAttribution();
    window.gtag("event", "page_view", {
      page_title: document.title,
      page_location: `${window.location.origin}${pathname}`,
      page_path: pathname,
      ...attribution,
    });
  }, [pathname, consent]);

  function updateConsent(value: "granted" | "denied") {
    try {
      window.localStorage.setItem("srii_analytics_consent", value);
    } catch {
      setStorageWarning(true);
    }
    setConsent(value);
  }

  return (
    <>
      {consent === "granted" && (
        <>
          <Analytics />
          <SpeedInsights />
          <Script
            id="constant-contact-tracking"
            src="https://static.ctctcdn.com/asset/tracking/loader.umd.js?c=8bb34fa3-3816-4271-a802-23ba87770ad6"
            strategy="afterInteractive"
          />
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
        </>
      )}
      {consent === null && (
        <aside className="analytics-consent" role="region" aria-label="Analytics consent">
          <p>
            <strong>Privacy choice</strong>
            <span>Optional analytics are off until you allow them. No form names or personal form content are sent to analytics.</span>
            <Link href="/privacy">Read our privacy notice</Link>
            {storageWarning && <span>Your choice may not be saved in this browser.</span>}
          </p>
          <div>
            <button type="button" onClick={() => updateConsent("denied")}>Decline</button>
            <button type="button" onClick={() => updateConsent("granted")}>Allow analytics</button>
          </div>
        </aside>
      )}
    </>
  );
}
