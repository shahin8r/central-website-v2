import { test } from "node:test";
import assert from "node:assert/strict";
import { VitecClient } from "../lib/vitec/client";
import {
  VitecTransport,
  VitecError,
  authorization,
} from "../lib/vitec/transport";
import {
  mapEstate,
  publicViewings,
  visibleBids,
  sortProperties,
  mergeAssociation,
} from "../lib/vitec/mappers";
import {
  estateSchema,
  type EstateReference,
  type Viewing,
} from "../lib/vitec/schemas";
import { enquirySchema } from "../lib/forms";
const config = { customerId: "TEST", username: "user", password: "password" };
const ref: EstateReference = {
  id: "E1",
  type: "housingCooperativeses",
  status: { id: "3" },
  streetAddress: "Testgatan 1",
};
function estate(extra: Record<string, unknown> = {}) {
  return estateSchema.parse({
    estateId: "E1",
    advertiseOn: { homepage: true },
    assignment: { status: { id: "3" } },
    baseInformation: {
      livingSpace: 53,
      monthlyFee: 4047,
      objectAddress: {
        streetAddress: "Testgatan 1",
        area: "Testområdet",
        city: "Göteborg",
      },
    },
    interior: { numberOfRooms: 2 },
    ...extra,
  });
}
test("authentication precedence and missing configuration", () => {
  assert.equal(
    authorization({ ...config, authKey: "legacy" }),
    "Basic " + Buffer.from("user:password").toString("base64"),
  );
  assert.equal(
    authorization({ customerId: "T", authKey: "legacy" }),
    "Basic legacy",
  );
  assert.throws(() => authorization({ customerId: "T" }));
});
test("list POST is a read and details use the estate type", async () => {
  const requests: { url: string; init?: RequestInit }[] = [];
  const client = new VitecClient(config, async (url, init) => {
    requests.push({ url: String(url), init });
    return Response.json(
      requests.length === 1
        ? [{ houses: [{ id: "H1", status: { id: "3" } }] }]
        : estate(),
    );
  });
  const refs = await client.listEstates("1480");
  assert.equal(refs[0].type, "houses");
  assert.deepEqual(JSON.parse(requests[0].init!.body as string).statuses, [
    { id: "2" },
    { id: "3" },
    { id: "4" },
  ]);
  await client.estate("H1", "houses");
  assert.match(requests[1].url, /GetHouse\?/);
  assert.match(requests[1].url, /customerId=TEST/);
  assert.equal(
    JSON.parse(requests[0].init!.body as string).countyMunicipalityCode,
    "1480",
  );
});
test("read retries are bounded and writes never retry", async () => {
  let calls = 0;
  const transport = new VitecTransport(
    config,
    async () => {
      calls++;
      return new Response(null, { status: 503 });
    },
    async () => {},
  );
  await assert.rejects(() => transport.json("Estate/GetHouse"), VitecError);
  assert.equal(calls, 3);
  calls = 0;
  await assert.rejects(
    () =>
      transport.json("Interest/SendInterestAndContactOnEstate", {
        method: "POST",
        body: {},
      }),
    VitecError,
  );
  assert.equal(calls, 1);
});
test("respects Retry-After without an unbounded wait", async () => {
  const waits: number[] = [];
  let calls = 0;
  const t = new VitecTransport(
    config,
    async () =>
      ++calls === 1
        ? new Response(null, { status: 429, headers: { "Retry-After": "2" } })
        : Response.json({ ok: true }),
    async (ms) => {
      waits.push(ms);
    },
  );
  await t.json("Estate/GetHouse");
  assert.deepEqual(waits, [2000]);
});
test("booking uses customer, viewing and slot IDs with confirmation options", async () => {
  let url = "",
    body: Record<string, unknown> = {};
  const client = new VitecClient(config, async (u, i) => {
    url = String(u);
    body = JSON.parse(i!.body as string);
    return new Response(null, { status: 204 });
  });
  assert.equal(
    await client.bookViewing(
      "V1",
      "S1",
      {
        firstName: "Anna",
        lastName: "Test",
        email: "anna@example.com",
        phone: "0701234567",
      },
      60,
    ),
    null,
  );
  assert.match(url, /Viewing\/TEST\/V1\/S1\/Participant$/);
  assert.equal(body.sMSReminder, true);
  assert.equal(body.mailConfirmation, true);
  assert.deepEqual(body.options, {
    enableBookingLimitValidation: true,
    isDeadlineValidationEnabled: true,
  });
});
test("malformed successful responses fail instead of becoming empty listings", async () => {
  const client = new VitecClient(config, async () =>
    Response.json({ invalid: true }),
  );
  await assert.rejects(() => client.listEstates("1480"), VitecError);
});
test("private images, prices, address and hidden bids do not reach the public model", () => {
  const p = mapEstate(
    ref,
    estate({
      advertiseOn: { homepage: true, hidePrice: true, hideAddress: true },
      price: { startingPrice: 100, finalPrice: 200 },
      images: [
        { imageId: "PUBLIC", showImageOnInternet: true },
        { imageId: "PRIVATE", showImageOnInternet: false },
      ],
      internetSettings: { bidSetting: "DontShowBidding" },
      bids: [
        { id: "B", amount: 100, dateAndTime: "2026-01-01", alias: "Private" },
      ],
    }),
  );
  assert.equal(p.address, "Testområdet");
  assert.equal(p.price, null);
  assert.equal(p.finalPrice, null);
  assert.deepEqual(
    p.photos.map((p) => p.id),
    ["PUBLIC"],
  );
  assert.deepEqual(p.bids, []);
});
test("highest bid is highest amount, not latest timestamp; cancelled bids are excluded", () => {
  const e = estate({
    internetSettings: { bidSetting: "ShowHighestBid" },
    bids: [
      { id: "old", amount: 200, dateAndTime: "2026-01-01" },
      { id: "new", amount: 100, dateAndTime: "2026-01-02" },
      {
        id: "cancelled",
        amount: 300,
        dateAndTime: "2026-01-03",
        cancelled: true,
      },
    ],
  });
  assert.equal(visibleBids(e)[0].id, "old");
  e.internetSettings = { bidSetting: "ShowBiddhistory" };
  assert.equal(visibleBids(e).length, 2);
});
test("new property fields and association overrides come from the API", () => {
  const e = estate({
    participationAndRepairFund: { indirectNetDebt: 342000 },
    operation: { sum: 7900, electricity: 4800 },
    association: {
      id: "A",
      overridenDescriptions: { parking: "Objektets parkering" },
    },
  });
  const p = mapEstate(ref, e, null, {
    name: "Riktig förening",
    descriptions: { parking: "Grundtext", courtyard: "Gårdsplats från API" },
  });
  assert.ok(
    p.sections.some((g) =>
      g.fields.some(
        (f) =>
          f.label === "Indirekt nettoskuldsättning" && f.value.includes("342"),
      ),
    ),
  );
  assert.ok(
    p.sections.some((g) =>
      g.fields.some((f) => f.value === "Objektets parkering"),
    ),
  );
  assert.ok(
    p.sections.some((g) =>
      g.fields.some((f) => f.value === "Gårdsplats från API"),
    ),
  );
  assert.equal(p.description, "");
  assert.deepEqual(p.documents, []);
});
test("missing optional data is omitted; zero values are retained", () => {
  const p = mapEstate(ref, estate({ operation: { electricity: 0 } }));
  assert.equal(
    p.sections.find((g) => g.title === "Ekonomi")?.fields[0].value,
    "0 kr/år",
  );
  assert.equal(p.broker, null);
});
test("only public future viewings expose bookable non-full slots; participant identities are stripped", () => {
  const future = new Date(Date.now() + 86400000).toISOString();
  const v: Viewing = {
    id: "V",
    startsAt: future,
    endsAt: future,
    showOnInternet: true,
    bookableFromInternet: true,
    participantPerTimeSlot: 1,
    timeSlots: [
      {
        id: "full",
        startsAt: future,
        endsAt: future,
        participants: [{ contactId: "secret" }],
      },
      { id: "free", startsAt: future, endsAt: future, participants: [] },
    ],
  };
  const result = publicViewings([v]);
  assert.deepEqual(
    result[0].slots.map((s) => s.id),
    ["free"],
  );
  assert.ok(!JSON.stringify(result).includes("secret"));
  assert.deepEqual(publicViewings([{ ...v, showOnInternet: false }]), []);
  assert.deepEqual(publicViewings([{ ...v, endsAt: "2000-01-01" }]), []);
});
test("available listings precede upcoming, descending price", () => {
  const a = mapEstate(ref, estate({ price: { startingPrice: 100 } }));
  const b = { ...a, id: "B", price: 200 };
  const c = { ...a, id: "C", price: 1000, upcoming: true };
  assert.deepEqual(
    sortProperties([c, a, b]).map((p) => p.id),
    ["B", "E1", "C"],
  );
});
test("server validation rejects incomplete bookings and blank enquiries", () => {
  assert.equal(
    enquirySchema.safeParse({
      kind: "viewing",
      email: "a@example.com",
      phone: "0701234567",
      token: "t",
    }).success,
    false,
  );
  assert.equal(
    enquirySchema.safeParse({
      kind: "contact",
      name: " ",
      email: "a@example.com",
      phone: "0701234567",
      token: "t",
      message: "hi",
    }).success,
    false,
  );
});
test("broker endpoint returns an array, with public contact fields, not firstName/lastName", async () => {
  const client = new VitecClient(config, async () =>
    Response.json([
      {
        userId: "U1",
        public: true,
        archived: false,
        userName: "Test Broker",
        emailAddress: "broker@example.com",
        publicPhonenumber: "12345",
        bank: "PRIVATE",
      },
    ]),
  );
  const broker = await client.broker("U1");
  assert.equal(broker?.userName, "Test Broker");
  assert.ok(!JSON.stringify(broker).includes("PRIVATE"));
  assert.equal(
    mapEstate(ref, estate(), broker).broker?.email,
    "broker@example.com",
  );
});
test("project details use projectId and premises use the documented plural endpoint", async () => {
  const urls: string[] = [];
  const client = new VitecClient(config, async (u) => {
    urls.push(String(u));
    return Response.json(estate());
  });
  await client.estate("P", "projects");
  await client.estate("L", "premises");
  assert.match(urls[0], /projectId=P/);
  assert.match(urls[1], /GetPremises\?/);
});
test("nullable association overrides inherit base text; explicit empty strings remove it", () => {
  const e = estate({
    association: { overridenDescriptions: { parking: null, courtyard: "" } },
  });
  const merged = mergeAssociation(e, {
    descriptions: { parking: "API parking", courtyard: "API courtyard" },
  });
  assert.deepEqual(merged.descriptions, {
    parking: "API parking",
    courtyard: "",
  });
});
test("houses use houseInterior from their API contract", () => {
  const e = estate({
    interior: null,
    houseInterior: {
      numberOfRooms: 5,
      numberOffBedroom: 3,
      rooms: [{ heading: "Hall", text: "Live room text" }],
    },
  });
  const p = mapEstate({ ...ref, type: "houses" }, e);
  assert.equal(p.rooms, 5);
  assert.equal(p.roomDescriptions[0].text, "Live room text");
});
test("expired booking deadlines disable both on-site and external booking", () => {
  const future = new Date(Date.now() + 86400000).toISOString();
  const result = publicViewings([
    {
      id: "V",
      startsAt: future,
      endsAt: future,
      showOnInternet: true,
      bookableFromInternet: true,
      noLaterThen: "2000-01-01",
      bookingUrl: "https://example.com/book",
      timeSlots: [{ id: "S", startsAt: future, endsAt: future }],
    },
  ]);
  assert.deepEqual(result[0].slots, []);
  assert.equal(result[0].bookingUrl, null);
});

