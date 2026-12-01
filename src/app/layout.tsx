import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteChatWidget } from "@/components/site-chat-widget";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AnalyticsConsentAndTracking } from "@/components/analytics";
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
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "SriiiConsulting | Work smarter. Build stronger.",
    description: "Business coaching, practical tools and community for purpose-driven entrepreneurs.",
    images: [{ url: "/assets/images/logo.png", width: 512, height: 512 }],
  },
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
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
