import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={"footer"} id={"kontakt"}>
      <div className={"container footer__inner"}>
        <div className={"footer__intro"}>
          <a
            aria-label={"Tillbaka till toppen"}
            className={"logo"}
            href={"#top"}
          >
            <img
              alt={"Central Fastighetsförmedling"}
              src={"/reference/3b3bfb1c1474b96a.png"}
              loading={"lazy"}
            />
          </a>
          <p>{"Vi är centrala i din bostadsaffär."}</p>
        </div>
        <div className={"footer__contact"}>
          <h3>{"Kontakt"}</h3>
          <a href={"tel:+4631108813"}>{"031-10 88 13"}</a>
          <br />
          <a href={"mailto:info@centralfast.se"}>{"info@centralfast.se"}</a>
          <br />
          <address>
            {"Maskinkajen 13"}
            <br />
            {"417 64 Göteborg"}
          </address>
        </div>
        <div id={"footer-central"} className={"footer__nav"}>
          <h3>{"Central"}</h3>
          <a href={"/#salja"}>{"Sälja"}</a>
          <br />
          <Link href={"/bostader"}>{"Bostäder"}</Link>
          <br />
          <Link href={"/bostadsguiden"}>{"Bostadsguiden"}</Link>
          <br />
          <Link href={"/karriar"}>{"Karriär"}</Link>
          <br />
          <Link href={"/kontakt"}>{"Kontakt"}</Link>
        </div>
      </div>
      <div className={"container footer__bottom"}>
        <span className={"footer__legal-links"}>
          {"© Central Fastighetsförmedling "}
          <span aria-hidden={"true"}>{"·"}</span>
          <Link href={"/cookies"}>{"Cookies"}</Link>
          <span aria-hidden={"true"}>{"·"}</span>
          <Link href={"/integritetspolicy"}>{"Integritetspolicy"}</Link>
        </span>
        <a
          className={"footer-instagram"}
          href={"https://www.instagram.com/centralfast.se/"}
          rel={"noopener noreferrer"}
          target={"_blank"}
          aria-label={"Följ oss på Instagram"}
        >
          <span>{"Följ oss"}</span>
          <svg
            aria-hidden={"true"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
          >
            <rect x={"2.5"} y={"2.5"} width={19} height={19} rx={"5.2"}></rect>
            <circle cx={"12"} cy={"12"} r={"4.1"}></circle>
            <circle
              cx={"17.8"}
              cy={"6.4"}
              r={"1"}
              fill={"currentColor"}
              stroke={"none"}
            ></circle>
          </svg>
        </a>
      </div>
    </footer>
  );
}
