import type { Metadata } from "next";

export const siteName = "Central Fastighetsförmedling";
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.centralfast.se").origin;

export function pageMetadata(title: string, description: string, path: string, image = "/og-image.jpg"): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle, description, url: path, locale: "sv_SE",
      type: "website", siteName, images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  image: `${siteUrl}/og-image.jpg`,
  logo: `${siteUrl}/logo_dark.svg`,
  telephone: "+4631108813",
  email: "info@centralfast.se",
  address: {
    "@type": "PostalAddress", streetAddress: "Maskinkajen 13",
    postalCode: "417 64", addressLocality: "Göteborg", addressCountry: "SE",
  },
  areaServed: ["Göteborg", "Mölndal", "Varberg"],
  sameAs: ["https://www.instagram.com/centralfast.se/"],
};
