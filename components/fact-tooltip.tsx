"use client";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** Shared tooltip for the overview and fact rows: hover, keyboard focus and tap. */
export function FactTooltip({
  label,
  text,
  children,
  overview = false,
}: {
  label: string;
  text: string;
  children?: ReactNode;
  overview?: boolean;
}) {
  const id = useId();
  const root = useRef<HTMLSpanElement>(null);
  const popup = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = !dismissed && (pinned || hovered || focused);
  const close = () => {
    setPinned(false);
    setHovered(false);
    setFocused(false);
    setDismissed(true);
  };

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const other = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== id) close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    document.addEventListener("central:tooltip-open", other);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
      document.removeEventListener("central:tooltip-open", other);
    };
  }, [id]);
  useEffect(() => {
    if (open)
      document.dispatchEvent(
        new CustomEvent("central:tooltip-open", { detail: id }),
      );
  }, [open, id]);
  useLayoutEffect(() => {
    if (!open) return;
    function position() {
      const el = popup.current,
        button = root.current?.querySelector("button");
      if (!el || !button) return;
      el.style.left = "0px";
      el.style.top = "calc(100% + 10px)";
      el.style.bottom = "auto";
      el.dataset.placement = "below";
      const box = el.getBoundingClientRect();
      const shift = Math.max(
        12 - box.left,
        Math.min(0, innerWidth - 12 - box.right),
      );
      el.style.left = `${shift}px`;
      const anchor = button.getBoundingClientRect();
      el.style.setProperty(
        "--tooltip-arrow-left",
        `${Math.max(6, Math.min(box.width - 18, anchor.left + anchor.width / 2 - box.left - shift - 6))}px`,
      );
      if (box.bottom > innerHeight - 12 && anchor.top > box.height + 22) {
        el.style.top = "auto";
        el.style.bottom = "calc(100% + 10px)";
        el.dataset.placement = "above";
      }
    }
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [open]);

  return (
    <span
      ref={root}
      className={`${overview ? "detail-fact-info" : "detail-info-trigger"}${open ? " info-tap-open" : ""}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setHovered(true);
          setDismissed(false);
        }
      }}
      onPointerLeave={() => setHovered(false)}
    >
      {children}
      <button
        type="button"
        className="detail-info-button"
        aria-label={
          {
            Månadsavgift: "Visa information om månadsavgiften",
            Boarea: "Visa information om areakälla",
            "Indirekt nettoskuldsättning":
              "Vad betyder indirekt nettoskuldsättning?",
          }[label] || `Information om ${label}`
        }
        aria-controls={id}
        aria-describedby={open ? id : undefined}
        aria-expanded={open}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) {
            setFocused(true);
            setDismissed(false);
          }
        }}
        onBlur={(event) => {
          if (!root.current?.contains(event.relatedTarget as Node | null))
            close();
        }}
        onClick={() => {
          if (pinned) close();
          else {
            setPinned(true);
            setDismissed(false);
          }
        }}
      >
        i
      </button>
      <span
        ref={popup}
        id={id}
        className="detail-info-popup"
        role="tooltip"
        hidden={!open}
      >
        <span className="detail-tooltip-copy">{text}</span>
      </span>
    </span>
  );
}
