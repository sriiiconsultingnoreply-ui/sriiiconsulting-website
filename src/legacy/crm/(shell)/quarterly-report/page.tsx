import { redirect } from "next/navigation";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function QuarterlyReportRedirect({ searchParams }: PageProps) {
  const sp = (await searchParams) || {};
  const qs = new URLSearchParams();
  const y = sp.year;
  const q = sp.quarter;
  if (typeof y === "string") qs.set("year", y);
  if (typeof q === "string") qs.set("quarter", q);
  const qstr = qs.toString();
  redirect(`/crm/insights${qstr ? `?${qstr}` : ""}#quarterly-kpis`);
}
