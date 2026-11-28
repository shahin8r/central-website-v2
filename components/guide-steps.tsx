"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { sellerSteps, buyerSteps } from "@/lib/guide";
type Mode = "seller" | "buyer";
const Context = createContext({
  seller: 0,
  buyer: 0,
  set: (_mode: Mode, _index: number) => {},
});
export function GuideProvider({ children }: { children: ReactNode }) {
  const [seller, setSeller] = useState(0),
    [buyer, setBuyer] = useState(0);
  return (
    <Context.Provider
      value={{
        seller,
        buyer,
        set: (m, i) => {
          (m === "seller" ? setSeller : setBuyer)(i);
          if (
            matchMedia(
              "(max-width:620px), (orientation:landscape) and (min-width:621px) and (max-width:1020px) and (max-height:500px)",
            ).matches
          )
            requestAnimationFrame(() =>
              document
                .querySelector(`#guide-${m} .guide-stage-panel`)
                ?.scrollIntoView({
                  behavior: matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "instant"
                    : "smooth",
                  block: "start",
                }),
            );
        },
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function GuideSteps({ mode }: { mode: Mode }) {
  const state = useContext(Context);
  const steps = mode === "seller" ? sellerSteps : buyerSteps;
  return (
    <>
      {steps.map((s, i) => (
        <button
          type="button"
          key={s.title}
          className={`guide-step${state[mode] === i ? " is-active" : ""}`}
          aria-pressed={state[mode] === i}
          onClick={() => state.set(mode, i)}
        >
          <div className="guide-step-top">
            <span className="guide-step-num">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
          <span className="guide-step-title">{s.title}</span>
          <span className="guide-step-text">{s.teaser}</span>
        </button>
      ))}
    </>
  );
}
export function GuideValue({ mode, field }: { mode: Mode; field: string }) {
  const state = useContext(Context);
  const i = state[mode];
  const s = sellerSteps[i],
    b = buyerSteps[i];
  if (field === "step") return <>Steg {i + 1}</>;
  if (field === "list")
    return (
      <>
        {(mode === "seller" ? s.bullets : b.checks).map((t) => (
          <li key={t}>{t}</li>
        ))}
      </>
    );
  if (field === "note")
    return <>{mode === "seller" ? s.note : b.advice[0][1]}</>;
  return <>{(mode === "seller" ? s : b)[field as "title" | "copy"]}</>;
}
