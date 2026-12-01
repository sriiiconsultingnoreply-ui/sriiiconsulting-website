import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sriiiconsulting.org";
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/crm", "/api", "/thank-you", "/thank-you-booking"] },
    ],
    sitemap: `${baseUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
