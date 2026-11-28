const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
(async () => {
  const files = [];
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p);
      else if (/\.(tsx|css)$/.test(p)) files.push(p);
    }
  }
  walk("components");
  walk("app");
  let sources = files.map((p) => ({
    path: p,
    text: fs.readFileSync(p, "utf8"),
  }));
  for (const name of fs.readdirSync("public/reference")) {
    const full = "public/reference/" + name;
    const url = "/reference/" + name;
    if (!sources.some((s) => s.text.includes(url))) continue;
    if (!/\.(png|jpg|jpeg)$/.test(name) || fs.statSync(full).size < 250000)
      continue;
    const target = name.replace(/\.[^.]+$/, ".webp");
    await sharp(full)
      .resize({ width: 2200, withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile("public/reference/" + target);
    sources = sources.map((s) => ({
      ...s,
      text: s.text.replaceAll(url, "/reference/" + target),
    }));
  }
  for (const s of sources) fs.writeFileSync(s.path, s.text);
  const used = sources.map((s) => s.text).join("\n");
  for (const name of fs.readdirSync("public/reference"))
    if (!used.includes("/reference/" + name))
      fs.unlinkSync("public/reference/" + name);
  console.log(
    "Optimized referenced assets; removed unused prototype listing images.",
  );
})();
