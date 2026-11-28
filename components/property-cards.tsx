import Link from "next/link";
import type { PropertyCardData } from "@/lib/vitec/mappers";
import { money, imageUrl } from "@/lib/vitec/mappers";
import { Carousel } from "./carousel";
export function PropertyImage({
  property,
  priority = false,
}: {
  property: PropertyCardData;
  priority?: boolean;
}) {
  const photo = property.photos.find((p) => !/plan/i.test(p.category));
  return photo ? (
    <img
      src={imageUrl(photo.id, 1200)}
      srcSet={`${imageUrl(photo.id, 600)} 600w, ${imageUrl(photo.id, 1200)} 1200w, ${imageUrl(photo.id, 1920)} 1920w`}
      sizes="(max-width:620px) 100vw, (max-width:1000px) 50vw, 40vw"
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
    />
  ) : (
    <div className="property-placeholder">Bilder kommer snart</div>
  );
}
export function PropertyMeta({ p }: { p: PropertyCardData }) {
  return (
    <>
      {p.area !== null && <span>{p.area} kvm</span>}
      {p.rooms !== null && <span>{p.rooms} rum</span>}
    </>
  );
}
export function PropertyCard({
  p,
  featured = false,
}: {
  p: PropertyCardData;
  featured?: boolean;
}) {
  return featured ? (
    <Link href={`/bostader/${p.id}`} className="property">
      <PropertyImage property={p} />
      {p.upcoming && (
        <span className="property__upcoming">SNART TILL SALU</span>
      )}
      <div className="property__content">
        <h3 className="property__district">{p.district || p.city}</h3>
        <p className="property__address">{p.address}</p>
        <div className="property__meta">
          <PropertyMeta p={p} />
        </div>
      </div>
    </Link>
  ) : (
    <article className="catalog-card">
      <Link
        href={`/bostader/${p.id}`}
        className="catalog-card__image"
        aria-label={`Visa ${p.address}`}
      >
        <PropertyImage property={p} />
        {p.upcoming && (
          <span className="property__upcoming">SNART TILL SALU</span>
        )}
        {p.biddingActive && (
          <span className="catalog-card__bid">Budgivning pågår</span>
        )}
        {p.viewings[0] && (
          <span className="catalog-card__viewing">
            VISNING <span>{dateTime(p.viewings[0].start)}</span>
          </span>
        )}
      </Link>
      <Link href={`/bostader/${p.id}`} className="catalog-card__details">
        <div className="catalog-card__info">
          <h3 className="serif catalog-card__district">
            {p.district || p.city}
          </h3>
          <p className="catalog-card__address">{p.address}</p>
          <div className="catalog-card__meta">
            <PropertyMeta p={p} />
          </div>
        </div>
        {p.price !== null && (
          <div className="catalog-card__price">
            <span>Utgångspris</span>
            <strong>{money(p.price)}</strong>
          </div>
        )}
      </Link>
    </article>
  );
}
export function dateTime(value: string) {
  return new Intl.DateTimeFormat("sv-SE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Stockholm",
  }).format(new Date(value));
}
export function Featured({ properties }: { properties: PropertyCardData[] }) {
  return (
    <section className="homes" id="bostader" aria-labelledby="homes-title">
      <div className="container">
        <div className="homes__top">
          <h2 className="section-heading" id="homes-title">
            Aktuella bostäder
          </h2>
          <Link className="simple-link" href="/bostader">
            Se alla bostäder <span>→</span>
          </Link>
        </div>
        <div className="property-grid">
          {properties
            .filter((p) => !p.sold)
            .slice(0, 3)
            .map((p) => (
              <PropertyCard key={p.id} p={p} featured />
            ))}
        </div>
        {!properties.some((p) => !p.sold) && (
          <p>
            Inga publicerade bostäder just nu. Kontakta oss gärna om vad du
            söker.
          </p>
        )}
      </div>
    </section>
  );
}
export function Sold({
  properties,
  catalog = false,
}: {
  properties: PropertyCardData[];
  catalog?: boolean;
}) {
  const sold = properties.filter((p) => p.sold);
  if (!sold.length) return null;
  return (
    <section
      className={catalog ? "catalog-sold-selection" : "sold-homes"}
      id={catalog ? "catalog-sold-selection" : "salda-bostader"}
    >
      <div className="container">
        <div className="sold-homes__head">
          <h2 className="section-heading">Urval av sålda bostäder</h2>
        </div>
        <Carousel variant={catalog ? "catalog" : "sold"}>
          {sold.map((p) => (
            <article className="sold-home" key={p.id}>
              <div className="sold-home__media">
                <PropertyImage property={p} />
                <span className="sold-home__ribbon">SÅLD</span>
                <div className="sold-home__content">
                  <h3 className="sold-home__district">
                    {p.district || p.city}
                  </h3>
                  <p className="sold-home__address">{p.address}</p>
                  {p.finalPrice !== null && (
                    <p className="sold-home__price-line">
                      {money(p.finalPrice)}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
