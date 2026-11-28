import React from "react";
import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { EnquiryForm } from "../components/forms";
import { PropertyDetail } from "../components/property-detail";
import { Sold, PropertyCard } from "../components/property-cards";
import { estateSchema, type EstateReference } from "../lib/vitec/schemas";
import { mapEstate, toCard } from "../lib/vitec/mappers";
const ref: EstateReference = {
  id: "E1",
  type: "housingCooperativeses",
  status: { id: "3" },
  municipalityCode: "1383",
};
const property = (extra: Record<string, unknown> = {}) =>
  mapEstate(
    ref,
    estateSchema.parse({
      estateId: "E1",
      advertiseOn: { homepage: true },
      baseInformation: {
        objectAddress: { streetAddress: "Testgatan 1", city: "Varberg" },
      },
      assignment: { status: { id: "3" } },
      ...extra,
    }),
  );

test("contact form and modal fields have unique labelled controls when rendered together", () => {
  const html = renderToStaticMarkup(
    <>
      <EnquiryForm kind="contact" inline />
      <EnquiryForm kind="valuation" />
    </>,
  );
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  const labels = [...html.matchAll(/\sfor="([^"]+)"/g)].map(
    (match) => match[1],
  );
  for (const id of labels) assert.ok(ids.includes(id));
  assert.match(html, /class="contact-form-fields"/);
  assert.match(html, /class="contact-form-field full"/);
  assert.doesNotMatch(html, /Skicka ett meddelande/); // reference already provides the contact heading
  assert.match(html, /<form id="valuation-form"[^>]*><div class="field">/);
  assert.doesNotMatch(html, /<form id="valuation-form"[^>]*><h2/);
});

test("room descriptions are retained when an estate has no optional fact groups", () => {
  const p = property({
    interior: { rooms: [{ heading: "Kök", text: "API room description" }] },
  });
  assert.equal(p.sections.length, 0);
  const html = renderToStaticMarkup(<PropertyDetail p={p} />);
  assert.match(html, /Rumsbeskrivning/);
  assert.match(html, /API room description/);
});

test("catalogue sold carousel uses its own reference layout and final price", () => {
  const p = property({
    assignment: { status: { id: "4" } },
    price: { finalPrice: 4000000 },
  });
  const html = renderToStaticMarkup(<Sold properties={[toCard(p)]} catalog />);
  assert.match(html, /catalog-sold-selection__track/);
  assert.match(html, /catalog-sold-selection__card/);
  assert.match(html, /Slutpris/);
  assert.doesNotMatch(html, /class="sold-home"/);
});

test("highest-bid-only permission does not show a bid-history interface", () => {
  const p = property({
    internetSettings: { bidSetting: "ShowHighestBid" },
    bids: [{ id: "B1", amount: 3000000, dateAndTime: "2026-01-01T12:00:00Z" }],
  });
  const html = renderToStaticMarkup(<PropertyDetail p={p} />);
  assert.match(html, /Högsta bud/);
  assert.doesNotMatch(html, /Budhistorik/);
});

test("featured homes retain real viewing and bidding badges from the reference", () => {
  const future = new Date(Date.now() + 86400000).toISOString();
  const p = property({
    internetSettings: { bidSetting: "ShowBidding" },
    bids: [{ id: "B1", amount: 3000000, dateAndTime: future }],
    viewings: [
      { id: "V1", startTime: future, endTime: future, showOnInternet: true },
    ],
  });
  const html = renderToStaticMarkup(<PropertyCard p={toCard(p)} featured />);
  assert.match(html, /property__label-time/);
  assert.match(html, /Budgivning pågår/);
});

test("Nordea logo has a single visible source rather than overlapping fallback lettering", async () => {
  const { default: Home } = await import("../components/generated/Home");
  const html = renderToStaticMarkup(<Home featured={null} sold={null} />);
  assert.match(html, /src="\/nordea_logo.svg"/);
  assert.doesNotMatch(html, /bank-partner__logo-fallback/);
});
