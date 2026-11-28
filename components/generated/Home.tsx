import React from "react";
import Link from "next/link";

export default function Home({
  featured,
  sold,
}: {
  featured: React.ReactNode;
  sold: React.ReactNode;
}) {
  return (
    <main id={"home-view"}>
      <section aria-labelledby={"hero-title"} className={"hero"}>
        <img
          alt={"Älvsborgsbron med renoverade bronspropellrar vid Göteborgs kaj"}
          className={"hero__image"}
          id={"hero-picture"}
          src={"/reference/hero.webp"}
          loading={"eager"}
        />
        <div className={"hero__inner container"}>
          <div className={"hero__content"}>
            <h1 className={"serif"} id={"hero-title"}>
              <span className={"hero-title-line hero-title-first"}>
                {"Bostäder är personliga."}
              </span>
              <br />
              <span className={"hero-title-line hero-title-second"}>
                {"Det är vi också."}
              </span>
            </h1>
            <p className={"hero-intro-two-lines"}>
              <span>
                {"Vi hjälper dig att köpa och sälja bostad med rådgivning,"}
              </span>
              <span>
                {"lokal kunskap och engagemang - "}
                <span className={"hero-region-glow"}>
                  {"Göteborg med omnejd."}
                </span>
              </span>
            </p>
            <div className={"hero__actions"}>
              <a className={"btn btn-light"} href={"/#salja"}>
                {"SÄLJA"}
              </a>
              <Link className={"btn btn-outline"} href={"/bostader"}>
                {"KÖPA"}
              </Link>
            </div>
          </div>
        </div>
      </section>
      {featured}
      {sold}
      <section
        aria-labelledby={"underhand-title"}
        className={"underhand"}
        id={"underhand"}
      >
        <img
          alt={"Stämningsfull kvällsbild i bostad med utsikt"}
          className={"underhand__photo"}
          src={"/reference/dc96488a3194a2d6.webp"}
          loading={"lazy"}
        />
        <div className={"underhand__inner"}>
          <div className={"underhand__text reveal"}>
            <p className={"eyebrow"}>{"Diskret försäljning"}</p>
            <h2 className={"serif"} id={"underhand-title"}>
              {"Underhand"}
            </h2>
            <p className={"small"}>
              {
                "Vissa bostäder säljs innan de når den öppna marknaden. Hör av dig om du vill hitta rätt bostad i lugn och ro – eller om du funderar på en mer privat försäljning."
              }
            </p>
            <button
              className={"btn btn-outline"}
              data-modal={"underhand"}
              type={"button"}
            >
              {"Kontakta oss om underhand"}
            </button>
          </div>
        </div>
      </section>
      <section aria-labelledby={"sell-title"} className={"sell"} id={"salja"}>
        <div className={"container sell__inner"}>
          <div className={"sell__intro reveal"}>
            <h2 className={"section-heading"} id={"sell-title"}>
              {"Sälj med Central"}
            </h2>
            <p className={"body-copy"}>
              {
                "Med en genomtänkt strategi, god lokalkännedom och personligt engagemang guidar vi dig genom en trygg och välplanerad bostadsaffär."
              }
            </p>
            <button
              className={"btn btn-navy"}
              data-modal={"valuation"}
              type={"button"}
            >
              {"Boka en värdering "}
              <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                <path d={"M4 12h15m-6-6 6 6-6 6"}></path>
              </svg>
            </button>
          </div>
          <div className={"benefits reveal"}>
            <div className={"benefit"}>
              <svg aria-hidden={"true"} viewBox={"0 0 32 32"}>
                <path
                  d={"m4 12 12-8 12 8-12 8-12-8Zm0 7 12 8 12-8M4 24l12 7 12-7"}
                ></path>
              </svg>
              <span>
                {"Kostnadsfri"}
                <br />
                {"värdering"}
              </span>
            </div>
            <div className={"benefit"}>
              <svg aria-hidden={"true"} viewBox={"0 0 32 32"}>
                <circle cx={"12"} cy={"10"} r={"5"}></circle>
                <path
                  d={
                    "M2 28v-3c0-6 4-9 10-9s10 3 10 9v3M22 5c4 0 6 3 6 6s-2 6-6 6m1 2c4 1 7 4 7 9"
                  }
                ></path>
              </svg>
              <span>
                {"Personlig"}
                <br />
                {"rådgivning"}
              </span>
            </div>
            <div className={"benefit"}>
              <svg aria-hidden={"true"} viewBox={"0 0 32 32"}>
                <path
                  d={"M5 27V16h5v11M13 27V9h5v18M21 27V3h6v24M3 28h26"}
                ></path>
              </svg>
              <span>
                {"Strategi för"}
                <br />
                {"din försäljning"}
              </span>
            </div>
            <div className={"benefit"}>
              <svg aria-hidden={"true"} viewBox={"0 0 32 32"}>
                <path
                  d={
                    "M16 2 28 7v9c0 7.2-5 11.1-12 14C9 27.1 4 23.2 4 16V7l12-5Z"
                  }
                ></path>
                <path d={"m11 16 3.2 3 7-8"}></path>
              </svg>
              <span>
                {"Trygg affär"}
                <br />
                {"från start till mål"}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        aria-labelledby={"method-title"}
        className={"method"}
        id={"om-oss"}
      >
        <div className={"method__inner"}>
          <div className={"method__photo reveal"}>
            <img
              alt={
                "Inglasad balkong med utsikt över Göteborgs hamn, öppen spis och grönska"
              }
              id={"method-main-image"}
              src={"/reference/1141803ca0a4debd.webp"}
              loading={"lazy"}
            />
            <div className={"method__card"} id={"method-card"}>
              <div className={"method__card-head"}>
                <span className={"method__card-num"} id={"method-card-num"}>
                  {"01"}
                </span>
                <button
                  aria-label={"Boka värdering"}
                  className={"method__card-cta"}
                  data-modal={"valuation"}
                  id={"method-card-cta"}
                  type={"button"}
                >
                  <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                    <path d={"M5 12h14M12 5l7 7-7 7"}></path>
                  </svg>
                </button>
              </div>
              <h3 id={"method-card-title"}>
                {"En personlig plan för din bostad"}
              </h3>
              <p id={"method-card-text"}>
                {
                  "Vi skapar en strategi som lyfter din bostads unika kvaliteter och når rätt köpare."
                }
              </p>
            </div>
          </div>
          <div className={"method__content reveal"}>
            <h2 className={"serif"} id={"method-title"}>
              {"En genomtänkt"}
              <br />
              {"försäljning gör skillnad."}
            </h2>
            <p className={"body-copy"}>
              {
                "Vi tar hand om hela processen – från första samtalet och värderingen till visning, budgivning och tillträde."
              }
            </p>
            <div className={"steps"} id={"method-steps"}>
              <button
                aria-expanded={"true"}
                className={"step is-active"}
                data-method-step={"0"}
                type={"button"}
              >
                <span className={"step__summary"}>
                  <span className={"step__num"}>{"01"}</span>
                  <span className={"step__title"}>
                    {"En personlig plan för din bostad"}
                  </span>
                  <span aria-hidden={"true"} className={"step__chev"}>
                    <svg viewBox={"0 0 24 24"}>
                      <path d={"M6 9l6 6 6-6"}></path>
                    </svg>
                  </span>
                </span>
                <span className={"step__panel"}>
                  <p>
                    {
                      "Vi börjar med att förstå din bostad, ditt läge och dina mål för affären. Därefter lägger vi upp en tydlig plan som passar just dig."
                    }
                  </p>
                </span>
              </button>
              <button
                aria-expanded={"false"}
                className={"step"}
                data-method-step={"1"}
                type={"button"}
              >
                <span className={"step__summary"}>
                  <span className={"step__num"}>{"02"}</span>
                  <span className={"step__title"}>
                    {"En presentation som lyfter hemmet"}
                  </span>
                  <span aria-hidden={"true"} className={"step__chev"}>
                    <svg viewBox={"0 0 24 24"}>
                      <path d={"M6 9l6 6 6-6"}></path>
                    </svg>
                  </span>
                </span>
                <span className={"step__panel"}>
                  <p>
                    {
                      "Vi arbetar med foto, stylingkänsla och marknadsföring så att bostaden presenteras på ett sätt som känns genomtänkt, attraktivt och professionellt."
                    }
                  </p>
                </span>
              </button>
              <button
                aria-expanded={"false"}
                className={"step"}
                data-method-step={"2"}
                type={"button"}
              >
                <span className={"step__summary"}>
                  <span className={"step__num"}>{"03"}</span>
                  <span className={"step__title"}>
                    {"Trygg rådgivning hela vägen"}
                  </span>
                  <span aria-hidden={"true"} className={"step__chev"}>
                    <svg viewBox={"0 0 24 24"}>
                      <path d={"M6 9l6 6 6-6"}></path>
                    </svg>
                  </span>
                </span>
                <span className={"step__panel"}>
                  <p>
                    {
                      "Från visning och budgivning till kontrakt och tillträde guidar vi dig genom hela processen, med tydlig kommunikation och personlig rådgivning."
                    }
                  </p>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        aria-labelledby={"bank-partner-heading"}
        className={"bank-partner"}
        id={"banksamarbete"}
      >
        <div className={"container bank-partner__inner"}>
          <div className={"bank-partner__copy reveal"}>
            <p className={"eyebrow"}>{"Banksamarbete"}</p>
            <h2 className={"serif"} id={"bank-partner-heading"}>
              {"Ett tryggare steg"}
              <br />
              {"mot nästa hem."}
            </h2>
            <p className={"bank-partner__lead"}>
              {
                "Ett bostadsköp innebär många viktiga beslut. Genom vårt samarbete med Nordea kan du få vägledning kring lånelöfte och bolån, med individuell räntesättning utifrån bankens bedömning."
              }
            </p>
          </div>
          <div className={"bank-partner__identity reveal"}>
            <div
              className={"bank-partner__logo-lockup"}
              role={"img"}
              aria-label={"Nordeas logotyp"}
            >
              <span
                className={"bank-partner__logo-fallback"}
                aria-hidden={"true"}
              >
                {"Nordea"}
              </span>
              <img
                className={"bank-partner__official-logo"}
                alt={""}
                decoding={"async"}
                src={"/nordea_logo.svg"}
                loading={"lazy"}
              />
            </div>
            <p className={"bank-partner__tagline"}>
              {"Finansiering för ditt nästa boende"}
            </p>
            <p className={"bank-partner__description"}>
              {
                "Rådgivning kring lånelöfte och bolån, anpassad efter din situation."
              }
            </p>
            <a
              className={"bank-partner__external"}
              href={
                "https://www.nordea.se/privat/produkter/bolan/lanelofte.html#/"
              }
              rel={"noopener noreferrer"}
              target={"_blank"}
            >
              {"Besök Nordea "}
              <svg
                viewBox={"0 0 24 24"}
                aria-hidden={"true"}
                focusable={"false"}
              >
                <path d={"M5 17 17 5M7 5h10v10"}></path>
              </svg>
            </a>
            <div className={"bank-partner__fine"}>
              {"Villkor och kreditbeslut fastställs av Nordea."}
            </div>
          </div>
        </div>
      </section>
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
