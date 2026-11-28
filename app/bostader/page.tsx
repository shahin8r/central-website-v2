import { pageMetadata } from "@/lib/seo";
import { toCard } from "@/lib/vitec/mappers";
import Catalog from "@/components/generated/Catalog";
import { CatalogList } from "@/components/catalog-list";
import { Sold } from "@/components/property-cards";
import { getProperties } from "@/lib/vitec/data";
export const revalidate = 120;
export const dynamic = "force-static";
export const metadata = pageMetadata("Bostäder i Göteborg, Mölndal och Varberg", "Upptäck våra bostäder till salu och kommande försäljningar i Göteborg, Mölndal och Varberg. Hitta ditt nästa hem hos Central Fastighetsförmedling.", "/bostader");
export default async function Page() {
  const properties = (await getProperties()).map(toCard);
  return (
    <Catalog
      listings={<CatalogList properties={properties} />}
      sold={<Sold properties={properties} catalog />}
    />
  );
}
