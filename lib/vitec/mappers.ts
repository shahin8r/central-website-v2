import {
  associationFields,
  factGroups,
  type FieldSpec,
  factSectionOrder,
  factTooltipPaths,
} from "./fields";
import {
  documentSchema,
  type Estate,
  type EstateReference,
  type Broker,
  type Viewing,
  type VitecRecord,
} from "./schemas";
/** Extract Vimeo media without rendering HTML or scripts supplied by Vitec. */
function vimeoEmbed(value: string): string | null {
  const source = value.match(/<iframe\b[^>]*\ssrc\s*=\s*["']([^"']+)["']/i)?.[1] ?? value;
  try {
    const url = new URL(source.replace(/&amp;/gi, "&"));
    if (url.protocol !== "https:" || url.username || url.password) return null;
    if (url.hostname === "player.vimeo.com" && /^\/video\/\d+$/.test(url.pathname)) {
      return url.href;
    }
    if (["vimeo.com", "www.vimeo.com"].includes(url.hostname)) {
      const match = url.pathname.match(/^\/(\d+)(?:\/([a-zA-Z0-9]+))?\/?$/);
      if (match) {
        const embed = new URL(`https://player.vimeo.com/video/${match[1]}`);
        const hash = match[2] || url.searchParams.get("h");
        if (hash) embed.searchParams.set("h", hash);
        return embed.href;
      }
    }
  } catch {}
  return null;
}

export function valueAt(data: unknown, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>(
      (v, key) =>
        v && typeof v === "object" && !Array.isArray(v)
          ? (v as VitecRecord)[key]
          : undefined,
      data,
    );
}
export function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}
export function numeric(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value !== 0
    ? value
    : null;
}
export const money = (value: number) =>
  new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 0 }).format(value) +
  " kr";
