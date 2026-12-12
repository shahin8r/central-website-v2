"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { setupReferenceMotion } from "./reference-motion";
import { Modal } from "./modal";
import { EnquiryForm } from "./forms";
type Kind = "valuation" | "sell" | "underhand";
export function SiteBehaviour() {
  const pathname = usePathname();
  const [modal, setModal] = useState<Kind | null>(null);
  const [cookies, setCookies] = useState(false);
  const close = useCallback(() => setModal(null), []);
  useEffect(() => setupReferenceMotion(), [pathname]);
  useEffect(() => {
    let dismissed = false;
    try {
      dismissed =
        localStorage.getItem("centralfast-cookie-notice-dismissed") === "1";
    } catch {}
    if (dismissed) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setCookies(true));
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, []);
  useEffect(() => {
    const classes = [
      "catalog-active",
      "detail-active",
      "career-active",
      "guide-active",
      "contact-active",
      "legal-active",
    ];
    const active =
      pathname === "/bostader"
        ? classes[0]
        : pathname.startsWith("/bostader/")
          ? classes[1]
          : pathname === "/karriar"
            ? classes[2]
            : pathname === "/bostadsguiden"
              ? classes[3]
              : pathname.startsWith("/kontakt") ||
                  pathname.startsWith("/maklare")
                ? classes[4]
                : pathname === "/cookies" || pathname === "/integritetspolicy"
                  ? classes[5]
                  : "";
    document.body.classList.remove(...classes);
    if (active) document.body.classList.add(active);
    setModal(null);
    const header = document.querySelector<HTMLElement>(".header");
    const update = () => {
      const notice = document.getElementById("central-cookie-notice");
      const buttons = document.querySelector<HTMLElement>(".hero__actions");
      const hero = document.querySelector(".hero");
      if (notice && (!buttons || !hero)) {
        notice.classList.remove("central-cookie-notice--hero-aligned");
        notice.style.removeProperty("--central-cookie-mobile-width");
        notice.style.removeProperty("--central-cookie-mobile-center");
      }
      if (notice && buttons && hero) {
        const rect = buttons.getBoundingClientRect();
        const actionButtons = buttons.querySelectorAll<HTMLElement>(".btn");
        const first = actionButtons[0]?.getBoundingClientRect() ?? rect;
        const last =
          actionButtons[actionButtons.length - 1]?.getBoundingClientRect() ??
          rect;
        const heroRect = hero.getBoundingClientRect();
        const visible =
          innerWidth > 820 &&
          actionButtons.length >= 2 &&
          heroRect.bottom > 0 &&
          heroRect.top < innerHeight &&
          first.width > 0 &&
          last.width > 0 &&
          first.bottom + 16 < innerHeight &&
          last.right - first.left > 0;
        notice.classList.toggle("central-cookie-notice--hero-aligned", visible);
        if (visible) {
          notice.style.setProperty(
            "--central-cookie-desktop-left",
            `${first.left - 2}px`,
          );
          notice.style.setProperty(
            "--central-cookie-desktop-top",
            `${first.bottom + 16}px`,
          );
          notice.style.setProperty(
            "--central-cookie-desktop-width",
            `${last.right - first.left + 2}px`,
          );
        }
        if (innerWidth > 620 || rect.width <= 0 || rect.height <= 0) {
          notice.style.removeProperty("--central-cookie-mobile-width");
          notice.style.removeProperty("--central-cookie-mobile-center");
        }
        if (innerWidth <= 620 && rect.width > 0 && rect.height > 0) {
          notice.style.setProperty(
            "--central-cookie-mobile-width",
            `${rect.width}px`,
          );
          notice.style.setProperty(
            "--central-cookie-mobile-center",
            `${rect.left + rect.width / 2}px`,
          );
        }
      }
      const ratio = Math.min(1, Math.max(0, scrollY / 180));
      header?.style.setProperty("--nav-progress", String(1 - (1 - ratio) ** 3));
      header?.classList.toggle("is-scrolled", ratio >= 1);
    };
    const alignFooter = () => {
      const footer = document.querySelector<HTMLElement>(
        ".footer__inner > .footer__contact",
      );
      const guideLink = document.querySelector<HTMLElement>(
        '.desktop-nav a[href="/bostadsguiden"]',
      );
      if (footer && guideLink) {
        footer.style.transform = "none";
        if (innerWidth > 820)
          footer.style.transform = `translateX(${Math.round((guideLink.getBoundingClientRect().left - footer.getBoundingClientRect().left) * 2) / 2}px)`;
      }
    };
    alignFooter();
    document.fonts?.addEventListener("loadingdone", alignFooter);
    window.addEventListener("resize", alignFooter);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document
      .querySelectorAll<HTMLAnchorElement>(".desktop-nav a,.mobile-nav a")
      .forEach((a) => {
        const selected = a.pathname === pathname && !a.hash;
        a.classList.toggle("active", selected);
        if (selected) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
    const nav = document.getElementById("mobile-nav"),
      toggle = document.querySelector(".mobile-toggle");
    const closeNav = () => {
      nav?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
      toggle?.setAttribute("aria-label", "Öppna meny");
    };
    closeNav();
    const navKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && nav?.classList.contains("open")) {
        closeNav();
        (toggle as HTMLElement)?.focus();
      }
    };
    document.addEventListener("keydown", navKey);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in", "motion-in", "page-scroll-visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.03 },
    );
    document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
    const methods = [
      ...document.querySelectorAll<HTMLElement>("[data-method-step]"),
    ];
    const methodData = [
      [
        "01",
        "En personlig plan för din bostad",
        "Vi skapar en strategi som lyfter din bostads unika kvaliteter och når rätt köpare.",
      ],
      [
        "02",
        "En presentation som lyfter hemmet",
        "Med rätt foto, tonalitet och presentation får bostaden en starkare helhet och större genomslag.",
      ],
      [
        "03",
        "Trygg rådgivning hela vägen",
        "Du får stöd i varje steg – från första samtalet till budgivning, kontrakt och tillträde.",
      ],
    ];
    function click(e: MouseEvent) {
      const target = e.target as Element;
      const trigger = target.closest<HTMLElement>("[data-modal]");
      if (trigger) {
        const kind = trigger.dataset.modal;
        setModal(kind === "underhand" ? "underhand" : "valuation");
      }
      if (target.closest(".mobile-toggle")) {
        const open = nav?.classList.toggle("open");
        toggle?.setAttribute("aria-expanded", String(open));
        toggle?.setAttribute("aria-label", open ? "Stäng meny" : "Öppna meny");
      }
      if (target.closest(".mobile-nav a,.mobile-nav button")) closeNav();
      const step = target.closest<HTMLElement>("[data-method-step]");
      if (step) {
        const i = methods.indexOf(step);
        methods.forEach((el, k) => {
          el.classList.toggle("is-active", k === i);
          el.setAttribute("aria-expanded", String(k === i));
        });
        ["method-card-num", "method-card-title", "method-card-text"].forEach(
          (id, k) => {
            const el = document.getElementById(id);
            if (el) el.textContent = methodData[i]?.[k] || "";
          },
        );
      }
      const scroll = target.closest<HTMLElement>("[data-scroll-target]");
      if (scroll) {
        document
          .getElementById(scroll.dataset.scrollTarget || "")
          ?.scrollIntoView({ behavior: "smooth" });
        document
          .querySelectorAll("[data-scroll-target]")
          .forEach((el) => el.classList.toggle("is-active", el === scroll));
      }
      if (target.closest(".contact-team-jump"))
        document
          .querySelector(".contact-team")
          ?.scrollIntoView({ behavior: "smooth" });
      if (target.closest(".contact-reviews-jump"))
        document
          .querySelector(".contact-end")
          ?.scrollIntoView({ behavior: "smooth" });
      if (target.closest("#career-explore"))
        document
          .getElementById("career-about")
          ?.scrollIntoView({ behavior: "smooth" });
      const career = target.closest(".career-signal-item");
      if (career && target.closest(".career-signal-head")) {
        document.querySelectorAll(".career-signal-item").forEach((item) => {
          const active = item === career;
          item.classList.toggle("is-active", active);
          item
            .querySelector("button")
            ?.setAttribute("aria-pressed", String(active));
          const panel = item.querySelector<HTMLElement>(".career-signal-panel");
          if (panel) panel.hidden = !active;
        });
        [
          [".career-floating-num", ".career-signal-num"],
          [".career-floating-title", ".career-signal-title"],
          [".career-floating-text", ".career-signal-panel p"],
        ].forEach(([dest, source]) => {
          const element = document.querySelector(dest);
          if (element)
            element.textContent =
              career.querySelector(source)?.textContent || "";
        });
      }
      if (target.closest("#browse-homes"))
        document
          .getElementById("catalog-offers")
          ?.scrollIntoView({ behavior: "smooth" });
      if (target.closest("[data-sell-inquiry],#quick-sell")) setModal("sell");
    }
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("resize", alignFooter);
      document.fonts?.removeEventListener("loadingdone", alignFooter);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", navKey);
      observer.disconnect();
    };
  }, [pathname, cookies]);
  return (
    <>
      {modal && (
        <Modal
          label={modal === "underhand" ? "Underhand" : "Kontakta oss"}
          onClose={close}
        >
          <EnquiryForm kind={modal} onClose={close} />
        </Modal>
      )}
      <QuickWidget onSelect={setModal} />
      <section
        id="central-cookie-notice"
        className={`central-cookie-notice${cookies ? " is-visible" : ""}`}
        aria-label="Information om cookies"
        aria-hidden={!cookies}
      >
        <p className="central-cookie-notice__message">
          Vi använder cookies för att anpassa och förbättra
          användarupplevelsen på vår hemsida.{" "}
          <a href="/cookies">Mer info.</a>
        </p>
        <button
          id="central-cookie-notice-ok"
          type="button"
          className="central-cookie-notice__ok"
          onClick={() => {
            try {
              localStorage.setItem(
                "centralfast-cookie-notice-dismissed",
                "1",
              );
            } catch {}
            setCookies(false);
          }}
        >
          OK
        </button>
      </section>
    </>
  );
}
function QuickWidget({ onSelect }: { onSelect: (kind: Kind) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    root.current
      ?.querySelector<HTMLButtonElement>(".quick-panel__close")
      ?.focus();
    const click = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <div className="quick-widget" id="quick-widget" ref={root}>
      <div
        className="quick-panel"
        id="quick-panel"
        hidden={!open}
        role="region"
        aria-label="Kontakta Central"
      >
        <div className="quick-panel__top">
          <button
            className="quick-panel__close"
            aria-label="Stäng kontaktmenyn"
            onClick={() => {
              setOpen(false);
              toggle.current?.focus();
            }}
          >
            ×
          </button>
          <h2 className="quick-panel__title">Välkommen till Central.</h2>
          <p className="quick-panel__desc">
            Vill du sälja, köpa eller värdera din bostad?
            <span style={{ display: "block" }}>Vi hjälper dig vidare.</span>
          </p>
        </div>
        <div className="quick-panel__actions">
          <button
            className="quick-action"
            onClick={() => {
              onSelect("valuation");
              setOpen(false);
            }}
          >
            Värdera min bostad <span>→</span>
          </button>
          <button
            className="quick-action"
            onClick={() => {
              onSelect("sell");
              setOpen(false);
            }}
          >
            Jag vill sälja bostad <span>→</span>
          </button>
          <a className="quick-action" href="/bostader">
            Jag söker bostad <span>→</span>
          </a>
        </div>
        <div className="quick-panel__footer">
          <a href="/kontakt">Kontakta oss</a>
        </div>
      </div>
      <button
        className="quick-toggle"
        id="quick-toggle"
        aria-controls="quick-panel"
        ref={toggle}
        aria-label={
          open ? "Stäng Centrals kontaktmeny" : "Öppna Centrals kontaktmeny"
        }
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span aria-hidden="true">C</span>
        <span className="quick-toggle__badge" aria-hidden="true">
          1
        </span>
      </button>
    </div>
  );
}
