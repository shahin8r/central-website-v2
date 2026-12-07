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

`vercel.json` pins runtime functions to Stockholm (`arn1`) because Vitec blocks requests from outside Europe. Vitec data is fetched after deployment, never during the build, so Vercel can build in the US. The first request needs to populate the data cache.

Do not set `CENTRAL_TEST_BUILD` or load the test preload scripts in Vercel.

## Data and caching

- `lib/vitec/client.ts`: documented endpoint methods. `transport.ts`: Basic authentication, encoding, timeout, bounded read retries, HTTP/JSON/binary handling and safe errors. Submissions never retry automatically.
- `schemas.ts`: runtime-validated API responses. `mappers.ts`: explicit public presentation models. No raw estate, participant, seller, buyer, or broker account data is sent to the browser.
- `fields.ts`: public property fact allowlist, covering the new design's apartment, operating-cost, building, energy, association and area sections. Property-specific association overrides take precedence over association defaults; missing values are omitted.
- The catalogue includes Göteborg, Mölndal and Varberg. It recognizes Vitec's estate-type collections and calls the corresponding detail endpoint. Housing-cooperative details and house interiors have separate API mappings; project queries use `projectId`.
- Homepage, catalogue and sitemap rendering waits for a request before accessing Vitec. Shared API reads, including the read-only list POST, use Next's persistent data cache with 120-second revalidation. Property detail pages are generated on their first request and use 120-second ISR; no listing IDs are fetched during the build. A listing regeneration error preserves the previous page rather than publishing fabricated or empty data.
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

Verify that the build makes no Vitec requests:

```sh
npm run test:build
CENTRAL_TEST_BUILD=1 npm run check:cache
```

`test:build` builds into `.next-test`, separate from `.next`, and loads `tests/forbid-build-vitec.cjs`, which terminates the build if any Vitec request is attempted. Runtime browser fixtures remain in `tests/preload-vitec.cjs`; they are not a production fallback.

For browser checks, start the real dev server (or `CENTRAL_TEST_BUILD=1 NODE_OPTIONS='--require ./tests/preload-vitec.cjs' npm run dev` for isolated testing), then:

```sh
npx playwright install chromium
npm run test:browser
```

`TEST_BASE_URL` defaults to `http://localhost:3000`; `CHROME_PATH` can select an installed Chrome executable. The script checks routes, duplicate IDs, mobile overflow, carousel resizing, dialogs, a mocked form submission, guide steps and gallery interactions. It writes desktop/tablet/mobile screenshots under ignored `test-results/`. It intercepts enquiry submissions so no real leads are created. Set `REFERENCE_HTML_PATH` to the original v604 HTML file to also capture reference screenshots for side-by-side comparison. Those captures are a visual aid, not an automated pixel-parity assertion.

### Verification performed here

API/data and server-rendered UI tests pass. A full production-mode test build passed with a guard that terminates the process on any Vitec request. The prerender manifest confirms static editorial pages, request-time homepage/catalogue/sitemap rendering, and on-demand listing generation. With mocked Vitec responses, all four data routes returned successful populated responses; a repeated listing request returned a cache HIT with 120-second ISR.

The runtime check uses fixtures and does not verify Vitec access from Vercel. After deploying, confirm live Vitec requests succeed from Stockholm (`arn1`).

## SEO and launch

Indexing is disabled by `robots: { index: false, follow: false }` in `app/layout.tsx`, inherited by every page. Crawling remains allowed so search engines can read the noindex instruction. At launch, remove that line and rebuild/deploy.

Page titles, descriptions, canonical URLs, Swedish Open Graph metadata, Twitter cards, property-specific sharing images, RealEstateAgent structured data and the sitemap are prepared. Set `NEXT_PUBLIC_SITE_URL` to the final production origin, redirect alternate domains to it in hosting, and review old-site redirects before launch. After deployment, verify metadata and structured data, register the domain in Google Search Console and submit `/sitemap.xml`.

Repository changes take effect only after deployment. Existing indexed URLs need recrawling to pick up noindex; current search-index status has not been verified.