test("viewing access denial falls back to estate viewing times without invented slots", async () => {
  const future = new Date(Date.now() + 86400000).toISOString();
  const input = estate({
    viewings: [
      {
        id: "V1",
        startTime: future,
        endTime: future,
        showOnInternet: true,
        bookableFromInternet: true,
        bookingUrl: "https://example.com/book",
        participants: ["PRIVATE"],
      },
    ],
  });
  for (const status of [401, 403]) {
    const client = new VitecClient(
      config,
      async () => new Response(null, { status }),
    );
    const details = await client.listingViewings("E1");
    assert.equal(details, null);
    const result = mapEstate(ref, input, null, null, details);
    assert.equal(result.viewings[0].start, future);
    assert.equal(result.viewings[0].bookingUrl, "https://example.com/book");
    assert.deepEqual(result.viewings[0].slots, []);
    assert.ok(!JSON.stringify(result).includes("PRIVATE"));
    await assert.rejects(
      client.viewings("E1"),
      (error) => error instanceof VitecError && error.status === status,
    );
  }
  assert.deepEqual(mapEstate(ref, input, null, null, []).viewings, []);
  assert.deepEqual(mapEstate(ref, estate(), null, null, null).viewings, []);
});

test("listing viewing fallback does not conceal malformed or other failed responses", async () => {
  for (const status of [400, 404]) {
    const client = new VitecClient(
      config,
      async () => new Response(null, { status }),
    );
    await assert.rejects(
      client.listingViewings("E1"),
      (error) => error instanceof VitecError && error.status === status,
    );
  }
  const client = new VitecClient(config, async () =>
    Response.json({ unexpected: true }),
  );
  await assert.rejects(
    client.listingViewings("E1"),
    (error) => error instanceof VitecError && error.status === 502,
  );
});