export function safeUrl(value: unknown): string | null {
  try {
    const url = new URL(text(value));
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
export function imageUrl(id: string, width = 1600) {
  return `/api/vitec/getImage?${new URLSearchParams({ imageId: id, w: String(width), quality: "85", mode: "max" })}`;
}
const enumLabels: Record<string, string> = {
  Yes: "Ja",
  No: "Nej",
  True: "Ja",
  False: "Nej",
  Performed: "Utförd",
  Genuine: "Ja",
  NotGenuine: "Nej",
  PrivateHousingCompany: "Äkta",
  NotPrivateHousingCompany: "Oäkta",
  TenantOwnedAssociation: "Bostadsrättsförening",
  HousingCooperative: "Bostadsrätt",
  Bostadsratt: "Bostadsrätt",
  Buyer: "Köpare",
  Seller: "Säljare",
  TenantOwnership: "Bostadsrätt",
};
export function fieldValue(value: unknown, unit?: string): string | null {
  if (
    value === null ||
    value === undefined ||
    value === 0 ||
    (typeof value === "string" && /^[+-]?0+(?:[.,]0+)?$/.test(value.trim())) ||
    (typeof value === "string" &&
      ["", "null", "undefined", "Undetermined"].includes(value.trim())) ||
    (typeof value === "number" && !Number.isFinite(value))
  )
    return null;
  if (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}T/.test(value) &&
    Number.isFinite(Date.parse(value))
  )
    return new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Europe/Stockholm",
    }).format(new Date(value));
  const result =
    typeof value === "boolean"
      ? value
        ? "Ja"
        : "Nej"
      : typeof value === "number"
        ? new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 5 }).format(
            value,
          )
        : typeof value === "string"
          ? enumLabels[value] ?? value
          : null;
  return result === null ? null : result + (unit ? " " + unit : "");
}
export type Fact = { label: string; value: string; info?: string };
function tooltipText(data: unknown, paths: readonly string[]): string {
  return [
    ...new Set(
      paths
        .map((path) => text(valueAt(data, path)))
        .filter((value) => fieldValue(value) !== null),
    ),
  ].join("\n\n");
}
function fields(data: unknown, specs: FieldSpec[]): Fact[] {
  const tooltipSources = new Set<string>();
  const result = specs.flatMap(([label, path, unit]) => {
    const value = fieldValue(valueAt(data, path), unit);
    if (value === null) return [];
    const paths = factTooltipPaths[path] ?? [];
    const note = tooltipText(data, paths);
    const info =
      note &&
      path === "baseInformation.livingSpace" &&
      !/^Areakälla\s*:/i.test(note)
        ? `Areakälla: ${note}`
        : note;
    if (info) paths.forEach((path) => tooltipSources.add(path));
    return [{ path, fact: { label, value, ...(info ? { info } : {}) } }];
  });
  // Notes shown in a tooltip shouldn't be repeated as separate rows. If the
  // parent value is missing, retain its available note as a standalone fact.
  return result
    .filter((row) => !tooltipSources.has(row.path))
    .map((row) => row.fact);
}
export type PublicViewing = {
  id: string;
  start: string;
  end: string;
  comment: string;
  bookingUrl: string | null;
  slots: { id: string; start: string; end: string }[];
};
export function publicViewings(
  viewings: Viewing[],
  now = Date.now(),
): PublicViewing[] {
  return viewings
    .filter(
      (v) =>
        v.showOnInternet === true &&
        Number.isFinite(Date.parse(v.startsAt)) &&
        Date.parse(v.endsAt) > now,
    )
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
    .map((v) => ({
      id: v.id,
      start: v.startsAt,
      end: v.endsAt,
      comment: v.commentary || "",
      bookingUrl:
        v.bookableFromInternet &&
        (!v.noLaterThen || Date.parse(v.noLaterThen) > now)
          ? safeUrl(v.bookingUrl)
          : null,
      slots:
        v.bookableFromInternet &&
        (!v.noLaterThen || Date.parse(v.noLaterThen) > now)
          ? (v.timeSlots ?? [])
              .filter(
                (s) =>
                  Number.isFinite(Date.parse(s.startsAt)) &&
                  Date.parse(s.endsAt) > now &&
                  (!v.participantPerTimeSlot ||
                    (s.participants?.length ?? 0) < v.participantPerTimeSlot),
              )
              .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
              .map((s) => ({ id: s.id, start: s.startsAt, end: s.endsAt }))
          : [],
    }));
}
export function visibleBids(estate: Estate) {
  const setting = estate.internetSettings?.bidSetting;
  const bids = (estate.bids ?? []).filter((b) => !b.cancelled);
  if (setting === "ShowHighestBid")
    return bids.sort((a, b) => b.amount - a.amount).slice(0, 1);
  if (setting === "ShowBiddhistory")
    return bids.sort(
      (a, b) => Date.parse(b.dateAndTime) - Date.parse(a.dateAndTime),
    );
  return [];
}
function defined(value: unknown): VitecRecord {
  return value && typeof value === "object"
    ? Object.fromEntries(
        Object.entries(value).filter(([, v]) => v !== null && v !== undefined),
      )
    : {};
}
export function mergeAssociation(
  estate: Estate,
  association: VitecRecord | null,
): VitecRecord {
  const local = estate.association ?? {};
  const base = { ...local, ...association };
  return {
    ...base,
    descriptions: {
      ...((association?.descriptions as VitecRecord) ?? {}),
      ...defined(local.overridenDescriptions),
    },
    economy: {
      ...((association?.economy as VitecRecord) ?? {}),
      ...defined(local.overridenEconomy),
    },
  };
}
export function mapEstate(
  ref: EstateReference,
  input: Estate,
  broker: Broker | null = null,
  association: VitecRecord | null = null,
  viewings: Viewing[] | null = null,
) {
  const estate: Estate = {
    ...input,
    interior:
      input.interior ??
      (input.houseInterior
        ? {
            numberOfRooms: numeric(input.houseInterior.numberOfRooms),
            numberOfBedroom: numeric(input.houseInterior.numberOffBedroom),
            generealDescription: text(input.houseInterior.generealDescription),
            rooms: Array.isArray(input.houseInterior.rooms)
              ? input.houseInterior.rooms.filter(
                  (r): r is { heading: string; text: string } =>
                    !!r && typeof r === "object" && typeof r.text === "string",
                )
              : [],
          }
        : null),
  };
  const addressData = estate.baseInformation.objectAddress;
  const hideAddress = estate.advertiseOn.hideAddress === true;
  const hidePrice = estate.advertiseOn.hidePrice === true;
  const district = text(valueAt(addressData, "area")) || ref.areaName || "";
  const address = hideAddress
    ? district || "Bostad"
    : text(valueAt(addressData, "streetAddress")) ||
      ref.streetAddress ||
      "Bostad";
  const city = text(valueAt(addressData, "city"));
  const status = Number(estate.assignment.status?.id ?? ref.status.id);
  const sold = status === 4;
  const upcoming =
    !sold &&
    (status === 2 ||
      !!estate.advertiseOn.showAsSoonForSale ||
      !!estate.advertiseOn.showAsComming);
  const published =
    estate.advertiseOn.homepage === true && [2, 3, 4].includes(status);
  const photos = (estate.images ?? [])
    .filter(
      (i) =>
        i.showImageOnInternet === true &&
        (!estate.advertiseOn.imageIds?.length ||
          estate.advertiseOn.imageIds.includes(i.imageId)),
    )
    .sort((a, b) => (a.orderNumber ?? 0) - (b.orderNumber ?? 0))
    .map((i) => ({
      id: i.imageId,
      src: imageUrl(i.imageId),
      alt: i.text || i.name || address,
      category: i.category || "",
    }));
  const sections = factGroups
    .map((g) => ({
      title:
        g.title === "Lägenhet" && ref.type !== "housingCooperativeses"
          ? "Bostaden"
          : g.title,
      fields: fields(estate, g.fields),
    }))
    .filter((g) => g.fields.length);
  const associationData = mergeAssociation(estate, association);
  const af = fields(associationData, associationFields);
  if (af.length) sections.push({ title: "Förening", fields: af });
  sections.sort(
    (a, b) =>
      factSectionOrder.indexOf(a.title as (typeof factSectionOrder)[number]) -
      factSectionOrder.indexOf(b.title as (typeof factSectionOrder)[number]),
  );
  const documents = [
    ...(estate.advertiseOn.documents ?? []),
    ...(Array.isArray(associationData.documents)
      ? associationData.documents
      : []),
  ].flatMap((d) => {
    const p = documentSchema.safeParse(d);
    return p.success
      ? [
          {
            id: p.data.id,
            name: p.data.name || "Dokument",
            href: `/api/vitec/getDocument?${new URLSearchParams({ documentId: p.data.id, name: p.data.name || "Dokument", extension: p.data.extension || "" })}`,
          },
        ]
      : [];
  });
  return {
    id: ref.id,
    type: ref.type,
    published,
    address,
    district,
    city,
    mapQuery: !hideAddress && text(valueAt(addressData, "streetAddress"))
      ? [text(valueAt(addressData, "streetAddress")), city].filter(Boolean).join(", ")
      : null,
    municipalityCode: ref.municipalityCode || "",
    status,
    sold,
    upcoming,
    price:
      hidePrice || estate.price === null || estate.price?.startingPrice === null
        ? null
        : numeric(estate.price?.startingPrice ?? ref.price),
    finalPrice: hidePrice ? null : numeric(estate.price?.finalPrice),
    rooms: numeric(estate.interior?.numberOfRooms),
    area: numeric(estate.baseInformation.livingSpace),
    fee: numeric(estate.baseInformation.monthlyFee),
    floor: fieldValue(estate.floorAndElevator?.floor),
    floors: fieldValue(estate.floorAndElevator?.totalNumberOfFloors),
    elevator: fieldValue(estate.floorAndElevator?.elevator),
    year: fieldValue(estate.building?.buildingYear),
    feeComment: tooltipText(
      estate,
      factTooltipPaths["baseInformation.monthlyFee"],
    ),
    photos,
    videos: (estate.advertiseOn.links ?? [])
      .filter((group) => group.category === "Media")
      .flatMap((group) => (group.links ?? []).flatMap((value) => {
        const src = vimeoEmbed(value);
        return src ? [{ src, title: group.text || `Video – ${address}` }] : [];
      }))
      .filter((video, index, videos) => videos.findIndex((v) => v.src === video.src) === index),
    sections,
    documents: [...new Map(documents.map((d) => [d.id, d])).values()],
    heading:
      estate.description?.sellingHeading ||
      estate.description?.sellPhrase ||
      "",
    intro: estate.description?.shortSellingDescription || "",
    description:
      estate.description?.longSellingDescription ||
      estate.description?.generally ||
      "",
    roomDescriptions: (estate.interior?.rooms ?? [])
      .filter((r) => r.text)
      .map((r) => ({ heading: r.heading || "", text: r.text || "" })),
    interiorDescription: estate.interior?.generealDescription || "",
    bids: sold ? [] : visibleBids(estate),
    showBidHistory:
      !sold && estate.internetSettings?.bidSetting === "ShowBiddhistory",
    biddingActive:
      !sold &&
      ((estate.internetSettings?.bidSetting === "ShowBidding" &&
        (ref.bidding === true ||
          (estate.bids ?? []).some((b) => !b.cancelled))) ||
        visibleBids(estate).length > 0),
    viewings: sold
      ? []
      : publicViewings(
          viewings ??
            (estate.viewings ?? []).flatMap((v) =>
              v.startTime && v.endTime
                ? [
                    {
                      id: v.id,
                      startsAt: v.startTime,
                      endsAt: v.endTime,
                      showOnInternet: v.showOnInternet,
                      bookableFromInternet: v.bookableFromInternet,
                      bookingUrl: v.bookingUrl,
                      commentary: v.commentary,
                      timeSlots: [],
                    },
                  ]
                : [],
            ),
        ).slice(
          0,
          estate.viewingSettings?.showOneViewingTimeOnInternet ? 1 : undefined,
        ),
    missingViewingText:
      estate.viewingSettings?.missingViewingTimeDescription || "",
    broker: broker
      ? {
          name: broker.userName || "",
          phone:
            broker.publicPhonenumber ||
            broker.cellPhone ||
            broker.telePhone ||
            "",
          email: broker.emailAddress || "",
          image:
            broker.image?.imageId && broker.image.showImageOnInternet === true
              ? imageUrl(broker.image.imageId, 600)
              : null,
          title: broker.title || "",
        }
      : null,
    links: (estate.advertiseOn.links ?? []).flatMap((group) =>
      (group.links ?? []).flatMap((url) =>
        safeUrl(url)
          ? [
              {
                label: group.text || group.category || "Läs mer",
                url: safeUrl(url)!,
              },
            ]
          : [],
      ),
    ),
  };
}
export type Property = ReturnType<typeof mapEstate>;
export function sortProperties(items: Property[]) {
  return [...items].sort(
    (a, b) =>
      Number(a.upcoming) - Number(b.upcoming) ||
      (b.price ?? 0) - (a.price ?? 0) ||
      a.id.localeCompare(b.id),
  );
}

export type PropertyCardData = Pick<
  Property,
  | "id"
  | "address"
  | "district"
  | "city"
  | "municipalityCode"
  | "sold"
  | "upcoming"
  | "price"
  | "finalPrice"
  | "rooms"
  | "area"
  | "photos"
  | "viewings"
  | "biddingActive"
>;
export function toCard(p: Property): PropertyCardData {
  return {
    id: p.id,
    address: p.address,
    district: p.district,
    city: p.city,
    municipalityCode: p.municipalityCode,
    sold: p.sold,
    upcoming: p.upcoming,
    price: p.price,
    finalPrice: p.finalPrice,
    rooms: p.rooms,
    area: p.area,
    photos: p.photos.filter((i) => !/plan/i.test(i.category)).slice(0, 1),
    viewings: p.viewings.slice(0, 1),
    biddingActive: p.biddingActive,
  };
}
