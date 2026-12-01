import type { Metadata } from "next";
import { ResourcePage } from "@/components/resource-page";

export const metadata: Metadata = { title: "Resource Library" };

export default function ResourcesPage() {
  return <ResourcePage />;
}
