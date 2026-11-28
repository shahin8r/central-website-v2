"use client";
import { useState } from "react";
import type { PropertyCardData } from "@/lib/vitec/mappers";
import { PropertyCard } from "./property-cards";
export function CatalogList({
  properties,
}: {
  properties: PropertyCardData[];
}) {
  const [city, setCity] = useState("Alla");
  const available = properties.filter((p) => !p.sold);
  const items = available.filter(
    (p) =>
      city === "Alla" ||
      (city === "Göteborg" ? p.city !== "Varberg" : p.city === "Varberg"),
  );
  return (
    <section className="catalog-offers" id="catalog-offers">
      <div className="container">
        <div className="catalog-offers__top">
          <h2 className="section-heading">Aktuella bostäder</h2>
          <div className="city-filters" aria-label="Välj område">
            {["Alla", "Göteborg", "Varberg"].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === city}
                onClick={() => setCity(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="catalog-grid">
          {items.map((p) => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
        {!items.length && (
          <p>Inga publicerade bostäder i detta område just nu.</p>
        )}
      </div>
    </section>
  );
}
