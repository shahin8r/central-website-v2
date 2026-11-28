import { notFound } from "next/navigation";
import { getProperty, getProperties } from "@/lib/vitec/data";
import { PropertyDetail } from "@/components/property-detail";
import CallToAction from "@/components/generated/CallToAction";
export const revalidate = 120;
export const dynamic = "force-static";
export const dynamicParams = true;
export async function generateStaticParams() {
  return (await getProperties()).map((p) => ({ id: p.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = await getProperty(id);
  if (!p) return { title: "Bostaden hittades inte" };
  return {
    title: p.address,
    description: p.intro || p.heading || `${p.address}, ${p.district}`,
    alternates: { canonical: `/bostader/${p.id}` },
    openGraph: {
      title: p.address,
      images: p.photos[0] ? [p.photos[0].src] : ["/og-image.jpg"],
    },
  };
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
