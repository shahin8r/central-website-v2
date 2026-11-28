import React from "react";
import Link from "next/link";

export default function Privacy() {
  return (
    <main
      className={"legal-view"}
      id={"privacy-view"}
      aria-labelledby={"privacy-title"}
    >
      <div className={"legal-view__inner"}>
        <p className={"legal-view__eyebrow"}>{"INFORMATION & INTEGRITET"}</p>
        <h1 className={"serif"} id={"privacy-title"}>
          {"Integritetspolicy."}
        </h1>
        <div className={"legal-view__content"}>
          <div className={"legal-view__copy"}>
            <p className={"legal-view__intro"}>
              {
                "Central Fastighetsförmedling Sverige AB (i fortsättningen ”vi”, ”oss” eller ”vårt”) är engagerade i att skydda din integritet och vill ge dig klarhet kring hur vi samlar in, använder och skyddar din personliga information i enlighet med EU:s dataskyddsförordning (GDPR)."
              }
            </p>
            <div className={"legal-view__sections"}>
              <section
                className={"legal-view__section"}
                aria-labelledby={"privacy-subheading-1"}
              >
                <span className={"legal-view__number"} aria-hidden={"true"}>
                  {"01"}
                </span>
                <div>
                  <h2 id={"privacy-subheading-1"}>
                    {"Vad är en personuppgift och när behandlas sådana?"}
                  </h2>
                  <p>
                    {
                      "En personuppgift är all information som gäller en identifierbar fysisk person. Det innefattar namn, personnummer, adress och även krypterade data samt elektroniska identiteter som IP-nummer. Behandling av personuppgifter omfattar all hantering av sådana uppgifter, inklusive insamling, registrering, bearbetning och lagring."
                    }
                  </p>
                </div>
              </section>
              <section
                className={"legal-view__section"}
                aria-labelledby={"privacy-subheading-2"}
              >
                <span className={"legal-view__number"} aria-hidden={"true"}>
                  {"02"}
                </span>
                <div>
                  <h2 id={"privacy-subheading-2"}>
                    {"Insamling av personlig information"}
                  </h2>
                  <p>
                    {
                      "Vi samlar in personlig information när du frivilligt lämnar den till oss genom vårt kontaktformulär, via telefon eller e-post. Denna information kan inkludera ditt namn, din e-postadress, telefonnummer och annan relevant kontaktinformation. Vi kan även komma att samla in information från tredje part, exempelvis ägarinformation från Lantmäteriet eller kompletterande adressuppgifter från Eniro."
                    }
                  </p>
                </div>
              </section>
              <section
                className={"legal-view__section"}
                aria-labelledby={"privacy-subheading-3"}
              >
                <span className={"legal-view__number"} aria-hidden={"true"}>
                  {"03"}
                </span>
                <div>
                  <h2 id={"privacy-subheading-3"}>
                    {"Användning av personlig information"}
                  </h2>
                  <p>
                    {
                      "Vi använder den personliga informationen vi samlar in för att tillhandahålla våra tjänster och uppfylla våra åtaganden gentemot dig som kund. Det kan inkludera att kontakta dig angående bostäder som matchar dina önskemål, arrangera visningar, förmedla köp- och försäljningsavtal samt andra administrativa ändamål."
                    }
                  </p>
                </div>
              </section>
              <section
                className={"legal-view__section"}
                aria-labelledby={"privacy-subheading-4"}
              >
                <span className={"legal-view__number"} aria-hidden={"true"}>
                  {"04"}
                </span>
                <div>
                  <h2 id={"privacy-subheading-4"}>
                    {"Delning av personlig information"}
                  </h2>
                  <p>
                    {
                      "Vi delar endast din personliga information med tredje parter när det är nödvändigt för att tillhandahålla våra tjänster eller om det krävs enligt lag. Vi kommer aldrig att sälja eller hyra ut din personliga information till någon annan part för marknadsföringsändamål."
                    }
                  </p>
                </div>
              </section>
              <section
                className={"legal-view__section"}
                aria-labelledby={"privacy-subheading-5"}
              >
                <span className={"legal-view__number"} aria-hidden={"true"}>
                  {"05"}
                </span>
                <div>
                  <h2 id={"privacy-subheading-5"}>
                    {"Säkerhet för personlig information"}
                  </h2>
                  <p>
                    {
                      "Vi vidtar lämpliga säkerhetsåtgärder för att skydda din personliga information mot förlust, missbruk, obehörig åtkomst eller avslöjande. Endast auktoriserade medarbetare som behöver informationen för att utföra särskilda arbetsuppgifter har tillgång till den."
                    }
                  </p>
                </div>
              </section>
              <section
                className={"legal-view__section"}
                aria-labelledby={"privacy-subheading-6"}
              >
                <span className={"legal-view__number"} aria-hidden={"true"}>
                  {"06"}
                </span>
                <div>
                  <h2 id={"privacy-subheading-6"}>
                    {"Åtkomst till din personliga information"}
                  </h2>
                  <p>
                    {
                      "Du har rätt att begära åtkomst till den personliga information vi har om dig, samt att begära att felaktig information korrigeras eller raderas. Kontakta oss om du vill utöva dina rättigheter enligt GDPR."
                    }
                  </p>
                </div>
              </section>
              <section
                className={"legal-view__section"}
                aria-labelledby={"privacy-subheading-7"}
              >
                <span className={"legal-view__number"} aria-hidden={"true"}>
                  {"07"}
                </span>
                <div>
                  <h2 id={"privacy-subheading-7"}>
                    {"Ändringar i integritetspolicyn"}
                  </h2>
                  <p>
                    {
                      "Vi förbehåller oss rätten att uppdatera och ändra denna integritetspolicy. Eventuella ändringar kommer att publiceras på vår webbplats. Vi rekommenderar att du regelbundet granskar integritetspolicyn för att hålla dig informerad om eventuella förändringar."
                    }
                  </p>
                </div>
              </section>
              <section
                className={"legal-view__section legal-view__section--last"}
                aria-labelledby={"privacy-subheading-8"}
              >
                <span className={"legal-view__number"} aria-hidden={"true"}>
                  {"08"}
                </span>
                <div>
                  <h2 id={"privacy-subheading-8"}>{"Kontakta oss"}</h2>
                  <p>
                    {
                      "Om du har frågor eller funderingar kring vår integritetspolicy eller vår behandling av din personliga information är du välkommen att kontakta oss. Vi är här för att hjälpa till och ge dig den information du behöver."
                    }
                  </p>
                  <address className={"legal-view__address"}>
                    {
                      "Central Fastighetsförmedling Sverige AB, org. nr. 559469-1684"
                    }
                    <br />
                    {"Postadress: Maskinkajen 13, 417 64 Göteborg"}
                    <br />
                    {"E-post: "}
                    <a href={"mailto:info@centralfast.se"}>
                      {"info@centralfast.se"}
                    </a>
                  </address>
                </div>
              </section>
            </div>
            <Link className={"legal-view__back"} href={"/"}>
              <span aria-hidden={"true"}>{"←"}</span>
              {" Tillbaka till startsidan"}
            </Link>
          </div>
          <aside
            className={"legal-view__aside"}
            aria-label={"Relaterad information"}
          >
            <span
              className={"legal-view__aside-line"}
              aria-hidden={"true"}
            ></span>
            <p>{"RELATERAD INFORMATION"}</p>
            <Link href={"/cookies"}>
              {"Läs om cookies "}
              <span aria-hidden={"true"}>{"↗"}</span>
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
