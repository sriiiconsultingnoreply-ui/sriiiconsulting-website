import { ResourcePage } from "@/components/resource-page";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Business Resource Library",
  description: "Find practical business guides, templates, and tools for purpose-driven entrepreneurs.",
  path: "/resources",
  image: "/assets/images/herophoto.png",
});

export default function ResourcesPage() {
  return <ResourcePage />;
}
