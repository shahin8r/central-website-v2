import { mkdir, writeFile, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const url =
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=Cormorant+Garamond:wght@400;500;600&display=swap";
const target = new URL("../public/fonts/google-fonts.css", import.meta.url);
try {
  const existing = await readFile(target, "utf8");
  if (!existing.includes("@import")) process.exit(0);
} catch {}
try {
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Font stylesheet unavailable");
  let css = await response.text();
  await mkdir(new URL("../public/fonts/", import.meta.url), {
    recursive: true,
  });
  for (const match of [
    ...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g),
  ]) {
    const fontUrl = match[1],
      name =
        "google-" +
        createHash("sha256").update(fontUrl).digest("hex").slice(0, 16) +
        (fontUrl.endsWith(".woff2") ? ".woff2" : ".ttf");
    const font = await fetch(fontUrl, { signal: AbortSignal.timeout(15000) });
    if (!font.ok) throw new Error("Font download failed");
    await writeFile(
      new URL("../public/fonts/" + name, import.meta.url),
      Buffer.from(await font.arrayBuffer()),
    );
    css = css.replaceAll(fontUrl, "/fonts/" + name);
  }
  await writeFile(target, css);
  console.log("Reference fonts are hosted locally.");
} catch {
  console.warn(
    "Font download unavailable; the reference Google Fonts stylesheet remains the fallback. Run npm run fonts:vendor with network access to vendor fonts.",
  );
}
