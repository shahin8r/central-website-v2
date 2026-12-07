const fs = require("node:fs");
const assert = require("node:assert/strict");
const dir = process.env.CENTRAL_TEST_BUILD === "1" ? ".next-test" : ".next";
const manifest = JSON.parse(
  fs.readFileSync(`${dir}/prerender-manifest.json`, "utf8"),
);
for (const route of ["/", "/bostader", "/sitemap.xml"])
  assert.equal(
    manifest.routes[route],
    undefined,
    `${route} must defer Vitec requests until runtime`,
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
  "Verified static editorial pages, runtime data pages and on-demand listing generation.",
);
