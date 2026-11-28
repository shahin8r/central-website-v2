"use client";
import { useEffect, useRef, type ReactNode } from "react";
export function Modal({
  children,
  onClose,
  className = "",
  label,
  variant = "default",
}: {
  children: ReactNode;
  onClose: () => void;
  className?: string;
  label: string;
  variant?: "default" | "booking" | "gallery" | "floorplan";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prior = document.activeElement as HTMLElement;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current
      ?.querySelector<HTMLElement>("button,input,select,textarea,a[href]")
      ?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const items = Array.from(
          ref.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),a[href],[tabindex="0"]',
          ) ?? [],
        ).filter((el) => el.getClientRects().length > 0);
        const first = items[0],
          last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = previous;
      prior?.focus();
    };
  }, [onClose]);
  return (
    <div
      className={
        variant === "booking"
          ? "booking-overlay"
          : variant === "floorplan"
            ? "detail-floorplan-modal"
            : "overlay show"
      }
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        id={variant === "gallery" ? "detail-lightbox" : undefined}
        className={`${variant === "booking" ? "booking-modal" : variant === "gallery" ? "" : variant === "floorplan" ? "detail-floorplan-dialog" : "dialog"} ${className}`}
        onMouseDown={(e) => {
          if (variant === "gallery" && e.target === e.currentTarget) onClose();
        }}
      >
        {variant === "gallery" || variant === "floorplan" ? (
          <div
            className={
              variant === "gallery"
                ? "detail-lightbox-top"
                : "detail-floorplan-head"
            }
          >
            {variant === "gallery" ? (
              <span>{label}</span>
            ) : (
              <div>
                <span className="detail-floorplan-kicker">
                  BOSTADENS PLANLÖSNING
                </span>
                <h2>Planritning</h2>
              </div>
            )}
            <button
              className={
                variant === "gallery"
                  ? "detail-lightbox-close"
                  : "detail-floorplan-close"
              }
              aria-label="Stäng"
              onClick={onClose}
            >
              ×
            </button>
          </div>
        ) : (
          <button
            className={variant === "booking" ? "booking-x" : "close"}
            aria-label="Stäng"
            onClick={onClose}
          >
            ×
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