test("Vitec binary image responses are validated and streamed with correct MIME and caching", async () => {
  const { imageResponse } = await import("../lib/vitec/image-response");
  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=",
    "base64",
  );
  let offset = 0;
  const source = new ReadableStream({
    pull(controller) {
      if (offset === png.length) return controller.close();
      const end = Math.min(offset + 3, png.length);
      controller.enqueue(png.subarray(offset, end));
      offset = end;
    },
  });
  const response = await imageResponse(
    new Response(source, {
      headers: { "content-type": "application/octet-stream" },
    }),
  );
  assert.ok(response);
  assert.equal(response.headers.get("content-type"), "image/png");
  assert.match(response.headers.get("cache-control")!, /s-maxage=86400/);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), png);
});

test("image proxy rejects errors even with image MIME, and recognizes supported raster signatures", async () => {
  const { imageContentType, imageResponse } = await import(
    "../lib/vitec/image-response"
  );
  assert.equal(
    await imageResponse(
      new Response("<html>Unauthorized</html>", {
        headers: { "content-type": "image/jpeg" },
      }),
    ),
    null,
  );
  assert.equal(await imageResponse(new Response(null)), null);
  assert.equal(
    imageContentType(Uint8Array.from([255, 216, 255, 224])),
    "image/jpeg",
  );
  assert.equal(imageContentType(Buffer.from("GIF89a")), "image/gif");
  assert.equal(imageContentType(Buffer.from("RIFFxxxxWEBP")), "image/webp");
  assert.equal(
    imageContentType(Buffer.from("\x00\x00\x00\x20ftypavif")),
    "image/avif",
  );
  assert.equal(imageContentType(Buffer.from("not an image")), null);
});

