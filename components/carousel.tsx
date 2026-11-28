"use client";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";
export function Carousel({
  children,
  variant,
}: {
  children: ReactNode;
  variant: "catalog" | "sold";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const [index, setIndex] = useState(0);
  const [maximum, setMaximum] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = Children.count(children);
  const catalog = variant === "catalog";
  function layout(next = position.current) {
    const track = ref.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (!cards.length) return;
    const offset = (i: number) => cards[i].offsetLeft - cards[0].offsetLeft;
    const maxOffset = Math.max(
      0,
      offset(cards.length - 1) + cards.at(-1)!.offsetWidth - track.clientWidth,
    );
    let max = 0;
    while (max < cards.length - 1 && offset(max + 1) <= maxOffset + 1) max++;
    const selected = Math.max(0, Math.min(next, max));
    track.style.transform = `translate3d(-${offset(selected)}px,0,0)`;
    position.current = selected;
    setIndex(selected);
    setMaximum(max);
  }
  useEffect(() => {
    const resize = () => layout();
    resize();
    const observer = new ResizeObserver(resize);
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [count, variant]);
  function move(delta: number) {
    layout(
      delta > 0 && position.current >= maximum ? 0 : position.current + delta,
    );
  }
  function arrow(previous: boolean) {
    const path = previous ? "M20 12H4m7-7-7 7 7 7" : "M4 12h16m-7-7 7 7-7 7";
    return (
      <button
        type="button"
        className={
          catalog
            ? `catalog-sold-selection__arrow catalog-sold-selection__arrow--${previous ? "prev" : "next"}`
            : `sold-homes__next-floating${previous ? " sold-homes__previous-floating" : ""}`
        }
        hidden={previous ? index === 0 : maximum === 0}
        onClick={() => move(previous ? -1 : 1)}
        aria-label={previous ? "Föregående bostad" : "Nästa bostad"}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d={path} />
        </svg>
        <svg
          className={
            catalog
              ? "catalog-sold-selection__arrow-glow"
              : "sold-homes__arrow-glow"
          }
          aria-hidden="true"
          viewBox="0 0 24 24"
        >
          <path d={path} />
        </svg>
      </button>
    );
  }
  return (
    <div
      className={
        catalog ? "catalog-sold-selection__carousel" : "sold-homes__viewport"
      }
    >
      <div
        className={`${catalog ? "catalog-sold-selection__track" : "sold-homes__track"} central-compositor-track`}
        id={catalog ? "catalog-sold-track" : "sold-track"}
        ref={ref}
        tabIndex={0}
        role="region"
        aria-roledescription="karusell"
        aria-label="Sålda bostäder"
        onKeyDown={(e) => {
          if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (start) {
            const dx = e.changedTouches[0].clientX - start.x,
              dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2)
              move(dx < 0 ? 1 : -1);
          }
        }}
      >
        {children}
      </div>
      {arrow(true)}
      {arrow(false)}
    </div>
  );
}
