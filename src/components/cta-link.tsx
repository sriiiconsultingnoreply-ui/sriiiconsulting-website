"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { getCta, trackCtaLink, type CtaId } from "@/config/ctas";

export function CtaLink({
  ctaId,
  sourcePage,
  className,
  children,
}: {
  ctaId: CtaId;
  sourcePage: string;
  className?: string;
  children: ReactNode;
}) {
  const cta = getCta(ctaId);
  return (
    <Link
      className={className}
      href={cta.destination}
      onClick={() => trackCtaLink(cta, sourcePage)}
    >
      {children}
    </Link>
  );
}
