import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getProperty } from "@/lib/vitec/data";
import { PropertyDetail } from "@/components/property-detail";
import CallToAction from "@/components/generated/CallToAction";
export const revalidate = 120;
export const dynamic = "force-static";
export const dynamicParams = true;
export function generateStaticParams() {
  // Generate and cache each listing on its first request in the runtime region.
  return [];
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = await getProperty(id);
  if (!p) notFound();
  return pageMetadata(
    [p.address, p.district].filter(Boolean).join(", "),
    (p.intro || p.heading || `${p.address}, ${p.district}`).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, 160),
    `/bostader/${encodeURIComponent(p.id)}`,
    p.photos[0]?.src,
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = await getProperty(id);
  if (!p) notFound();
  return (
    <>
      <PropertyDetail p={p} />
      <CallToAction />
    </>
  );
}