test("public viewing times are chronological and malformed starts cannot crash rendering", () => {
  const later = new Date(Date.now() + 172800000).toISOString();
  const earlier = new Date(Date.now() + 86400000).toISOString();
  const v = {
    id: "later",
    startsAt: later,
    endsAt: later,
    showOnInternet: true,
  };
  assert.deepEqual(
    publicViewings([
      v,
      { ...v, id: "bad", startsAt: "invalid" },
      { ...v, id: "earlier", startsAt: earlier, endsAt: earlier },
    ]).map((v) => v.id),
    ["earlier", "later"],
  );
});

test("sold homes never advertise active bidding or bookable viewings", () => {
  const future = new Date(Date.now() + 86400000).toISOString();
  const p = mapEstate(
    ref,
    estate({
      assignment: { status: { id: "4" } },
      internetSettings: { bidSetting: "ShowBiddhistory" },
      bids: [{ id: "B1", amount: 100, dateAndTime: future }],
      viewings: [
        {
          id: "V1",
          startTime: future,
          endTime: future,
          showOnInternet: true,
          bookableFromInternet: true,
          bookingUrl: "https://example.com/book",
        },
      ],
    }),
  );
  assert.equal(p.sold, true);
  assert.equal(p.biddingActive, false);
  assert.equal(p.showBidHistory, false);
  assert.deepEqual(p.bids, []);
  assert.deepEqual(p.viewings, []);
});

test("municipality is retained independently of the postal town for area filters", async () => {
  const client = new VitecClient(config, async () =>
    Response.json([{ houses: [{ id: "H1", status: { id: "3" } }] }]),
  );
  const [reference] = await client.listEstates("1383");
  const p = mapEstate(
    reference,
    estate({ baseInformation: { objectAddress: { city: "Träslövsläge" } } }),
  );
  assert.equal(p.municipalityCode, "1383");
  assert.equal(p.city, "Träslövsläge");
});
