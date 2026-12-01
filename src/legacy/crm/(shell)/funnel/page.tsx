import { redirect } from "next/navigation";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function FunnelRedirect({ searchParams }: PageProps) {
  const sp = (await searchParams) || {};
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (typeof v === "string") qs.set(k, v);
    else if (Array.isArray(v) && v[0]) qs.set(k, v[0]);
  }
  const qstr = qs.toString();
  redirect(`/crm/insights${qstr ? `?${qstr}` : ""}#site-funnel`);
}
