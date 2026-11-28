import React from "react";
import Link from "next/link";

export default function Catalog({
  listings,
  sold,
}: {
  listings: React.ReactNode;
  sold: React.ReactNode;
}) {
  return (
    <main className={"catalog-view"} id={"catalog-view"}>
      <section aria-labelledby={"catalog-heading"} className={"catalog-hero"}>
        <div className={"container catalog-hero__inner"}>
          <p className={"catalog-kicker"}>{"Bostäder"}</p>
          <div className={"catalog-hero__copy"}>
            <h1 className={"serif"} id={"catalog-heading"}>
              {"Ett hem som"}
              <br />
              <span className={"accent-line"}>{"känns rätt."}</span>
            </h1>
            <p>
              {
                "Varje bostad har sin egen karaktär. Här samlar vi de hem som förmedlas av Central – där varje bostad presenteras med omsorg och känsla för både helheten och detaljerna."
              }
            </p>
            <button
              className={"btn btn-navy"}
              id={"browse-homes"}
              type={"button"}
            >
              {"Utforska bostäder "}
              <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                <path d={"M4 12h15m-6-6 6 6-6 6"}></path>
              </svg>
            </button>
          </div>
        </div>
        <div className={"catalog-hero__image"}>
          <img
            alt={"Utsikt från balkong över Göteborgs takåsar och grönska"}
            src={"/reference/c2c605b400f985e8.webp"}
            loading={"lazy"}
          />
          <div className={"catalog-hero__image-credit"}>
            {"HEM MED PERSONLIGHET"}
          </div>
        </div>
      </section>
      {listings}
      {sold}
      <section className={"catalog-bottom"}>
        <div className={"container catalog-bottom__inner"}>
          <div>
            <p className={"eyebrow"}>{"På väg mot nästa hem?"}</p>
            <h2 className={"serif"}>{"En lyckad försäljning börjar här."}</h2>
            <p>
              {
                "Funderar du på att sälja din bostad? Vi hjälper dig med en personlig strategi och en trygg försäljning från första värdering till avslutad affär."
              }
            </p>
          </div>
          <button
            className={"btn btn-light"}
            data-modal={"valuation"}
            type={"button"}
          >
            {"Värdera bostad "}
            <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
              <path d={"M4 12h15m-6-6 6 6-6 6"}></path>
            </svg>
          </button>
        </div>
      </section>
    </main>
  );
}
