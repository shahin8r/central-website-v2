import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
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
  // No forms may reach production in browser checks.
  await page.route("**/api/enquiry", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true }),
    }),
  );
  await mkdir("test-results", { recursive: true });
  for (const width of [1440, 820, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of [
      "/",
      "/bostader",
      "/kontakt",
      "/karriar",
      "/bostadsguiden",
      "/cookies",
      "/integritetspolicy",
    ]) {
      await page.goto(base + path);
      await page.waitForLoadState("networkidle");
      assert.equal(
        await page.locator("main").count(),
        1,
        path + " must have one main landmark",
      );
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        ),
        false,
        path + " must not overflow",
      );
      await page.screenshot({
        path: `test-results/${width}-${path.slice(1) || "home"}.png`,
        fullPage: true,
      });
    }
  }
  await page.goto(base + "/");
  await page
    .getByRole("button", { name: "Värdera bostad", exact: true })
    .first()
    .click();
  await page.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("dialog").count(), 0);
  await page.goto(base + "/bostadsguiden");
  await page.locator("#guide-seller-steps button").nth(1).click();
  assert.match(
    await page.locator("#guide-seller-panel-title").innerText(),
    /Förberedelse/,
  );
  await page.goto(base + "/bostader");
  const href = await page
    .locator(".catalog-card a")
    .first()
    .getAttribute("href");
  if (href) {
    await page.goto(base + href);
    await page.locator(".detail-room button").first().click();
    assert.equal(
      await page
        .locator(".detail-room button")
        .first()
        .getAttribute("aria-expanded"),
      "true",
    );
    const photo = page.locator(".detail-photo-cell").first();
    if (await photo.count()) {
      await photo.click();
      await page.getByRole("dialog").waitFor();
      await page.keyboard.press("Escape");
    }
    await page
      .getByRole("button", { name: "Anmäl intresse", exact: true })
      .first()
      .click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
  }
  assert.deepEqual(errors, []);
  console.log(
    "Browser interactions, responsive overflow and screenshots verified.",
  );
} finally {
  await browser.close();
}
