import { organizationSchema, siteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import Header from "@/components/generated/Header";
import Footer from "@/components/generated/Footer";
import { SiteBehaviour } from "@/components/site-behaviour";
import "./globals.css";
import "./production.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: { index: false, follow: false },
  title: {
    default: "Central Fastighetsförmedling",
    template: "%s | Central Fastighetsförmedling",
  },
  description:
    "Vi är centrala i din bostadsaffär. Fastighetsmäklare i Göteborg och Varberg.",
  openGraph: {
    locale: "sv_SE",
    type: "website",
    siteName: "Central Fastighetsförmedling",
    images: ["/og-image.jpg"],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv" data-scroll-behavior="smooth">
      <head>
        <link rel="stylesheet" href="/fonts/google-fonts.css" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }} />
        <a className="skip-link" href="#main-content">
          Hoppa till innehållet
        </a>
        <Header />
        <div id="main-content">{children}</div>
        <Footer />
        <SiteBehaviour />
      </body>
      <GoogleTagManager gtmId="GTM-ND89HRS5" />
    </html>
  );
}
