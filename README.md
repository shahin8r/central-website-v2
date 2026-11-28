# Central Fastighetsförmedling

Next.js App Router website for Vercel, converted from the supplied v604 design. Editorial pages are React components; property data is supplied exclusively by Vitec. The previous website is unchanged.

## Local development

Use Node.js 22 or newer:

```sh
npm ci
npm run dev
```

`.env.local` was copied from `../website/.env.local` and is ignored by Git. `.env.example` lists the variables used by this application. Never commit credentials. Username/password take precedence over `VITEC_AUTH_KEY`; the default Vitec customer is `M10076`.

`npm run fonts:vendor` downloads the reference's DM Sans and Cormorant Garamond fonts into `public/fonts`. It also runs before a normal build. Until downloads succeed, the original Google Fonts stylesheet is used; it requires an internet connection. Marketing images are local, extracted and optimized from the reference. Property images always use Vitec.

## Vercel

Import this directory as a Next.js project; use `npm run build`, the standard `.next` output, and Node.js 22+. Set the variables from `.env.example` in the appropriate Vercel environments. Set `NEXT_PUBLIC_SITE_URL` to the canonical production domain. The reCAPTCHA site key must allow the deployed hostname; Resend must authorize `centralfast.se`.

Do not set `CENTRAL_TEST_BUILD` or load `tests/preload-vitec.cjs` in Vercel. No deployment has been performed.

## Data and caching

- `lib/vitec/client.ts`: documented endpoint methods. `transport.ts`: Basic authentication, encoding, timeout, bounded read retries, HTTP/JSON/binary handling and safe errors. Submissions never retry automatically.
- `schemas.ts`: runtime-validated API responses. `mappers.ts`: explicit public presentation models. No raw estate, participant, seller, buyer, or broker account data is sent to the browser.
- `fields.ts`: public property fact allowlist, covering the new design's apartment, operating-cost, building, energy, association and area sections. Property-specific association overrides take precedence over association defaults; missing values are omitted.
- The catalogue includes Göteborg, Mölndal and Varberg. It recognizes Vitec's estate-type collections and calls the corresponding detail endpoint. Housing-cooperative details and house interiors have separate API mappings; project queries use `projectId`.
- Homepage, catalogue and listing pages use 120-second ISR. Published listings are generated at build time; new IDs are generated on demand. Shared API reads, including the read-only list POST, use Next's persistent data cache. A regeneration error preserves the previous page rather than publishing fabricated or empty data.
- Editorial pages are static. Catalogue browser payloads contain card fields only. Forms remain uncached; booking submissions recheck publication and slot availability, and enable Vitec booking-limit/deadline validation.
- Interest and viewing registrations go to Vitec. Other enquiries go to `info@centralfast.se` through Resend. All submissions require server-validated reCAPTCHA. Browser form checks must mock writes; do not send test leads to production.

See [the API field map](docs/vitec.md) for documented contracts and mapping details.

## Verification

For authentication failures, run `npm run vitec:check` (or append `-- --production` for production environment loading). This read-only diagnostic uses Next.js environment loading, compares the new request against the exact old-site request using both projects’ environments, and reports HTTP statuses, environment filenames, and credential equality checks. It never prints keys or listing data. Restart the development server after changing credentials. If only the new request fails, the comparison isolates a request or configuration difference. If all requests fail while the deployed old site works, compare its deployment environment and network access with the local environment before changing credentials.

```sh
npm test
npm run typecheck
npm run build
npm run check:cache
```

A network-isolated build can be tested with explicit fixtures:

```sh
npm run test:build
CENTRAL_TEST_BUILD=1 npm run check:cache
```

Fixtures live exclusively in `tests/preload-vitec.cjs` and build into `.next-test`, separate from `.next`. They are not a production fallback. Normal builds fail if Vitec cannot be reached during pre-rendering.

For browser checks, start the real dev server (or `CENTRAL_TEST_BUILD=1 NODE_OPTIONS='--require ./tests/preload-vitec.cjs' npm run dev` for isolated testing), then:

```sh
npx playwright install chromium
npm run test:browser
```

`TEST_BASE_URL` defaults to `http://localhost:3000`; `CHROME_PATH` can select an installed Chrome executable. The script checks routes, duplicate IDs, mobile overflow, carousel resizing, dialogs, a mocked form submission, guide steps and gallery interactions. It writes desktop/tablet/mobile screenshots under ignored `test-results/`. It intercepts enquiry submissions so no real leads are created. Set `REFERENCE_HTML_PATH` to the original v604 HTML file to also capture reference screenshots for side-by-side comparison. Those captures are a visual aid, not an automated pixel-parity assertion.

### Verification performed here

Type checking, API contract/data tests, server-rendered UI regression tests, and a full fixture production build passed. The review also checked generated pages for missing local assets, duplicate IDs, and broken same-page anchor links. The prerender manifest confirms static editorial pages and 120-second ISR for the homepage, catalogue and generated listing pages, with on-demand listing generation enabled.

The live build compiled and type-checked, then stopped because this execution environment could not resolve `connect.maklare.vitec.net`. Live API permission/data validation and real-media checks remain outstanding. Chrome launch and local listening sockets are also restricted here, so screenshot parity, browser interactions, and request-level cache regeneration/failure recovery have not been verified. Run the checks above in an unrestricted local environment before deployment.

## SEO and launch

Indexing is disabled by `robots: { index: false, follow: false }` in `app/layout.tsx`, inherited by every page. Crawling remains allowed so search engines can read the noindex instruction. At launch, remove that line and rebuild/deploy.

Page titles, descriptions, canonical URLs, Swedish Open Graph metadata, Twitter cards, property-specific sharing images, RealEstateAgent structured data and the sitemap are prepared. Set `NEXT_PUBLIC_SITE_URL` to the final production origin, redirect alternate domains to it in hosting, and review old-site redirects before launch. After deployment, verify metadata and structured data, register the domain in Google Search Console and submit `/sitemap.xml`.

Repository changes take effect only after deployment. Existing indexed URLs need recrawling to pick up noindex; current search-index status has not been verified.
