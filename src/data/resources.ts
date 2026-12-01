export type Resource = {
  id: string;
  title: string;
  category: string;
  kind: string;
  date: string;
  description: string;
  image: string;
  readTime: string;
  filePath: string;
  downloadLabel: string;
  ctaLabel: string;
  ctaDestination: string;
};

export const resourceCategories = [
  "All Resources",
  "Business Strategy",
  "Side Hustle Tips",
  "Sustainable Growth",
  "Financial Literacy",
  "Mindset & Wellness",
];

export const resources: Resource[] = [
  {
    id: "smart-hustler-toolkit",
    title: "Smart Hustler Toolkit",
    category: "Side Hustle Tips",
    kind: "PDF",
    date: "Actual resource",
    description: "A practical SriiiConsulting toolkit for turning a side hustle into focused, sustainable action.",
    image: "/assets/images/knowledge-hub/Screenshot 2025-11-04 143533.png",
    readTime: "PDF download",
    filePath: "/assets/docs/toolkit.pdf",
    downloadLabel: "Download Toolkit",
    ctaLabel: "Take the Smarter Hustle Readiness Check",
    ctaDestination: "/assessment",
  },
  {
    id: "shorty-business-action-plan",
    title: "SriiiConsulting Shorty Business Action Plan",
    category: "Business Strategy",
    kind: "PDF",
    date: "Actual resource",
    description: "The SriiiConsulting Shorty Business Action Plan for defining priorities and building a clear next move.",
    image: "/assets/images/knowledge-hub/5D0A1715 (3).JPG",
    readTime: "PDF download",
    filePath: "/assets/docs/SriiiConsulting Shorty Bus Action Plan.pdf",
    downloadLabel: "Download Now",
    ctaLabel: "Explore Coaching Pathways",
    ctaDestination: "/booking",
  },
  {
    id: "grants-one-pager",
    title: "Grants One-Pager",
    category: "Financial Literacy",
    kind: "PDF",
    date: "Actual resource",
    description: "A SriiiConsulting overview of grants and funding-related considerations.",
    image: "/assets/images/knowledge-hub/5D0A1707 (2).JPG",
    readTime: "PDF download",
    filePath: "/assets/docs/Grants one pager  (1).pdf",
    downloadLabel: "Download One-Pager",
    ctaLabel: "Visit Knowledge Hub",
    ctaDestination: "/resources",
  },
  {
    id: "grants-one-pager-alternate",
    title: "Grants Resource One-Pager",
    category: "Financial Literacy",
    kind: "PDF",
    date: "Actual resource",
    description: "A separately named grants resource retained as a distinct downloadable file.",
    image: "/assets/images/knowledge-hub/Screenshot 2025-11-04 143533.png",
    readTime: "PDF download",
    filePath: "/assets/docs/Grants one pager .pdf",
    downloadLabel: "Download Now",
    ctaLabel: "Visit Knowledge Hub",
    ctaDestination: "/resources",
  },
  {
    id: "fifa-world-cup-host-guide",
    title: "FIFA World Cup 2026 Host Starter Guide",
    category: "Side Hustle Tips",
    kind: "PDF",
    date: "Actual resource",
    description: "The SriiiConsulting host starter guide for preparing an accommodation offering.",
    image: "/assets/images/FRONT.jpeg",
    readTime: "PDF download",
    filePath: "/assets/docs/FIFA-World-Cup-2026-Host-Starter-Guide.pdf",
    downloadLabel: "Download Now",
    ctaLabel: "Get the Referral Link",
    ctaDestination: "#",
  },
  {
    id: "sriiiconsulting-capabilities",
    title: "SriiiConsulting Capabilities One-Pager",
    category: "Business Strategy",
    kind: "PDF",
    date: "2025",
    description: "An overview of SriiiConsulting capabilities for prospective coaching and partnership conversations.",
    image: "/assets/images/herophoto.png",
    readTime: "PDF download",
    filePath: "/assets/docs/Copy of sriiiconsulting one pager capabilities  2025.pdf",
    downloadLabel: "Download One-Pager",
    ctaLabel: "Book Free Discovery Call",
    ctaDestination: "/contact",
  },
];
