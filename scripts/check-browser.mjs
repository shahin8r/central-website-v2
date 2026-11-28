import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : {}),
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  let submissions = 0;
  // All writes are intercepted; never create production leads during this check.
  await page.route("**/api/enquiry", (route) => {
    submissions++;
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true }),
    });
  });
  await page.addInitScript(() => {
    window.grecaptcha = {
      ready: (callback) => callback(),
      execute: async () => "browser-test-token",
    };
    localStorage.setItem("centralfast-cookie-notice-dismissed", "1");
  });
  await mkdir("test-results", { recursive: true });
  async function settle() {
    await page.waitForLoadState("networkidle");
    await page.evaluate(async () => {
      await document.fonts.ready;
      // Trigger the reference's once-only scroll reveals before full-page capture.
      for (
        let y = 0;
        y < document.documentElement.scrollHeight;
        y += innerHeight * 0.8
      ) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 40));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(1300);
  }
  await page.goto(base + "/bostader");
  const listing = await page
    .locator(".catalog-card a")
    .first()
    .getAttribute("href")
    .catch(() => null);
  const routes = [
    "/",
    "/bostader",
    "/kontakt",
    "/karriar",
    "/bostadsguiden",
    "/cookies",
    "/integritetspolicy",
    ...(listing ? [listing] : []),
  ];
  for (const width of [1440, 820, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of routes) {
      const response = await page.goto(base + path);
      assert.equal(response.status(), 200, `${path} must load`);
      await settle();
      assert.equal(
        await page.locator("main").count(),
        1,
        `${path} must have one main landmark`,
      );
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        ),
        false,
        `${path} must not overflow at ${width}px`,
      );
      const duplicates = await page.evaluate(() => {
        const ids = [...document.querySelectorAll("[id]")].map((el) => el.id);
        return ids.filter((id, i) => ids.indexOf(id) !== i);
      });
      assert.deepEqual(
        duplicates,
        [],
        `${path} must not contain duplicate IDs`,
      );
      await page.screenshot({
        path: `test-results/${width}-${path.slice(1).replaceAll("/", "-") || "home"}.png`,
        fullPage: true,
      });
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base + "/kontakt");
  await page.locator(".header [data-modal]").click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  for (const label of ["Namn *", "Telefonnummer *", "E-post *"]) {
    await dialog
      .getByLabel(label, { exact: true })
      .fill(
        label.startsWith("Namn")
          ? "Browser test"
          : label.startsWith("E-post")
            ? "test@example.com"
            : "0700000000",
      );
  }
  await dialog.getByRole("button", { name: "Skicka", exact: false }).click();
  await dialog
    .getByRole("heading", { name: "Tack för din förfrågan!" })
    .waitFor();
  assert.equal(submissions, 1);
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("dialog").count(), 0);
  await page.locator("#quick-toggle").click();
  await page.keyboard.press("Escape");
  assert.equal(
    await page.locator("#quick-toggle").getAttribute("aria-expanded"),
    "false",
  );
  await page.locator("#quick-toggle").click();
  await page.locator("h1").click();
  assert.equal(
    await page.locator("#quick-toggle").getAttribute("aria-expanded"),
    "false",
  );
  await page.goto(base + "/bostadsguiden");
  await page.locator("#guide-seller-steps button").nth(1).click();
  assert.match(
    await page.locator("#guide-seller-panel-title").innerText(),
    /Förberedelse/,
  );
  await page.goto(base + "/bostader");
  const next = page.getByRole("button", { name: "Nästa bostad" });
  if (await next.isVisible()) {
    await next.click();
    await page.waitForTimeout(1200);
    await page.setViewportSize({ width: 390, height: 850 });
    await page.waitForTimeout(1200);
    const leftEdge = await page
      .locator("#catalog-sold-track")
      .evaluate((track) => {
        const viewport = track.parentElement.getBoundingClientRect();
        return [...track.children].some((card) => {
          const r = card.getBoundingClientRect();
          return Math.abs(r.left - viewport.left) < 3;
        });
      });
    assert.equal(leftEdge, true, "Carousel must stay aligned after resizing");
  }
  if (listing) {
    await page.goto(base + listing);
    await page.locator(".detail-room button").first().click();
    assert.equal(
      await page
        .locator(".detail-room button")
        .first()
        .getAttribute("aria-expanded"),
      "true",
    );
    const info = page
      .locator(".detail-inline-list .detail-info-button")
      .first();
    if (await info.count()) {
      await info.click();
      const tooltipId = await info.getAttribute("aria-controls");
      const tooltip = page.locator(`[id="${tooltipId}"]`);
      assert.equal(
        await tooltip.isVisible(),
        true,
        "Fact tooltip must open on tap",
      );
      const box = await tooltip.boundingBox();
      assert.ok(
        box.x >= 0 && box.x + box.width <= page.viewportSize().width,
        "Tooltip must stay within the viewport",
      );
      await page.keyboard.press("Escape");
      assert.equal(
        await tooltip.isVisible(),
        false,
        "Escape must close tooltip",
      );
      await info.click();
      await page.locator("h1").click();
      assert.equal(
        await tooltip.isVisible(),
        false,
        "Outside click must close tooltip",
      );
    }
    if (await page.locator(".detail-photo-cell").count()) {
      await page.locator(".detail-photo-cell").first().click();
      await page.locator("#detail-lightbox").waitFor();
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("Escape");
    }
    await page.locator(".detail-heading-action--interest").click();
    await page.locator(".booking-modal").waitFor();
    await page.keyboard.press("Escape");
  }
  assert.deepEqual(errors, []);
  // Optional reference captures for side-by-side comparison of real vs prototype content.
  if (process.env.REFERENCE_HTML_PATH) {
    for (const width of [1440, 820, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const path of routes.filter(
        (path) => !path.startsWith("/bostader/"),
      )) {
        await page.goto(
          pathToFileURL(process.env.REFERENCE_HTML_PATH).href + "#" + path,
        );
        await settle();
        await page.screenshot({
          path: `test-results/reference-${width}-${path.slice(1) || "home"}.png`,
          fullPage: true,
        });
      }
    }
  }
  console.log(
    "Browser forms (mocked), carousel resizing, navigation, gallery, responsive overflow and screenshots verified.",
  );
} finally {
  await browser.close();
}
