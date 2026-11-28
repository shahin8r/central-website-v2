import { toCard } from "@/lib/vitec/mappers";
import Home from "@/components/generated/Home";
import { Featured, Sold } from "@/components/property-cards";
import { getProperties } from "@/lib/vitec/data";
export const revalidate = 120;
export const dynamic = "force-static";
export const metadata = { alternates: { canonical: "/" } };
export default async function Page() {
  const properties = (await getProperties()).map(toCard);
  return (
    <Home
      featured={<Featured properties={properties} />}
      sold={<Sold properties={properties} />}
    />
  );
}
