import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header className={"header"} id={"top"}>
      <div className={"header__inner"}>
        <a
          aria-label={"Central Fastighetsförmedling – till startsidan"}
          className={"logo"}
          href={"/"}
        >
          <img
            alt={"Central Fastighetsförmedling"}
            height={71}
            src={"/reference/3b3bfb1c1474b96a.png"}
            width={250}
            loading={"lazy"}
          />
        </a>
        <nav aria-label={"Huvudnavigation"} className={"desktop-nav"}>
          <Link href={"/"}>{"Sälja"}</Link>
          <Link href={"/bostader"}>{"Bostäder"}</Link>
          <Link href={"/bostadsguiden"}>{"Bostadsguiden"}</Link>
          <Link href={"/karriar"}>{"Karriär"}</Link>
          <Link href={"/kontakt"}>{"Kontakt"}</Link>
        </nav>
        <button
          className={"outline-header"}
          data-modal={"valuation"}
          type={"button"}
        >
          <span>{"Värdera bostad"}</span>
        </button>
        <button
          aria-controls={"mobile-nav"}
          aria-expanded={"false"}
          aria-label={"Öppna meny"}
          className={"mobile-toggle"}
          type={"button"}
        >
          <svg
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            viewBox={"0 0 24 24"}
            aria-hidden={"true"}
          >
            <path d={"M3 6h18"}></path>
            <path d={"M3 12h18"}></path>
            <path d={"M3 18h18"}></path>
          </svg>
        </button>
      </div>
      <nav aria-label={"Mobilmeny"} className={"mobile-nav"} id={"mobile-nav"}>
        <Link href={"/"}>{"Sälja"}</Link>
        <Link href={"/bostader"}>{"Bostäder"}</Link>
        <Link href={"/bostadsguiden"}>{"Bostadsguiden"}</Link>
        <Link href={"/karriar"}>{"Karriär"}</Link>
        <Link href={"/kontakt"}>{"Kontakt"}</Link>
        <button data-modal={"valuation"} type={"button"}>
          {"Värdera bostad"}
        </button>
      </nav>
    </header>
  );
}
