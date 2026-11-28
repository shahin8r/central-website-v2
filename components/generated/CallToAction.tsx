import React from "react";
import Link from "next/link";

export default function CallToAction() {
  return (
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
  );
}
