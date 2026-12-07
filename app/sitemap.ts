import { connection } from "next/server";
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { getProperties } from "@/lib/vitec/data";
export const revalidate = 120;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const base = siteUrl;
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
      url: `${base}/bostader/${encodeURIComponent(p.id)}`,
    })),
  ];
}
