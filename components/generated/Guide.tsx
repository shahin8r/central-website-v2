import React from "react";
import Link from "next/link";
import { GuideSteps, GuideValue } from "../guide-steps";
export default function Guide() {
  return (
    <main id={"guide-view"}>
      <section className={"guide-hero"} aria-labelledby={"guide-title"}>
        <div className={"guide-wrap"}>
          <div className={"guide-hero-grid"}>
            <div className={"guide-hero-copy"}>
              <p className={"guide-overline"}>{"Bostadsguiden"}</p>
              <h1 id={"guide-title"}>
                {"Sälj smart."}
                <br />
                <span className={"accent-line"}>{"Köp tryggt."}</span>
              </h1>
              <p className={"guide-lead"}>
                {
                  "Upptäck hur vi arbetar genom hela bostadsaffären. Följ stegen i vår sälj- och köpguide och få en tydligare bild av processen. Med personligt engagemang finns vi vid din sida när det är dags för dig att ta nästa steg."
                }
              </p>
              <div
                className={"guide-hero-actions"}
                aria-label={"Snabbval i bostadsguiden"}
              >
                <button
                  className={"guide-pill is-active"}
                  type={"button"}
                  data-scroll-target={"guide-seller"}
                >
                  {"Utforska säljguiden"}
                </button>
                <button
                  className={"guide-pill"}
                  type={"button"}
                  data-scroll-target={"guide-buyer"}
                >
                  {"Utforska köpguiden"}
                </button>
              </div>
            </div>
            <figure className={"guide-hero-visual"}>
              <div className={"guide-hero-frame"}>
                <img
                  src={"/reference/e82af5c69d7562cd.webp"}
                  alt={"Panoramautsikt över Eriksberg och vattnet i Göteborg"}
                  decoding={"async"}
                  loading={"lazy"}
                />
                <figcaption className={"guide-hero-card"}>
                  <strong>{"En guide för hela bostadsaffären."}</strong>
                  <p>
                    {
                      "En tydlig vägledning med konkreta råd som hjälper dig att känna dig trygg och förberedd genom hela affären."
                    }
                  </p>
                </figcaption>
              </div>
              <span className={"guide-hero-index"} aria-hidden={"true"}>
                {"Central / Bostadsguiden"}
              </span>
            </figure>
          </div>
        </div>
      </section>
      <section
        className={"guide-section guide-section--seller"}
        id={"guide-seller"}
        aria-labelledby={"guide-seller-title"}
      >
        <div className={"guide-wrap"}>
          <div className={"guide-section-head"}>
            <div>
              <p className={"guide-section-kicker"}>
                {"För dig som ska sälja"}
              </p>
              <h2 id={"guide-seller-title"}>{"Säljguiden i 7 steg."}</h2>
            </div>
          </div>
          <div className={"guide-process"}>
            <div
              className={"guide-steps"}
              id={"guide-seller-steps"}
              aria-label={"Säljguidens steg"}
            >
              <GuideSteps mode={"seller"}></GuideSteps>
            </div>
            <article className={"guide-stage-panel"} aria-live={"polite"}>
              <div className={"guide-stage-body"}>
                <div className={"guide-stage-meta"}>
                  <span id={"guide-seller-panel-step"}>
                    <GuideValue mode={"seller"} field={"step"}></GuideValue>
                  </span>
                  <span className={"guide-stage-badge"}>{"Säljguiden"}</span>
                </div>
                <h3 id={"guide-seller-panel-title"}>
                  <GuideValue mode={"seller"} field={"title"}></GuideValue>
                </h3>
                <p
                  className={"guide-stage-copy"}
                  id={"guide-seller-panel-copy"}
                >
                  <GuideValue mode={"seller"} field={"copy"}></GuideValue>
                </p>
                <ul
                  className={"guide-stage-list"}
                  id={"guide-seller-panel-list"}
                >
                  <GuideValue mode={"seller"} field={"list"}></GuideValue>
                </ul>
                <div className={"guide-stage-note"}>
                  <strong>{"Detta får du av oss"}</strong>
                  <p id={"guide-seller-panel-note"}>
                    <GuideValue mode={"seller"} field={"note"}></GuideValue>
                  </p>
                </div>
              </div>
              <div className={"guide-stage-visual"}>
                <img
                  src={"/reference/536f7d3b7a668098.webp"}
                  alt={
                    "Utsikt mot Göteborgs hamn och vattnet genom ett fönster"
                  }
                  decoding={"async"}
                  loading={"lazy"}
                />
                <div className={"guide-stage-caption"}>
                  <strong>{"En plan med tydliga steg."}</strong>
                  <p>
                    {
                      "Vi vill att du som säljare alltid ska veta vad som händer härnäst, varför vi gör det och hur varje del bidrar till affären."
                    }
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        className={"guide-section guide-section--buyer"}
        id={"guide-buyer"}
        aria-labelledby={"guide-buyer-title"}
      >
        <div className={"guide-wrap"}>
          <div className={"guide-section-head"}>
            <div>
              <p className={"guide-section-kicker"}>{"För dig som ska köpa"}</p>
              <h2 id={"guide-buyer-title"}>{"Köpguiden steg för steg."}</h2>
            </div>
          </div>
          <div className={"guide-process"}>
            <div
              className={"guide-steps"}
              id={"guide-buyer-tabs"}
              aria-label={"Köpguidens steg"}
            >
              <GuideSteps mode={"buyer"}></GuideSteps>
            </div>
            <article className={"guide-stage-panel"} aria-live={"polite"}>
              <div className={"guide-stage-body"}>
                <div className={"guide-stage-meta"}>
                  <span id={"guide-buyer-panel-step"}>
                    <GuideValue mode={"buyer"} field={"step"}></GuideValue>
                  </span>
                  <span className={"guide-stage-badge"}>{"Köpguiden"}</span>
                </div>
                <div className={"guide-buyer-heading-row"}>
                  <h3 id={"guide-buyer-panel-title"}>
                    <GuideValue mode={"buyer"} field={"title"}></GuideValue>
                  </h3>
                  <span className={"guide-buyer-corner-badge"}>
                    {"Köpguiden"}
                  </span>
                </div>
                <p className={"guide-stage-copy"} id={"guide-buyer-panel-copy"}>
                  <GuideValue mode={"buyer"} field={"copy"}></GuideValue>
                </p>
                <ul
                  className={"guide-stage-list"}
                  id={"guide-buyer-panel-list"}
                >
                  <GuideValue mode={"buyer"} field={"list"}></GuideValue>
                </ul>
                <div className={"guide-stage-note"}>
                  <strong>{"Bra att tänka på"}</strong>
                  <p id={"guide-buyer-panel-note"}>
                    <GuideValue mode={"buyer"} field={"note"}></GuideValue>
                  </p>
                </div>
              </div>
              <div className={"guide-stage-visual"}>
                <img
                  src={"/reference/bee69928c9b80f57.webp"}
                  alt={"Bostadsinteriör med utsikt över Göteborg"}
                  decoding={"async"}
                  loading={"lazy"}
                />
                <div className={"guide-stage-caption"}>
                  <strong>{"Vägen till ditt nya hem."}</strong>
                  <p>
                    {
                      "Från första lånelöftet till nycklarna i handen – vi guidar dig genom varje steg."
                    }
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className={"guide-cta"} aria-labelledby={"guide-cta-title"}>
        <div className={"guide-wrap"}>
          <div className={"guide-cta-card"}>
            <div>
              <p className={"guide-section-kicker"}>{"Nästa steg"}</p>
              <h2 id={"guide-cta-title"}>
                {"Vill du prata vidare om din bostadsresa?"}
              </h2>
            </div>
            <div>
              <p>
                {
                  "Oavsett om du står inför en försäljning, letar efter nästa bostad eller bara vill börja planera i god tid hjälper vi gärna till. Bostadsguiden är tänkt som en översikt – nästa steg kan vara ett samtal där vi går igenom just dina förutsättningar."
                }
              </p>
              <div className={"guide-cta-actions"}>
                <button
                  type={"button"}
                  className={"guide-cta-button guide-cta-button--primary"}
                  data-modal={"valuation"}
                >
                  {"Boka en värdering"}
                </button>
                <Link
                  className={"guide-cta-button guide-cta-button--secondary"}
                  href={"/kontakt"}
                >
                  {"Kontakta oss"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
