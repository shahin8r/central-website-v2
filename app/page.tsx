import { connection } from "next/server";
import { pageMetadata } from "@/lib/seo";
import { toCard } from "@/lib/vitec/mappers";
import Home from "@/components/generated/Home";
import { Featured, Sold } from "@/components/property-cards";
import { getProperties } from "@/lib/vitec/data";
export const revalidate = 120;
export const metadata = pageMetadata("Mäklare i Göteborg och Varberg", "Köp eller sälj bostad med Central Fastighetsförmedling. Personligt engagerade mäklare i Göteborg, Mölndal och Varberg.", "/");
export default async function Page() {
  await connection();
  const properties = (await getProperties()).map(toCard);
  return (
    <Home
      featured={<Featured properties={properties} />}
      sold={<Sold properties={properties} />}
    />
  );
}
