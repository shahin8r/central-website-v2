import React from "react";
import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { EnquiryForm } from "../components/forms";
import { PropertyDetail } from "../components/property-detail";
import { viewingDate } from "../lib/presentation";
import { Sold, PropertyCard, dateTime } from "../components/property-cards";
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

test("estate teaser and main description follow the prototype's read-more layout", () => {
  const p = property({
    description: {
      shortSellingDescription: "Teaser from Vitec",
      longSellingDescription: "Main description from Vitec",
    },
  });
  assert.equal(p.intro, "Teaser from Vitec");
  assert.equal(p.description, "Main description from Vitec");
  const html = renderToStaticMarkup(<PropertyDetail p={p} />);
  assert.match(
    html,
    /<p class="preserve-lines">Teaser from Vitec<\/p><div hidden="" class="detail-story-expanded" id="property-story"><p class="preserve-lines">Main description from Vitec<\/p><\/div>/,
  );
  assert.match(
    html,
    /class="detail-story-toggle" aria-expanded="false" aria-controls="property-story">Läs mer/,
  );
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

test("bid history shows the published highest bid without exposing other or cancelled bids", () => {
  const p = property({
    internetSettings: { bidSetting: "ShowHighestBid" },
    bids: [
      { id: "B1", alias: "Published bidder", amount: 3000000, dateAndTime: "2026-01-01T12:00:00Z" },
      { id: "B2", alias: "Hidden lower bidder", amount: 2900000, dateAndTime: "2026-01-02T12:00:00Z" },
      { id: "B3", alias: "Cancelled bidder", amount: 3100000, dateAndTime: "2026-01-03T12:00:00Z", cancelled: true },
    ],
  });
  const html = renderToStaticMarkup(<PropertyDetail p={p} />);
  assert.match(html, /Högsta bud/);
  assert.match(html, /Budhistorik/);
  assert.doesNotMatch(html, /Budhistoriken är inte publicerad|Hidden lower bidder|Cancelled bidder/);
  assert.equal((html.match(/class="detail-bid-row"/g) ?? []).length, 1);
  assert.match(html, /Published bidder/);
  assert.match(html, /class="detail-bid-row-date">2026-01-01/);
  assert.match(html, /class="detail-bid-row-clock">kl. 13:00/);
});

test("published full bid history renders all active bids", () => {
  const p = property({
    internetSettings: { bidSetting: "ShowBiddhistory" },
    bids: [
      { id: "B1", alias: "1", amount: 3000000, dateAndTime: "2026-01-01T12:00:00Z" },
      { id: "B2", alias: "Budgivare 2", amount: 3100000, dateAndTime: "2026-01-02T12:00:00Z" },
    ],
  });
  const html = renderToStaticMarkup(<PropertyDetail p={p} />);
  assert.equal((html.match(/class="detail-bid-row"/g) ?? []).length, 2);
  assert.match(html, /class="detail-bid-row-bidder">Budgivare 1/);
  assert.match(html, /class="detail-bid-row-bidder">Budgivare 2/);
  assert.doesNotMatch(html, /Budgivare Budgivare/);
  assert.doesNotMatch(html, /Budhistoriken är inte publicerad/);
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

test("facts follow the HTML section order, with rooms second even when other data is present", () => {
  const p = property({
    baseInformation: { monthlyFee: 4000 },
    interior: { rooms: [{ heading: "Kök", text: "Room text" }] },
    operation: { electricity: 150, waterAndDrain: 0, insurance: null },
    building: { buildingYear: 2000 },
    association: { name: "Association" },
    advertiseOn: {
      homepage: true,
      documents: [{ id: "D1", name: "Document" }],
    },
    surrounding: { generalAboutArea: "Area text" },
  });
  const html = renderToStaticMarkup(<PropertyDetail p={p} />);
  const titles = [
    ...html.matchAll(/class="detail-room"><button[^>]*><span>([^<]+)<\/span>/g),
  ].map((m) => m[1]);
  assert.deepEqual(titles, [
    "Lägenhet",
    "Rumsbeskrivning",
    "Ekonomi",
    "Byggnad",
    "Förening",
    "Dokument",
    "Boendekalkyl",
    "Utemiljö och kommunikation",
  ]);
  assert.match(html, /150 kr\/år/);
  assert.doesNotMatch(html, /<span>Vatten\/avlopp<\/span>/);
  assert.doesNotMatch(html, /<span>Försäkring<\/span>/);
  assert.ok(
    html.indexOf("Driftkostnaden fördelas") <
      html.indexOf("<span>Elkostnad</span>"),
  );
});

test("null and zero economic data render neither an empty section nor zero annual costs", () => {
  const html = renderToStaticMarkup(
    <PropertyDetail
      p={property({
        operation: {
          sum: 0,
          electricity: null,
          waterAndDrain: 0,
          insurance: 0,
        },
      })}
    />,
  );
  assert.doesNotMatch(html, /<span>Ekonomi<\/span>/);
  assert.doesNotMatch(html, /0 kr\/år/);
  assert.doesNotMatch(html, /Driftkostnaden fördelas/);
});

test("overview and fact tooltips have the reference alignment hooks and unique accessible targets", () => {
  const p = property({
    baseInformation: {
      monthlyFee: 5277,
      livingSpace: 53,
      commentary: "API fee note",
      areaSource: "API area source",
    },
    participationAndRepairFund: {
      indirectNetDebt: 300000,
      indirectNetDebtComment: "API debt note",
    },
  });
  const html = renderToStaticMarkup(<PropertyDetail p={p} />);
  assert.match(html, /class="detail-fact detail-fact--has-info"/);
  assert.equal([...html.matchAll(/role="tooltip"/g)].length, 4);
  const targets = [
    ...html.matchAll(/class="detail-info-button"[^>]*aria-controls="([^"]+)"/g),
  ].map((m) => m[1]);
  assert.equal(targets.length, 4);
  assert.equal(new Set(targets).size, 4);
  for (const id of targets)
    assert.ok(
      html.includes(
        `id="${id}" class="detail-info-popup" role="tooltip" hidden=""`,
      ),
    );
  for (const note of ["API fee note", "API area source", "API debt note"])
    assert.ok(html.includes(note));
  const missing = renderToStaticMarkup(
    <PropertyDetail
      p={property({ baseInformation: { monthlyFee: 5277, livingSpace: 53 } })}
    />,
  );
  assert.doesNotMatch(missing, /class="detail-info-button"/);
});

test("upcoming cards activate the reference container styling and show only the upcoming badge", () => {
  const future = new Date(Date.now() + 86400000).toISOString();
  const p = property({
    assignment: { status: { id: "2" } },
    internetSettings: { bidSetting: "ShowBidding" },
    bids: [{ id: "B1", amount: 3000000, dateAndTime: future }],
    viewings: [
      { id: "V1", startTime: future, endTime: future, showOnInternet: true },
    ],
  });
  for (const featured of [true, false]) {
    const html = renderToStaticMarkup(
      <PropertyCard p={toCard(p)} featured={featured} />,
    );
    assert.match(
      html,
      featured
        ? /class="property" data-sale-status="upcoming"/
        : /class="catalog-card" data-sale-status="upcoming"/,
    );
    assert.equal([...html.matchAll(/SNART TILL SALU/g)].length, 1);
    assert.match(
      html,
      /class="property__bid (?:catalog-card__bid )?property__upcoming"/,
    );
    assert.doesNotMatch(html, /Budgivning pågår|property__label-time/);
  }
  const available = renderToStaticMarkup(
    <PropertyCard p={toCard(property())} />,
  );
  assert.doesNotMatch(available, /data-sale-status="upcoming"/);
});

test("booking form uses the reference reminder choices and automatically selects a sole Vitec slot", () => {
  const slot = { id: "S1", start: "2030-11-24T12:00:00Z", end: "2030-11-24T12:30:00Z" };
  const viewing = { id: "V1", start: slot.start, end: slot.end, slots: [slot], comment: "", bookingUrl: null };
  const html = renderToStaticMarkup(<EnquiryForm kind="viewing" estateId="E1" address="Testgatan 1" viewing={viewing} />);
  assert.match(html, /type="hidden" name="timeSlotId" value="S1"/);
  assert.doesNotMatch(html, /<select[^>]*name="timeSlotId"/);
  assert.match(html, /value="30" selected=""/);
  for (const minutes of [0, 30, 60, 120, 180, 240]) assert.match(html, new RegExp(`value="${minutes}"`));
  assert.doesNotMatch(html, /value="1440"/);
  assert.match(html, /Boka min tid/);
  assert.match(html, /booking-reminder booking-field/);
  assert.match(html, /kl\. 13:00/);
  const multiple = renderToStaticMarkup(<EnquiryForm kind="viewing" estateId="E1" viewing={{ ...viewing, slots: [slot, { ...slot, id: "S2" }] }} />);
  assert.match(multiple, /<select[^>]*name="timeSlotId"/);
  assert.match(multiple, /value="S2"/);
  const unavailable = renderToStaticMarkup(<EnquiryForm kind="viewing" estateId="E1" viewing={{ ...viewing, slots: [] }} />);
  assert.match(unavailable, /disabled="" type="submit"/);
});

test("property video action follows the photo action and is absent without video", () => {
  const p = property({
    advertiseOn: { homepage: true, links: [{ category: "Media", links: ['https://vimeo.com/1244646144'] }] },
    images: [{ imageId: 'PHOTO', showImageOnInternet: true }],
  });
  const html = renderToStaticMarkup(<PropertyDetail p={p} />);
  assert.ok(html.indexOf('Visa alla bilder') < html.indexOf('Visa video'));
  assert.doesNotMatch(html, /<iframe[^>]+player\.vimeo\.com/);
  assert.doesNotMatch(renderToStaticMarkup(<PropertyDetail p={property()} />), /Visa video/);
});

test("property map follows the facts and hides unpublished addresses", (t) => {
  const previous = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = "test-map-key";
  t.after(() => {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    else process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = previous;
  });
  const html = renderToStaticMarkup(<PropertyDetail p={property()} />);
  assert.ok(html.indexOf('Fakta om bostaden') < html.indexOf('class="detail-map"'));
  assert.match(html, /google\.com\/maps\/embed\/v1\/place\?/);
  assert.match(html, /q=Testgatan\+1%2C\+Varberg/);
  const hidden = property({ advertiseOn: { homepage: true, hideAddress: true } });
  assert.equal(hidden.mapQuery, null);
  assert.doesNotMatch(renderToStaticMarkup(<PropertyDetail p={hidden} />), /maps\/embed/);
  const missing = property({ baseInformation: { objectAddress: { city: 'Varberg' } } });
  assert.equal(missing.mapQuery, null);
  delete process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  assert.doesNotMatch(renderToStaticMarkup(<PropertyDetail p={property()} />), /maps\/embed/);
});


test("viewing badges and detail times agree regardless of server timezone", () => {
  const previous = process.env.TZ;
  try {
    for (const zone of ["UTC", "Europe/Stockholm", "America/New_York"]) {
      process.env.TZ = zone;
      for (const [timestamp, expected] of [
        ["2026-12-16T17:30:00", "Onsdag 16 december kl. 17:30"],
        ["2026-12-20T13:00:00", "Söndag 20 december kl. 13:00"],
        ["2026-07-16T17:30:00", "Torsdag 16 juli kl. 17:30"],
        ["2026-12-16T16:30:00Z", "Onsdag 16 december kl. 17:30"],
        ["2026-07-16T15:30:00Z", "Torsdag 16 juli kl. 17:30"],
        ["2026-12-16T17:30:00+01:00", "Onsdag 16 december kl. 17:30"],
      ]) {
        assert.equal(viewingDate(timestamp), expected, zone);
        assert.equal(dateTime(timestamp), expected.charAt(0).toLowerCase() + expected.slice(1), zone);
      }
    }
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});
