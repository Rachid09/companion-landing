import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "COMPANION // PHEN-228",
  description:
    "A first-person recording of the cognito-hazardous entity PHEN-228. Do not look behind you.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "COMPANION",
    description: "You are being followed. You have always been followed.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "COMPANION",
    description: "You are being followed.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
