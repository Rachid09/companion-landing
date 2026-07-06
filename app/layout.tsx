import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import { pickLocale } from "./i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "COMPANION // PHEN-228",
  description:
    "A first-person browser horror game based on the Doctor Nowhere universe. Free. No download. Get early access.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "COMPANION",
    description:
      "A first-person browser horror game. Free. No download. Get early access.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "COMPANION",
    description: "First-person browser horror game. Get early access.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const h = await headers();
  const locale = pickLocale({
    country: h.get("x-vercel-ip-country"),
    acceptLanguage: h.get("accept-language"),
  });
  return (
    <html lang={locale}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
