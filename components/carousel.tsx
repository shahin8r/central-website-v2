"use client";
import { useRef, useState, type ReactNode } from "react";
export function Carousel({
  children,
  variant,
}: {
  children: ReactNode;
  variant: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  function move(delta: number) {
    const track = ref.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (!cards.length) return;
    const visible =
      window.innerWidth <= 620 ? 1 : variant === "catalog" ? 2 : 3;
    const max = Math.max(0, cards.length - visible);
    const next =
      delta > 0 ? (index >= max ? 0 : index + 1) : Math.max(0, index - 1);
    track.style.transform = `translate3d(-${cards[next].offsetLeft - cards[0].offsetLeft}px,0,0)`;
    setIndex(next);
  }
  return (
    <div className="sold-carousel">
      <div className="sold-homes__viewport">
        <div
          className="sold-homes__track central-compositor-track"
          ref={ref}
          tabIndex={0}
          aria-label="Sålda bostäder"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              move(1);
            }
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              move(-1);
            }
          }}
          onTouchStart={(e) => {
            touch.current = {
              x: e.touches[0].clientX,
              y: e.touches[0].clientY,
            };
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
      </div>
      <button
        className="sold-homes__next-floating sold-homes__previous-floating"
        hidden={index === 0}
        onClick={() => move(-1)}
        aria-label="Föregående bostad"
      >
        ‹
      </button>
      <button
        className="sold-homes__next-floating"
        onClick={() => move(1)}
        aria-label="Nästa bostad"
      >
        ›
      </button>
    </div>
  );
}
