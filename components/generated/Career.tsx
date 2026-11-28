import React from "react";
import Link from "next/link";

export default function Career() {
  return (
    <main id={"career-view"}>
      <section className={"career-hero"} aria-labelledby={"career-title"}>
        <div className={"career-wrap"}>
          <p className={"career-overline"}>{"Karriär"}</p>
          <div className={"career-hero-grid"}>
            <figure className={"career-visual"} id={"career-visual"}>
              <div className={"career-visual-frame"}>
                <img
                  src={"/reference/b35c80856ea0d975.webp"}
                  alt={
                    "Utsikt över vattnet och bebyggelsen vid Eriksberg i Göteborg"
                  }
                  decoding={"async"}
                  fetchPriority={"high"}
                  loading={"lazy"}
                />
                <aside
                  className={"career-floating-card"}
                  aria-label={"Karriär i korthet"}
                >
                  <span className={"career-floating-num"}>{"01"}</span>
                  <h2 className={"career-floating-title"}>
                    {"En plats att växa i mäklaryrket"}
                  </h2>
                  <p className={"career-floating-text"}>
                    {
                      "Vi söker dig som vill arbeta personligt, långsiktigt och med känsla för kvalitet i varje affär."
                    }
                  </p>
                </aside>
              </div>
              <span className={"career-visual-index"} aria-hidden={"true"}>
                {"Central / Karriär"}
              </span>
            </figure>
            <div className={"career-hero-copy"}>
              <h1 id={"career-title"}>
                <span>{"En karriär där"}</span>
                <span>{"människor och"}</span>
                <em>{"kvalitet möts."}</em>
              </h1>
              <p className={"career-lead"}>
                {
                  "På Central vill vi bygga ett sammanhang där du får växa som fastighetsmäklare eller medarbetare – med stöd, tydlighet och en personlig prägel i allt vi gör."
                }
              </p>
              <div
                className={"career-signal-list"}
                aria-label={"Vad du kan förvänta dig hos Central"}
              >
                <article className={"career-signal-item is-active"}>
                  <button
                    className={"career-signal-head"}
                    type={"button"}
                    aria-pressed={"true"}
                    id={"career-signal-toggle-1"}
                  >
                    <span className={"career-signal-num"} aria-hidden={"true"}>
                      {"01"}
                    </span>
                    <span className={"career-signal-title"}>
                      {"Personlig utveckling och nära stöd"}
                    </span>
                  </button>
                  <div
                    className={"career-signal-panel"}
                    id={"career-signal-panel-1"}
                    role={"region"}
                    aria-labelledby={"career-signal-toggle-1"}
                  >
                    <p>
                      {
                        "Hos oss får du arbeta i ett engagerat sammanhang med korta beslutsvägar, hög tillgänglighet och stort förtroende för din egen förmåga."
                      }
                    </p>
                  </div>
                </article>
                <article className={"career-signal-item"}>
                  <button
                    className={"career-signal-head"}
                    type={"button"}
                    aria-pressed={"false"}
                    id={"career-signal-toggle-2"}
                  >
                    <span className={"career-signal-num"} aria-hidden={"true"}>
                      {"02"}
                    </span>
                    <span className={"career-signal-title"}>
                      {"Marknadsföring som stärker både bostaden och dig"}
                    </span>
                  </button>
                  <div
                    className={"career-signal-panel"}
                    id={"career-signal-panel-2"}
                    role={"region"}
                    aria-labelledby={"career-signal-toggle-2"}
                    hidden={true}
                  >
                    <p>
                      {
                        "Vi lägger stor vikt vid genomarbetade bilder, välskrivna beskrivningar och en presentation som gör varje bostad rättvisa. Det ger dig en professionell grund att bygga din förmedling på."
                      }
                    </p>
                  </div>
                </article>
                <article className={"career-signal-item"}>
                  <button
                    className={"career-signal-head"}
                    type={"button"}
                    aria-pressed={"false"}
                    id={"career-signal-toggle-3"}
                  >
                    <span className={"career-signal-num"} aria-hidden={"true"}>
                      {"03"}
                    </span>
                    <span className={"career-signal-title"}>
                      {"Ett arbetssätt byggt på förtroende och kvalitet"}
                    </span>
                  </button>
                  <div
                    className={"career-signal-panel"}
                    id={"career-signal-panel-3"}
                    role={"region"}
                    aria-labelledby={"career-signal-toggle-3"}
                    hidden={true}
                  >
                    <p>
                      {
                        "För oss handlar en lyckad bostadsaffär om mer än ett avslut. Med tydlig kommunikation, omsorg om detaljerna och ett personligt bemötande bygger vi långsiktiga relationer."
                      }
                    </p>
                  </div>
                </article>
              </div>
              <button
                className={"career-link"}
                type={"button"}
                id={"career-explore"}
                aria-label={"Läs mer om att arbeta hos Central"}
              >
                {"Lär känna Central "}
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path d={"M4 12h15m-6-6 6 6-6 6"}></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        className={"career-about"}
        id={"career-about"}
        aria-labelledby={"career-about-title"}
      >
        <div className={"career-wrap"}>
          <div className={"career-about-head"}>
            <div>
              <p className={"career-section-kicker"}>
                {"Mer än en arbetsplats"}
              </p>
              <h2 id={"career-about-title"}>{"Utrymme att göra skillnad."}</h2>
            </div>
            <p>
              {
                "Fastighetsförmedling handlar om så mycket mer än bostäder. Det handlar om människor, förtroende och de stora besluten i livet. Vi vill samarbeta med personer som tycker om att ta ansvar, bygga relationer och skapa en riktigt bra upplevelse för varje kund."
              }
            </p>
          </div>
          <div
            className={"career-principles"}
            aria-label={"Vad vi värdesätter"}
          >
            <article className={"career-principle"}>
              <span className={"career-num"}>{"01 / ENGAGEMANG"}</span>
              <h3>{"Personligt på riktigt."}</h3>
              <p>
                {
                  "Vi värdesätter omtanke, närvaro och människor som gärna gör det lilla extra i varje möte."
                }
              </p>
            </article>
            <article className={"career-principle"}>
              <span className={"career-num"}>{"02 / UTVECKLING"}</span>
              <h3>{"Viljan att växa."}</h3>
              <p>
                {
                  "Nyfikenhet, initiativ och ambition att utvecklas är egenskaper vi uppskattar."
                }
              </p>
            </article>
            <article className={"career-principle"}>
              <span className={"career-num"}>{"03 / FÖRTROENDE"}</span>
              <h3>{"Relationer som består."}</h3>
              <p>
                {
                  "Vi tror på långsiktigt förtroende, tydlig kommunikation och kvalitet genom hela affären."
                }
              </p>
            </article>
          </div>
        </div>
      </section>
      <section
        className={"career-apply"}
        id={"career-apply"}
        aria-labelledby={"career-apply-title"}
      >
        <div className={"career-wrap career-apply-inner"}>
          <div>
            <p className={"career-section-kicker"}>{"Nästa steg"}</p>
            <h2 id={"career-apply-title"}>
              {"Nyfiken på en"}
              <br />
              {"framtid hos oss?"}
            </h2>
          </div>
          <div className={"career-apply-content"}>
            <p>
              {
                "Oavsett om du har arbetat som mäklare i flera år eller är i början av din resa är du välkommen att presentera dig. Berätta lite om vem du är, din erfarenhet och varför du är intresserad av Central."
              }
            </p>
            <div className={"career-apply-actions"}>
              <a
                className={"career-apply-primary"}
                href={
                  "mailto:info@centralfast.se?subject=Spontanans%C3%B6kan%20-%20Karri%C3%A4r%20hos%20Central&body=Hej%20Central%21%0A%0AJag%20%C3%A4r%20intresserad%20av%20att%20arbeta%20hos%20er.%0A%0AMitt%20namn%3A%20%0AMin%20bakgrund%3A%20%0AVarf%C3%B6r%20Central%3A%20%0A%0AV%C3%A4nliga%20h%C3%A4lsningar%2C"
                }
              >
                {"Skicka spontanansökan "}
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path d={"M4 12h15m-6-6 6 6-6 6"}></path>
                </svg>
              </a>
              <a className={"career-apply-secondary"} href={"tel:+4631108813"}>
                {"Ring oss: 031-10 88 13"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
