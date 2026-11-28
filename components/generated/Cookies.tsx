import React from "react";
import Link from "next/link";

export default function Cookies() {
  return (
    <main
      className={"legal-view"}
      id={"cookies-view"}
      aria-labelledby={"cookies-title"}
    >
      <div className={"legal-view__inner"}>
        <p className={"legal-view__eyebrow"}>{"INFORMATION & INTEGRITET"}</p>
        <h1 className={"serif"} id={"cookies-title"}>
          {"Cookies."}
        </h1>
        <div className={"legal-view__content"}>
          <div className={"legal-view__copy legal-view__copy--cookie"}>
            <p>
              {
                "Vi vill informera dig om att vi använder cookies på vår webbplats för att förbättra din användarupplevelse och för att samla in relevant statistik. Cookies är små textfiler som sparas på din enhet när du besöker en webbplats. Dessa cookies gör det möjligt för oss att anpassa vår webbplats efter dina preferenser och behov samt att analysera hur webbplatsen används."
              }
            </p>
            <p>
              {
                "Enligt lag är vi skyldiga att informera dig om vår användning av cookies och be om ditt samtycke innan vi placerar icke-nödvändiga cookies på din enhet. Nödvändiga cookies som är avgörande för att webbplatsen ska fungera korrekt kräver inte ditt samtycke."
              }
            </p>
            <p>
              {
                "Genom att fortsätta använda vår webbplats godkänner du vår användning av cookies i enlighet med "
              }
              <Link href={"/integritetspolicy"}>{"vår integritetspolicy"}</Link>
              {" och cookie-policy."}
            </p>
            <Link className={"legal-view__back"} href={"/"}>
              <span aria-hidden={"true"}>{"←"}</span>
              {" Tillbaka till startsidan"}
            </Link>
          </div>
          <aside
            className={"legal-view__aside"}
            aria-label={"Mer om integritet"}
          >
            <span
              className={"legal-view__aside-line"}
              aria-hidden={"true"}
            ></span>
            <p>{"PERSONUPPGIFTER"}</p>
            <Link href={"/integritetspolicy"}>
              {"Läs vår integritetspolicy "}
              <span aria-hidden={"true"}>{"↗"}</span>
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
