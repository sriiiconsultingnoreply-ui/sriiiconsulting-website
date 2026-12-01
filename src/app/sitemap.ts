import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sriiiconsulting.org";
  const routes = [
    "",
    "/about",
    "/accelerator",
    "/assessment",
    "/booking",
    "/business-coaching",
    "/contact",
    "/enroll",
    "/fifa-airbnb-referral",
    "/resources",
    "/shorty-business-action-plan",
  ];
  return routes.map((route) => ({
    url: `${baseUrl.replace(/\/$/, "")}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
