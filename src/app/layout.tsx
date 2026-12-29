import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteChatWidget } from "@/components/site-chat-widget";
import { AnalyticsConsentAndTracking } from "@/components/analytics";
import { Concierge } from "@/components/concierge";
import { Suspense } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SriiiConsulting | Build a business that lasts",
    template: "%s | SriiiConsulting",
  },
  description:
    "Purpose-driven coaching, practical systems, and a supportive community for founders building sustainable businesses.",
  icons: {
    icon: "/assets/images/logo.png",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sriiiconsulting.org"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}><AnalyticsConsentAndTracking /></Suspense>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <SiteChatWidget />
        <Concierge />
      </body>
    </html>
  );
}
