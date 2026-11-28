import type { PropertyCardData } from "@/lib/vitec/mappers";
import { PropertyCard } from "./property-cards";
export function CatalogList({
  properties,
}: {
  properties: PropertyCardData[];
}) {
  const items = properties.filter((p) => !p.sold);
  return (
    <section className="catalog-offers" id="catalog-offers">
      <div className="container">
        <div className="catalog-offers__top">
          <div>
            <h2 className="serif" id="catalog-offers-heading">
              Aktuella bostäder
            </h2>
          </div>
        </div>
        <div className="catalog-grid">
          {items.map((p) => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
        {!items.length && (
          <p>Inga publicerade bostäder just nu.</p>
        )}
      </div>
    </section>
  );
}
