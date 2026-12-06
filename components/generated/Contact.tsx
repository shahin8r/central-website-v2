import React from "react";
import Link from "next/link";
import { EnquiryForm } from "../forms";
export default function Contact() {
  return (
    <main id={"contact-view"} aria-labelledby={"contact-title"}>
      <section className={"contact-top"}>
        <div className={"contact-wrap"}>
          <p className={"contact-kicker"}>{"Kontakt"}</p>
          <div className={"contact-top-grid"}>
            <div>
              <h1 id={"contact-title"}>
                {"Vi finns här."}
                <em>{"För dig."}</em>
              </h1>
              <p className={"contact-lead"}>
                {
                  "Varje bostadsaffär börjar med ett samtal. Oavsett om du funderar på att sälja, letar efter nästa hem eller bara vill bolla dina tankar finns vi nära till hands."
                }
              </p>
            </div>
            <div className={"contact-intro-actions"}>
              <p className={"contact-intro-note"}>
                {
                  "Personlig rådgivning, tydliga besked och ett engagemang som märks. Välkommen att kontakta oss – vi ser fram emot att höra från dig."
                }
              </p>
              <div className={"contact-intro-cta-row"}>
                <button className={"contact-team-jump"} type={"button"}>
                  {"Träffa våra medarbetare "}
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M12 4v16m-6-6 6 6 6-6"}></path>
                  </svg>
                </button>
                <button className={"contact-reviews-jump"} type={"button"}>
                  {"Läs våra kundomdömen "}
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M12 4v16m-6-6 6 6 6-6"}></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <div
            className={"contact-methods"}
            aria-label={"Våra kontaktuppgifter"}
          >
            <div className={"contact-method"}>
              <p className={"contact-method-label"}>{"Ring oss"}</p>
              <a href={"tel:+4631108813"}>{"031-10 88 13"}</a>
              <small>{"Vi hjälper dig gärna vidare."}</small>
            </div>
            <div className={"contact-method"}>
              <p className={"contact-method-label"}>{"Mejla oss"}</p>
              <a href={"mailto:info@centralfast.se"}>{"info@centralfast.se"}</a>
              <small>{"För frågor, funderingar och förfrågningar."}</small>
            </div>
            <div className={"contact-method"}>
              <p className={"contact-method-label"}>{"Besök oss"}</p>
              <strong>{"Maskinkajen 13"}</strong>
              <small>{"417 64 Göteborg"}</small>
            </div>
          </div>
        </div>
      </section>
      <section
        className={"contact-team"}
        aria-labelledby={"contact-team-title"}
      >
        <div className={"contact-wrap"}>
          <div className={"contact-section-head"}>
            <div>
              <p className={"contact-kicker"}>{"Människorna bakom Central"}</p>
              <h2 id={"contact-team-title"}>{"Lär känna oss."}</h2>
            </div>
            <p>
              {
                "Bakom varje lyckad bostadsaffär finns människor som bryr sig. Här hittar du våra kontaktpersoner."
              }
            </p>
          </div>
          <div className={"contact-team-grid"}>
            <article className={"contact-person"}>
              <div className={"contact-person-image"}>
                <img
                  className={"contact-person-photo"}
                  width={3239}
                  height={4032}
                  src={"/arber.jpg"}
                  alt={"Arber Ismajli"}
                  decoding={"async"}
                  loading={"lazy"}
                />
              </div>
              <div className={"contact-person-body"}>
                <h3>
                  <Link href="/maklare/arber-ismajli">Arber Ismajli</Link>
                </h3>
                <p className={"contact-person-role"}>{"Fastighetsmäklare"}</p>
                <a className={"contact-person-link"} href={"tel:+46700739005"}>
                  {"070-073 90 05"}
                </a>
                <a
                  className={"contact-person-link"}
                  href={"mailto:arber@centralfast.se"}
                >
                  {"arber@centralfast.se"}
                </a>
              </div>
            </article>
            <article className={"contact-person"}>
              <div className={"contact-person-image"}>
                <img
                  className={"contact-person-photo"}
                  width={3239}
                  height={4032}
                  src={"/vildane.jpg"}
                  alt={"Vildane Ismaili"}
                  decoding={"async"}
                  loading={"lazy"}
                />
              </div>
              <div className={"contact-person-body"}>
                <h3>{"Vildane Ismaili"}</h3>
                <p className={"contact-person-role"}>{"Inredningsstylist"}</p>
                <a className={"contact-person-link"} href={"tel:+4631108813"}>
                  {"031-10 88 13"}
                </a>
                <a
                  className={"contact-person-link"}
                  href={"mailto:vildane@centralfast.se"}
                >
                  {"vildane@centralfast.se"}
                </a>
              </div>
            </article>
            <article className={"contact-person"}>
              <div className={"contact-person-image"}>
                <img
                  className={"contact-person-photo"}
                  width={3239}
                  height={4032}
                  src={"/gentiana.jpg"}
                  alt={"Gentiana Roka"}
                  decoding={"async"}
                  loading={"lazy"}
                />
              </div>
              <div className={"contact-person-body"}>
                <h3>{"Gentiana Roka"}</h3>
                <p className={"contact-person-role"}>{"Koordinator"}</p>
                <a className={"contact-person-link"} href={"tel:+4631108813"}>
                  {"031-10 88 13"}
                </a>
                <a
                  className={"contact-person-link"}
                  href={"mailto:gentiana@centralfast.se"}
                >
                  {"gentiana@centralfast.se"}
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        className={"contact-lower"}
        aria-labelledby={"contact-form-title"}
      >
        <div className={"contact-wrap contact-lower-grid"}>
          <div>
            <p className={"contact-kicker"}>{"Vi hjälper dig vidare"}</p>
            <h2>
              {"Hur kan vi"}
              <br />
              {"hjälpa dig?"}
            </h2>
            <p className={"contact-lower-copy"}>
              {
                "Beskriv gärna kort vad du funderar på så kan vi ta dialogen vidare. Vill du veta vad din bostad är värd? Då kan du också boka en kostnadsfri värdering."
              }
            </p>
            <button
              type={"button"}
              className={"contact-valuation-btn"}
              data-modal={"valuation"}
            >
              {"Boka kostnadsfri värdering "}
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path d={"M4 12h16m-7-7 7 7-7 7"}></path>
              </svg>
            </button>
          </div>
          <div className={"contact-form-card"}>
            <h3 id={"contact-form-title"}>{"Skriv till oss."}</h3>
            {<EnquiryForm kind="contact" inline />}
          </div>
        </div>
      </section>
      <section className={"contact-end"}>
        <div className={"contact-wrap contact-end-inner"}>
          <h2>
            {"Vi ser fram emot"}
            <br />
            {"att höra från dig."}
          </h2>
          <div
            className={"contact-end-reviews"}
            aria-label={"28 kundomdömen från Reco"}
          >
            <div className={"contact-end-reviews__clip"}>
              <div className={"contact-end-reviews__track"}>
                <div className={"contact-end-reviews__set"}>
                  <article
                    className={"contact-review"}
                    aria-label={"Daniel J: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-11-09"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Det gick bra att samarbeta med Arber. Han jobbade på och gav inte upp förrän lägenheten blev såld. Jag är nöjd med hjälpen och kan rekommendera honom.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Daniel J"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Daniel M: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-11-01"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Påläst under visning, uppföljande utan att vara påträngande efteråt, pedagogisk under överlåtelse. Tillgänglig”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Daniel M"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Glenn Marmelo F: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-10-20"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Vi har känt oss trygga med Arber från första kontakten. Han är påläst, professionell och saklig, samtidigt som han har ett lugnt och väldigt fint bemötande. Vi är glada att vi...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>
                      {"— Glenn Marmelo F"}
                    </p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Fatlume S: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-10-20"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Vi är väldigt nöjda med Arber som mäklare. Han är lugn, trygg och saklig, och det märks att han är kunnig och vet vad han gör. Vi har känt stort förtroende för honom...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Fatlume S"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Filip A: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-10-04"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Mycket skicklig mäklare. Har varit helt kanon att ha att göra med genom hela processen. Tack Arber!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Filip A"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Kajsa P: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-10-02"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber har varit toppen att ha som mäklare! Väldigt lugn och trygg i sitt sätt, samtidigt som allt har gått snabbt och smidigt. Han har varit lätt att få tag på och alltid...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Kajsa P"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"August O: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-07-15"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber var mycket smidig att ha o göra med! Han gjorde sig tillgänglig alla olika tider på dygnet, jag upplevde en mycket bra kommunikation under hela processen. Han var...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— August O"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Jan N: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-07-05"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“En mycket kompetent och duktig mäklare. Arber Ismajli skapar förtroende och är lugn och noggrann. Vi är tacksamma att vi valde Arber och Central...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Jan N"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Katja B: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-06-30"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Mycket vänligt och professionellt bemötande. En inkännande och ödmjuk mäklare med erfarenhet. Han visar engagemang och driv att få till en bra affär både för...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Katja B"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Sarah S: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-06-22"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber var professionell, enkel att kommunicera med och allt gick väldigt bra. Jag är mycket nöjd med hjälpen jag fick.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Sarah S"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Ann-Sofie W: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-05-23"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Väldigt bra bemötande från Arber. Proffsig och lyhörd, alltid snabb återkoppling vid vid frågor och funderingar. Det kändes tryggt under hela processen. Fick lägenheten såld...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Ann-Sofie W"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Ingela H: 4 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"4 av 5 stjärnor"}
                      >
                        {"★★★★☆"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-05-06"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Blev bemött på ett varmt och proffsigt sätt av Arber. Kändes som han förstod vad vi var ute efter.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Ingela H"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Li S: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-05-06"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Vi är supernöjda över en otroligt smidig försäljning med Arber!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Li S"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"August O: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-05-03"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Noggrann, seriös, lugn och professionell. Gjorde sig tillgänglig under hela processen och hjälpte oss på bästa sätt.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— August O"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Olle L: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-04-11"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Starkt rekommenderad. Trots en svår marknad fick han sålt min lägenhet på kort tid till ett bra pris. Han har genomgående varit förberedd och påläst om både läget...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Olle L"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Redir H: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-03-23"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Jag är väldigt nöjd med mäklaren. Han har varit jättesnabb på att svara i telefon och alltid lätt att få tag på. Väldigt smidig att ha att göra med och hela processen har rullat...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Redir H"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Ann-Catrin I: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-03-23"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Trevlig, intresserad och mycket tillmötesgående Snabb återkoppling och inte det minsta stressad över alla frågor vi hade Upplevde att han i första hand satt sin säljare men...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Ann-Catrin I"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Tomás Ferreira Dos Santos N: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-01-15"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“I had a very positive experience working with Arber Ismajli. He was extremely helpful and always available whenever I needed assistance, responding quickly and efficiently...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>
                      {"— Tomás Ferreira Dos Santos N"}
                    </p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Liridon R: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-01-07"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Jag är väldigt nöjd med Arber som mäklare. Han var lätt att få tag på och alltid snabb och flexibel med att ordna visning när kunder ville komma och titta. Tydlig återkoppling och...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Liridon R"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Karl N: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-01-02"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Synnerligen professionellt arbete. Mycket bra återkoppling och väldigt tjänstvillig. Snabb men korrekt. Gör sig åtkomlig även på helger. Jag är mycket imponerad av Arber.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Karl N"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Malin P: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-09-07"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Otroligt duktig mäklare. Trevlig och lyhörd! Mycket god kommunikation och alltid snabb återkoppling. Rekommenderar verkligen Arber!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Malin P"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Anders B: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-08-08"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Har använt mig av Arber vid två olika försäljningar. Har funkat väldigt bra och smidigt båda gångerna.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Anders B"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Anton B: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-08-07"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Sjukt bra bemötande av Arber! Allt gick smidigt och väldigt bra. Arber är en väldigt trevlig och ödmjuk person med fötterna på jorden. Väldigt nöjd med hela processen!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Anton B"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Poul K: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-05-17"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Trevligt och bra bemötande. Vi nådde inte upp till våra önskningar med priset men han va ihärdig och kämpade bra trots tuffa tider. Hörde alltid av sig och va alltid positiv.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Poul K"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Delia S: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-02-07"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Förstående och tålmodig. Snabb vid kontakt. Mjuk och lugn. Ej pushande. Jag är mycket nöjd med Arber och kommer att samarbeta med honom även i framtiden.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Delia S"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Daniel H: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-02-04"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber är en fantastisk och lösningsorienterad mäklare! På bara en månad har jag både köpt och sålt bostad genom honom, och jag är otroligt nöjd. Han lyckades inte bara...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Daniel H"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Jin-Young J: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-01-08"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber har varit till stor hjälp under hela säljprocessen. Jag jämförde flertalet mäklare inför försäljningen av min bostad och Arber var det självklara valet av mäklare. Han visade...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Jin-Young J"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Johan N: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2024-09-12"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Väldigt professionell och framförallt lättillgänglig! Gjorde det lilla extra och såg till att affären gick väldigt smidig för båda parter. Absolut en mäklare att lita på!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Johan N"}</p>
                  </article>
                </div>
                <div
                  className={"contact-end-reviews__set"}
                  aria-hidden={"true"}
                >
                  <article
                    className={"contact-review"}
                    aria-label={"Daniel J: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-11-09"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Det gick bra att samarbeta med Arber. Han jobbade på och gav inte upp förrän lägenheten blev såld. Jag är nöjd med hjälpen och kan rekommendera honom.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Daniel J"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Daniel M: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-11-01"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Påläst under visning, uppföljande utan att vara påträngande efteråt, pedagogisk under överlåtelse. Tillgänglig”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Daniel M"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Glenn Marmelo F: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-10-20"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Vi har känt oss trygga med Arber från första kontakten. Han är påläst, professionell och saklig, samtidigt som han har ett lugnt och väldigt fint bemötande. Vi är glada att vi...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>
                      {"— Glenn Marmelo F"}
                    </p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Fatlume S: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-10-20"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Vi är väldigt nöjda med Arber som mäklare. Han är lugn, trygg och saklig, och det märks att han är kunnig och vet vad han gör. Vi har känt stort förtroende för honom...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Fatlume S"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Filip A: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-10-04"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Mycket skicklig mäklare. Har varit helt kanon att ha att göra med genom hela processen. Tack Arber!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Filip A"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Kajsa P: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-10-02"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber har varit toppen att ha som mäklare! Väldigt lugn och trygg i sitt sätt, samtidigt som allt har gått snabbt och smidigt. Han har varit lätt att få tag på och alltid...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Kajsa P"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"August O: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-07-15"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber var mycket smidig att ha o göra med! Han gjorde sig tillgänglig alla olika tider på dygnet, jag upplevde en mycket bra kommunikation under hela processen. Han var...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— August O"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Jan N: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-07-05"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“En mycket kompetent och duktig mäklare. Arber Ismajli skapar förtroende och är lugn och noggrann. Vi är tacksamma att vi valde Arber och Central...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Jan N"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Katja B: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-06-30"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Mycket vänligt och professionellt bemötande. En inkännande och ödmjuk mäklare med erfarenhet. Han visar engagemang och driv att få till en bra affär både för...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Katja B"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Sarah S: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-06-22"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber var professionell, enkel att kommunicera med och allt gick väldigt bra. Jag är mycket nöjd med hjälpen jag fick.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Sarah S"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Ann-Sofie W: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-05-23"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Väldigt bra bemötande från Arber. Proffsig och lyhörd, alltid snabb återkoppling vid vid frågor och funderingar. Det kändes tryggt under hela processen. Fick lägenheten såld...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Ann-Sofie W"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Ingela H: 4 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"4 av 5 stjärnor"}
                      >
                        {"★★★★☆"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-05-06"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Blev bemött på ett varmt och proffsigt sätt av Arber. Kändes som han förstod vad vi var ute efter.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Ingela H"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Li S: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-05-06"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Vi är supernöjda över en otroligt smidig försäljning med Arber!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Li S"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"August O: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-05-03"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Noggrann, seriös, lugn och professionell. Gjorde sig tillgänglig under hela processen och hjälpte oss på bästa sätt.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— August O"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Olle L: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-04-11"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Starkt rekommenderad. Trots en svår marknad fick han sålt min lägenhet på kort tid till ett bra pris. Han har genomgående varit förberedd och påläst om både läget...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Olle L"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Redir H: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-03-23"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Jag är väldigt nöjd med mäklaren. Han har varit jättesnabb på att svara i telefon och alltid lätt att få tag på. Väldigt smidig att ha att göra med och hela processen har rullat...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Redir H"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Ann-Catrin I: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-03-23"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Trevlig, intresserad och mycket tillmötesgående Snabb återkoppling och inte det minsta stressad över alla frågor vi hade Upplevde att han i första hand satt sin säljare men...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Ann-Catrin I"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Tomás Ferreira Dos Santos N: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-01-15"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“I had a very positive experience working with Arber Ismajli. He was extremely helpful and always available whenever I needed assistance, responding quickly and efficiently...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>
                      {"— Tomás Ferreira Dos Santos N"}
                    </p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Liridon R: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-01-07"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Jag är väldigt nöjd med Arber som mäklare. Han var lätt att få tag på och alltid snabb och flexibel med att ordna visning när kunder ville komma och titta. Tydlig återkoppling och...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Liridon R"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Karl N: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2026-01-02"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Synnerligen professionellt arbete. Mycket bra återkoppling och väldigt tjänstvillig. Snabb men korrekt. Gör sig åtkomlig även på helger. Jag är mycket imponerad av Arber.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Karl N"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Malin P: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-09-07"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Otroligt duktig mäklare. Trevlig och lyhörd! Mycket god kommunikation och alltid snabb återkoppling. Rekommenderar verkligen Arber!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Malin P"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Anders B: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-08-08"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Har använt mig av Arber vid två olika försäljningar. Har funkat väldigt bra och smidigt båda gångerna.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Anders B"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Anton B: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-08-07"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Sjukt bra bemötande av Arber! Allt gick smidigt och väldigt bra. Arber är en väldigt trevlig och ödmjuk person med fötterna på jorden. Väldigt nöjd med hela processen!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Anton B"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Poul K: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-05-17"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Trevligt och bra bemötande. Vi nådde inte upp till våra önskningar med priset men han va ihärdig och kämpade bra trots tuffa tider. Hörde alltid av sig och va alltid positiv.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Poul K"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Delia S: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-02-07"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Förstående och tålmodig. Snabb vid kontakt. Mjuk och lugn. Ej pushande. Jag är mycket nöjd med Arber och kommer att samarbeta med honom även i framtiden.”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Delia S"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Daniel H: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-02-04"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber är en fantastisk och lösningsorienterad mäklare! På bara en månad har jag både köpt och sålt bostad genom honom, och jag är otroligt nöjd. Han lyckades inte bara...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Daniel H"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Jin-Young J: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2025-01-08"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Arber har varit till stor hjälp under hela säljprocessen. Jag jämförde flertalet mäklare inför försäljningen av min bostad och Arber var det självklara valet av mäklare. Han visade...”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Jin-Young J"}</p>
                  </article>
                  <article
                    className={"contact-review"}
                    aria-label={"Johan N: 5 av 5 i betyg"}
                  >
                    <div className={"contact-review__top"}>
                      <span
                        className={"contact-review__stars"}
                        aria-label={"5 av 5 stjärnor"}
                      >
                        {"★★★★★"}
                      </span>
                      <span className={"contact-review__date"}>
                        {"2024-09-12"}
                      </span>
                    </div>
                    <p className={"contact-review__quote"}>
                      {
                        "“Väldigt professionell och framförallt lättillgänglig! Gjorde det lilla extra och såg till att affären gick väldigt smidig för båda parter. Absolut en mäklare att lita på!”"
                      }
                    </p>
                    <p className={"contact-review__name"}>{"— Johan N"}</p>
                  </article>
                </div>
              </div>
            </div>
            <div
              className={"contact-end-seal"}
              aria-label={"Central Fastighetsförmedling"}
              role={"img"}
            >
              <svg
                viewBox={"0 0 200 200"}
                aria-hidden={"true"}
                focusable={"false"}
              >
                <g
                  className={
                    "contact-end-seal__rotation contact-end-seal__lettering"
                  }
                >
                  <text
                    x={"24.683"}
                    y={"83.991"}
                    transform={"rotate(-78.000 24.683 83.991)"}
                  >
                    {"C"}
                  </text>
                  <text
                    x={"26.677"}
                    y={"76.490"}
                    transform={"rotate(-72.222 26.677 76.490)"}
                  >
                    {"E"}
                  </text>
                  <text
                    x={"29.416"}
                    y={"69.228"}
                    transform={"rotate(-66.444 29.416 69.228)"}
                  >
                    {"N"}
                  </text>
                  <text
                    x={"32.873"}
                    y={"62.278"}
                    transform={"rotate(-60.667 32.873 62.278)"}
                  >
                    {"T"}
                  </text>
                  <text
                    x={"37.011"}
                    y={"55.712"}
                    transform={"rotate(-54.889 37.011 55.712)"}
                  >
                    {"R"}
                  </text>
                  <text
                    x={"41.790"}
                    y={"49.596"}
                    transform={"rotate(-49.111 41.790 49.596)"}
                  >
                    {"A"}
                  </text>
                  <text
                    x={"47.159"}
                    y={"43.992"}
                    transform={"rotate(-43.333 47.159 43.992)"}
                  >
                    {"L"}
                  </text>
                  <text
                    x={"53.066"}
                    y={"38.957"}
                    transform={"rotate(-37.556 53.066 38.957)"}
                  ></text>
                  <text
                    x={"59.450"}
                    y={"34.543"}
                    transform={"rotate(-31.778 59.450 34.543)"}
                  >
                    {"F"}
                  </text>
                  <text
                    x={"66.245"}
                    y={"30.793"}
                    transform={"rotate(-26.000 66.245 30.793)"}
                  >
                    {"A"}
                  </text>
                  <text
                    x={"73.384"}
                    y={"27.746"}
                    transform={"rotate(-20.222 73.384 27.746)"}
                  >
                    {"S"}
                  </text>
                  <text
                    x={"80.793"}
                    y={"25.434"}
                    transform={"rotate(-14.444 80.793 25.434)"}
                  >
                    {"T"}
                  </text>
                  <text
                    x={"88.397"}
                    y={"23.879"}
                    transform={"rotate(-8.667 88.397 23.879)"}
                  >
                    {"I"}
                  </text>
                  <text
                    x={"96.119"}
                    y={"23.098"}
                    transform={"rotate(-2.889 96.119 23.098)"}
                  >
                    {"G"}
                  </text>
                  <text
                    x={"103.881"}
                    y={"23.098"}
                    transform={"rotate(2.889 103.881 23.098)"}
                  >
                    {"H"}
                  </text>
                  <text
                    x={"111.603"}
                    y={"23.879"}
                    transform={"rotate(8.667 111.603 23.879)"}
                  >
                    {"E"}
                  </text>
                  <text
                    x={"119.207"}
                    y={"25.434"}
                    transform={"rotate(14.444 119.207 25.434)"}
                  >
                    {"T"}
                  </text>
                  <text
                    x={"126.616"}
                    y={"27.746"}
                    transform={"rotate(20.222 126.616 27.746)"}
                  >
                    {"S"}
                  </text>
                  <text
                    x={"133.755"}
                    y={"30.793"}
                    transform={"rotate(26.000 133.755 30.793)"}
                  >
                    {"F"}
                  </text>
                  <text
                    x={"140.550"}
                    y={"34.543"}
                    transform={"rotate(31.778 140.550 34.543)"}
                  >
                    {"Ö"}
                  </text>
                  <text
                    x={"146.934"}
                    y={"38.957"}
                    transform={"rotate(37.556 146.934 38.957)"}
                  >
                    {"R"}
                  </text>
                  <text
                    x={"152.841"}
                    y={"43.992"}
                    transform={"rotate(43.333 152.841 43.992)"}
                  >
                    {"M"}
                  </text>
                  <text
                    x={"158.210"}
                    y={"49.596"}
                    transform={"rotate(49.111 158.210 49.596)"}
                  >
                    {"E"}
                  </text>
                  <text
                    x={"162.989"}
                    y={"55.712"}
                    transform={"rotate(54.889 162.989 55.712)"}
                  >
                    {"D"}
                  </text>
                  <text
                    x={"167.127"}
                    y={"62.278"}
                    transform={"rotate(60.667 167.127 62.278)"}
                  >
                    {"L"}
                  </text>
                  <text
                    x={"170.584"}
                    y={"69.228"}
                    transform={"rotate(66.444 170.584 69.228)"}
                  >
                    {"I"}
                  </text>
                  <text
                    x={"173.323"}
                    y={"76.490"}
                    transform={"rotate(72.222 173.323 76.490)"}
                  >
                    {"N"}
                  </text>
                  <text
                    x={"175.317"}
                    y={"83.991"}
                    transform={"rotate(78.000 175.317 83.991)"}
                  >
                    {"G"}
                  </text>
                  <text
                    x={"175.317"}
                    y={"116.009"}
                    transform={"rotate(102.000 175.317 116.009)"}
                  >
                    {"C"}
                  </text>
                  <text
                    x={"173.323"}
                    y={"123.510"}
                    transform={"rotate(107.778 173.323 123.510)"}
                  >
                    {"E"}
                  </text>
                  <text
                    x={"170.584"}
                    y={"130.772"}
                    transform={"rotate(113.556 170.584 130.772)"}
                  >
                    {"N"}
                  </text>
                  <text
                    x={"167.127"}
                    y={"137.722"}
                    transform={"rotate(119.333 167.127 137.722)"}
                  >
                    {"T"}
                  </text>
                  <text
                    x={"162.989"}
                    y={"144.288"}
                    transform={"rotate(125.111 162.989 144.288)"}
                  >
                    {"R"}
                  </text>
                  <text
                    x={"158.210"}
                    y={"150.404"}
                    transform={"rotate(130.889 158.210 150.404)"}
                  >
                    {"A"}
                  </text>
                  <text
                    x={"152.841"}
                    y={"156.008"}
                    transform={"rotate(136.667 152.841 156.008)"}
                  >
                    {"L"}
                  </text>
                  <text
                    x={"146.934"}
                    y={"161.043"}
                    transform={"rotate(142.444 146.934 161.043)"}
                  ></text>
                  <text
                    x={"140.550"}
                    y={"165.457"}
                    transform={"rotate(148.222 140.550 165.457)"}
                  >
                    {"F"}
                  </text>
                  <text
                    x={"133.755"}
                    y={"169.207"}
                    transform={"rotate(154.000 133.755 169.207)"}
                  >
                    {"A"}
                  </text>
                  <text
                    x={"126.616"}
                    y={"172.254"}
                    transform={"rotate(159.778 126.616 172.254)"}
                  >
                    {"S"}
                  </text>
                  <text
                    x={"119.207"}
                    y={"174.566"}
                    transform={"rotate(165.556 119.207 174.566)"}
                  >
                    {"T"}
                  </text>
                  <text
                    x={"111.603"}
                    y={"176.121"}
                    transform={"rotate(171.333 111.603 176.121)"}
                  >
                    {"I"}
                  </text>
                  <text
                    x={"103.881"}
                    y={"176.902"}
                    transform={"rotate(177.111 103.881 176.902)"}
                  >
                    {"G"}
                  </text>
                  <text
                    x={"96.119"}
                    y={"176.902"}
                    transform={"rotate(182.889 96.119 176.902)"}
                  >
                    {"H"}
                  </text>
                  <text
                    x={"88.397"}
                    y={"176.121"}
                    transform={"rotate(188.667 88.397 176.121)"}
                  >
                    {"E"}
                  </text>
                  <text
                    x={"80.793"}
                    y={"174.566"}
                    transform={"rotate(194.444 80.793 174.566)"}
                  >
                    {"T"}
                  </text>
                  <text
                    x={"73.384"}
                    y={"172.254"}
                    transform={"rotate(200.222 73.384 172.254)"}
                  >
                    {"S"}
                  </text>
                  <text
                    x={"66.245"}
                    y={"169.207"}
                    transform={"rotate(206.000 66.245 169.207)"}
                  >
                    {"F"}
                  </text>
                  <text
                    x={"59.450"}
                    y={"165.457"}
                    transform={"rotate(211.778 59.450 165.457)"}
                  >
                    {"Ö"}
                  </text>
                  <text
                    x={"53.066"}
                    y={"161.043"}
                    transform={"rotate(217.556 53.066 161.043)"}
                  >
                    {"R"}
                  </text>
                  <text
                    x={"47.159"}
                    y={"156.008"}
                    transform={"rotate(223.333 47.159 156.008)"}
                  >
                    {"M"}
                  </text>
                  <text
                    x={"41.790"}
                    y={"150.404"}
                    transform={"rotate(229.111 41.790 150.404)"}
                  >
                    {"E"}
                  </text>
                  <text
                    x={"37.011"}
                    y={"144.288"}
                    transform={"rotate(234.889 37.011 144.288)"}
                  >
                    {"D"}
                  </text>
                  <text
                    x={"32.873"}
                    y={"137.722"}
                    transform={"rotate(240.667 32.873 137.722)"}
                  >
                    {"L"}
                  </text>
                  <text
                    x={"29.416"}
                    y={"130.772"}
                    transform={"rotate(246.444 29.416 130.772)"}
                  >
                    {"I"}
                  </text>
                  <text
                    x={"26.677"}
                    y={"123.510"}
                    transform={"rotate(252.222 26.677 123.510)"}
                  >
                    {"N"}
                  </text>
                  <text
                    x={"24.683"}
                    y={"116.009"}
                    transform={"rotate(258.000 24.683 116.009)"}
                  >
                    {"G"}
                  </text>
                  <circle cx={"177.00"} cy={"100.00"} r={"1.25"}></circle>
                  <circle cx={"23.00"} cy={"100.00"} r={"1.25"}></circle>
                </g>
                <text
                  className={"contact-end-seal__monogram"}
                  x={"100"}
                  y={"119"}
                  text-anchor={"middle"}
                >
                  {"C"}
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
