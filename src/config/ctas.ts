import { captureCampaignAttribution, hasAnalyticsConsent, trackGaEvent } from "@/lib/analytics";

export type CtaCategory =
  | "booking"
  | "assessment"
  | "coaching"
  | "application"
  | "referral"
  | "download"
  | "newsletter"
  | "navigation";

export type CtaDefinition = {
  id: string;
  label: string;
  destination: string;
  category: CtaCategory;
  trackingEvent: string;
  journey: string;
  destinationStatus: "verified" | "needs_review" | "unresolved";
};

export const ctaRegistry = {
  build_shorty_business_action_plan: {
    id: "build_shorty_business_action_plan",
    label: "Build Your Shorty Business Action Plan",
    destination: "/shorty-business-action-plan",
    category: "navigation",
    trackingEvent: "cta_click",
    journey: "shorty_business_action_plan",
    destinationStatus: "verified",
  },
  take_smarter_hustle_assessment: {
    id: "take_smarter_hustle_assessment",
    label: "Take the Smarter Hustle Readiness Check",
    destination: "/assessment",
    category: "assessment",
    trackingEvent: "assessment_started",
    journey: "assessment",
    destinationStatus: "verified",
  },
  explore_coaching_pathways: {
    id: "explore_coaching_pathways",
    label: "Explore Coaching Pathways",
    destination: "/booking",
    category: "coaching",
    trackingEvent: "cta_click",
    journey: "coaching",
    destinationStatus: "verified",
  },
  view_business_coaching: {
    id: "view_business_coaching",
    label: "Explore Business Coaching",
    destination: "/business-coaching",
    category: "coaching",
    trackingEvent: "cta_click",
    journey: "business_coaching",
    destinationStatus: "verified",
  },
  book_coaching_session: {
    id: "book_coaching_session",
    label: "Request a Session",
    destination: "/booking",
    category: "booking",
    trackingEvent: "booking_request",
    journey: "booking",
    destinationStatus: "verified",
  },
  book_free_discovery_call: {
    id: "book_free_discovery_call",
    label: "Request a Discovery Call",
    destination: "/booking",
    category: "booking",
    trackingEvent: "booking_request",
    journey: "discovery_call",
    destinationStatus: "verified",
  },
  apply_accelerator: {
    id: "apply_accelerator",
    label: "Apply to Accelerator",
    destination: "/enroll",
    category: "application",
    trackingEvent: "accelerator_application",
    journey: "accelerator_application",
    destinationStatus: "verified",
  },
  philly_host_support: {
    id: "philly_host_support",
    label: "Explore Philly Hosting Support",
    destination: "/fifa-airbnb-referral",
    category: "coaching",
    trackingEvent: "cta_click",
    journey: "philly_host_support",
    destinationStatus: "verified",
  },
  download_toolkit: {
    id: "download_toolkit",
    label: "Download Toolkit",
    destination: "/assets/docs/toolkit.pdf",
    category: "download",
    trackingEvent: "resource_download",
    journey: "resource_download",
    destinationStatus: "verified",
  },
  subscribe_now: {
    id: "subscribe_now",
    label: "Subscribe Now",
    destination: "#newsletter",
    category: "newsletter",
    trackingEvent: "newsletter_subscription",
    journey: "newsletter",
    destinationStatus: "verified",
  },
  visit_knowledge_hub: {
    id: "visit_knowledge_hub",
    label: "Visit Knowledge Hub",
    destination: "/resources",
    category: "navigation",
    trackingEvent: "cta_click",
    journey: "resource_discovery",
    destinationStatus: "verified",
  },
} satisfies Record<string, CtaDefinition>;

export type CtaId = keyof typeof ctaRegistry;

export function getCta(id: CtaId): CtaDefinition {
  return ctaRegistry[id];
}

export function trackCtaLink(cta: CtaDefinition, sourcePage: string) {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;
  trackGaEvent(cta.trackingEvent, {
    cta_id: cta.id,
    cta_label: cta.label,
    page_source: sourcePage,
    destination: cta.destination,
    journey: cta.journey,
    ...captureCampaignAttribution(),
  });
  const payload = {
    eventId: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    eventName: cta.trackingEvent,
    page: sourcePage,
    ctaId: cta.id,
    ctaLabel: cta.label,
    destination: cta.destination,
    category: cta.category,
    journey: cta.journey,
  };
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/events", new Blob([body], { type: "application/json" }));
  } else {
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => undefined);
  }
}

export function trackResourceDownload(resourceId: string, filePath: string, sourcePage: string) {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;
  trackGaEvent("resource_download", {
    resource_id: resourceId,
    page_source: sourcePage,
    destination: filePath,
    ...captureCampaignAttribution(),
  });
  const payload = {
    eventId: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    eventName: "resource_download",
    page: sourcePage,
    resourceId,
    ctaId: `download_${resourceId}`,
    ctaLabel: "Download resource",
    destination: filePath,
    category: "download",
    journey: "resource_download",
  };
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/events", new Blob([body], { type: "application/json" }));
  } else {
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => undefined);
  }
}
