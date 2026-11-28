const fs = require("node:fs");
const assert = require("node:assert/strict");
const dir = process.env.CENTRAL_TEST_BUILD === "1" ? ".next-test" : ".next";
const manifest = JSON.parse(
  fs.readFileSync(`${dir}/prerender-manifest.json`, "utf8"),
);
for (const route of [
  "/",
  "/bostader",
  ...Object.keys(manifest.routes).filter((p) => p.startsWith("/bostader/")),
])
  assert.equal(
    manifest.routes[route]?.initialRevalidateSeconds,
    120,
    `${route} must use 120-second ISR`,
  );
assert.ok(
  manifest.dynamicRoutes["/bostader/[id]"],
  "Listing route must support generation after deployment",
);
assert.notEqual(
  manifest.dynamicRoutes["/bostader/[id]"].fallback,
  false,
  "New listing IDs must remain routable",
);
for (const route of [
  "/kontakt",
  "/karriar",
  "/bostadsguiden",
  "/cookies",
  "/integritetspolicy",
])
  assert.equal(
    manifest.routes[route]?.initialRevalidateSeconds,
    false,
    `${route} must be static`,
  );
console.log(
  "Verified static editorial pages and 120-second ISR for homepage, catalogue and listing pages.",
);
