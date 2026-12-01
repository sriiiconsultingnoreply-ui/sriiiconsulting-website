import type { Metadata } from "next";

import "./crm-os.css";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function CrmRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="crmRoot">{children}</div>;
}
