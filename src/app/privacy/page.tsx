import Link from "next/link";
import { PrivacySettingsButton } from "@/components/privacy-settings-button";
import { HeroStats } from "@/components/ui";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Privacy Notice",
  description: "Learn what information SriiiConsulting collects through this website, why it is used, and how to manage optional analytics.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <section className="hero page-hero privacy-hero">
        <div className="hero-copy">
          <p className="eyebrow">YOUR PRIVACY</p>
          <h1>Privacy Notice</h1>
          <p>This notice explains how SriiiConsulting handles information when you use this website.</p>
          <HeroStats stats={[
            { value: "Consent", label: "where optional tracking applies" },
            { value: "Control", label: "privacy choices available" },
            { value: "Direct", label: "questions can be emailed" },
          ]} />
        </div>
      </section>
      <section className="section container privacy-content">
        <p>Questions or requests about your information can be sent to <a href="mailto:coach.reed@sriiiconsulting.org">coach.reed@sriiiconsulting.org</a>.</p>

        <h2>Information you provide</h2>
        <p>Depending on how you use the site, you may provide your name, email address, business stage, interests, assessment answers, booking or application details, and messages. Newsletter subscriptions are collected only when you submit the form and agree to receive emails. Action-plan details are submitted only when you choose to save or email your plan.</p>

        <h2>How information is used</h2>
        <p>Submitted information is used to respond to requests, provide coaching or resources you ask for, review applications, manage newsletter subscriptions, maintain business records, and protect forms from abuse. Assessment results are calculated by the website and may be sent to the business&apos;s CRM and, when configured, a spreadsheet service. Submitted inquiry details may be used to categorize and route a request; contact email addresses are not included in the AI categorization prompt.</p>

        <h2>Service providers</h2>
        <p>Some information is processed by services that support this website and its requested functions. These include Cloudflare Turnstile for form security, Supabase for CRM records, the configured email service for messages, and Groq when AI-assisted lead categorization is enabled. Assessment spreadsheet synchronization is handled by a configured webhook. These providers process information needed for their service; their own privacy terms also apply.</p>

        <h2>Optional analytics</h2>
        <p>Optional analytics are off unless you choose “Allow analytics.” If enabled, Google Analytics, Vercel Analytics, Vercel Speed Insights, and a Constant Contact tracking script may receive website usage or performance information. Analytics events are not sent with form names or message contents. Campaign attribution is limited to recognized campaign parameters; other URL query parameters are not included in Google Analytics page-view data.</p>
        <p>You can decline or change your choice at any time using <PrivacySettingsButton /> in the site footer. Your choice is stored in this browser. You can also clear site storage in your browser settings.</p>

        <h2>Retention and your choices</h2>
        <p>Information is kept for as long as needed to respond to your request, provide the service, maintain business records, or meet applicable obligations. We do not state a fixed retention period here because it depends on the type and purpose of the information. You may contact us to ask about, correct, or request deletion of information you have submitted; requests are handled subject to applicable requirements.</p>

        <h2>Security and updates</h2>
        <p>We use safeguards intended to protect information, but no internet transmission or storage method can be guaranteed completely secure. This notice may be updated as the website or its services change. Please contact us with any privacy questions or requests.</p>

        <p className="privacy-back-link"><Link href="/">Return to the homepage</Link></p>
      </section>
    </>
  );
}
