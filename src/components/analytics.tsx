"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { captureCampaignAttribution, GA_MEASUREMENT_ID } from "@/lib/analytics";

export function AnalyticsConsentAndTracking() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem("srii_analytics_consent");
    queueMicrotask(() => {
      setConsent(stored === "granted" || stored === "denied" ? stored : null);
    });
  }, []);

  useEffect(() => {
    if (consent !== "granted" || !window.gtag) return;
    const attribution = captureCampaignAttribution();
    window.gtag("event", "page_view", {
      page_title: document.title,
      page_location: window.location.href,
      page_path: pathname + (searchParams.size ? `?${searchParams.toString()}` : ""),
      ...attribution,
    });
  }, [pathname, searchParams, consent]);

  function updateConsent(value: "granted" | "denied") {
    window.localStorage.setItem("srii_analytics_consent", value);
    window.gtag?.("consent", "update", {
      analytics_storage: value,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    setConsent(value);
  }

  return (
    <>
      {consent === "granted" && (
        <Script
          id="constant-contact-tracking"
          src="https://static.ctctcdn.com/asset/tracking/loader.umd.js?c=8bb34fa3-3816-4271-a802-23ba87770ad6"
          strategy="afterInteractive"
        />
      )}
      <Script id="ga-consent-default" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});window.gtag('js',new Date());window.gtag('config','${GA_MEASUREMENT_ID}',{send_page_view:false,anonymize_ip:true});`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      {consent === null && (
        <aside className="analytics-consent" role="dialog" aria-label="Analytics consent">
          <p><strong>Privacy choice</strong><span>We use optional analytics to improve this website. No form names or personal form content are sent.</span></p>
          <div>
            <button type="button" onClick={() => updateConsent("denied")}>Decline</button>
            <button type="button" onClick={() => updateConsent("granted")}>Allow analytics</button>
          </div>
        </aside>
      )}
    </>
  );
}
