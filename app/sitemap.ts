import type { MetadataRoute } from "next";
import { getProperties } from "@/lib/vitec/data";
export const revalidate = 120;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.centralfast.se";
  return [
    ...[
      "",
      "/bostader",
      "/kontakt",
      "/karriar",
      "/bostadsguiden",
      "/cookies",
      "/integritetspolicy",
      "/maklare/arber-ismajli",
    ].map((path) => ({ url: base + path })),
    ...(await getProperties()).map((p) => ({
      url: `${base}/bostader/${p.id}`,
    })),
  ];
}
