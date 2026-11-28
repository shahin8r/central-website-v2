// The reference's entrance animations, scoped to the currently mounted Next page.
// Content remains visible when JavaScript or reduced-motion animations are disabled.
export function setupReferenceMotion() {
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  )
    return () => {};
  const observers: IntersectionObserver[] = [];
  const targets: HTMLElement[] = [];
  const roots: [HTMLElement, string][] = [];
  const observe = (
    elements: HTMLElement[],
    visible: string,
    margin: string,
    threshold: number,
  ) => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(visible);
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: margin, threshold },
    );
    observers.push(observer);
    elements.forEach((el) => {
      targets.push(el);
      if (el.classList.contains(visible)) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight * 0.83 && rect.bottom > 0)
        el.classList.add(visible);
      else observer.observe(el);
    });
  };
  type Group = [string, number, string?, number?];
  function groups(root: ParentNode, definitions: Group[], prefix: string) {
    const elements: HTMLElement[] = [];
    definitions.forEach(([selector, delay, kind, interval]) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.classList.add(`${prefix}-item`);
        if (kind === "photo") el.classList.add(`${prefix}-photo`);
        el.style.setProperty(
          `--${prefix}-delay`,
          `${delay + (interval ? i * interval : 0)}ms`,
        );
        elements.push(el);
      });
    });
    return elements;
  }
  const layouts: Record<string, Group[]> = {
    "career-view": [
      [".career-visual", 0, "photo"],
      [".career-hero-copy h1", 80],
      [".career-lead", 150],
      [".career-signal-item", 190, "", 125],
      [".career-link", 200],
      [".career-about-head > div", 0],
      [".career-about-head > p", 105],
      [".career-principle", 0, "", 145],
      [".career-apply-inner > div:first-child", 0],
      [".career-apply-content", 160],
    ],
    "contact-view": [
      [".contact-top-grid > div:first-child", 0],
      [".contact-intro-actions", 150],
      [".contact-method", 0, "", 135],
      [".contact-section-head > div", 0],
      [".contact-section-head > p", 120],
      [".contact-person", 0, "", 160],
      [".contact-lower-grid > div:first-child", 0],
      [".contact-form-card", 150],
      [".contact-end-inner > h2", 0],
    ],
  };
  for (const [id, definitions] of Object.entries(layouts)) {
    const root = document.getElementById(id);
    if (!root) continue;
    const elements = groups(root, definitions, "page-scroll");
    root.classList.add("page-scroll-ready");
    roots.push([root, "page-scroll-ready"]);
    observe(elements, "page-scroll-visible", "0px 0px -7% 0px", 0.055);
  }
  const guide = document.getElementById("guide-view");
  if (guide) {
    const definitions: Group[] = [
      [".guide-section--seller .guide-section-head", 0],
      [".guide-section--seller .guide-stage-panel", 125],
      [".guide-section--buyer .guide-section-head", 0],
      [".guide-section--buyer .guide-stage-panel", 125],
      [".guide-cta-card > div:first-child", 0],
      [".guide-cta-card > div:last-child", 110],
    ];
    const elements = groups(guide, definitions, "guide-scroll");
    guide.classList.add("guide-scroll-ready");
    roots.push([guide, "guide-scroll-ready"]);
    observe(elements, "guide-scroll-visible", "0px 0px -8% 0px", 0.035);
    const steps = Array.from(
      guide.querySelectorAll<HTMLElement>(".guide-steps"),
    );
    steps.forEach((group) =>
      group
        .querySelectorAll<HTMLElement>(".guide-step")
        .forEach((step, i) =>
          step.style.setProperty("--guide-piano-index", String(i)),
        ),
    );
    observe(steps, "guide-piano-active", "0px 0px -7% 0px", 0.12);
  }
  const main = document.querySelector("#home-view,#catalog-view");
  if (main) {
    const elements: HTMLElement[] = [];
    const add = (selector: string, kind: string, columns = 1, delay = 0) =>
      main.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.classList.add("motion-reveal", `motion-${kind}`);
        el.style.setProperty("--motion-delay", `${(i % columns) * delay}ms`);
        if (
          (el.matches(".sold-home") && i >= 3) ||
          el.closest(".catalog-sold-selection__track")
        )
          el.classList.add("motion-in");
        elements.push(el);
      });
    add(
      ".homes__top,.sold-homes__head,.underhand__text,.sell__intro,.method__content,.bank-partner__copy,.catalog-hero__copy,.catalog-offers__top,.catalog-bottom__inner",
      "title",
    );
    add(".method__photo,.bank-partner__identity", "photo");
    add(".property,.sold-home", "card", 3, 220);
    add(".catalog-card", "card", 2, 250);
    add(".benefit", "card", 3, 135);
    document.documentElement.classList.add("motion-enabled");
    roots.push([document.documentElement, "motion-enabled"]);
    observe(elements, "motion-in", "0px 0px -15% 0px", 0.025);
    const sold = document.getElementById("salda-bostader");
    if (sold) observe([sold], "motion-section-in", "0px 0px -13% 0px", 0.05);
  }
  return () => {
    observers.forEach((observer) => observer.disconnect());
    roots.forEach(([root, className]) => root.classList.remove(className));
    // Never leave elements hidden when route transitions interrupt an entrance.
    targets.forEach((el) =>
      el.classList.add(
        "motion-in",
        "page-scroll-visible",
        "guide-scroll-visible",
      ),
    );
  };
}
