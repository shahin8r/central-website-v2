"use client";
import {
  Fragment,
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Link from "next/link";
import { factSectionOrder } from "@/lib/vitec/fields";
import type { Property, PublicViewing } from "@/lib/vitec/mappers";
import { money, imageUrl } from "@/lib/vitec/mappers";
import { phoneNumber, viewingDate } from "@/lib/presentation";
import { propertyMapUrl } from "@/lib/maps";
import { FactTooltip } from "./fact-tooltip";
import { Modal } from "./modal";
import { EnquiryForm } from "./forms";
export function PropertyDetail({ p }: { p: Property }) {
  const [expanded, setExpanded] = useState(false);
  const [bidHistoryExpanded, setBidHistoryExpanded] = useState(false);
  const [dialog, setDialog] = useState<"interest" | PublicViewing | null>(null);
  const [gallery, setGallery] = useState<{
    floor: boolean;
    index: number;
  } | null>(null);
  const close = useCallback(() => setDialog(null), []);
  const closeGallery = useCallback(() => setGallery(null), []);
  const photos = p.photos.filter((i) => !/plan/i.test(i.category)),
    plans = p.photos.filter((i) => /plan/i.test(i.category));
  const selected = gallery?.floor ? plans : photos;
  const mapUrl = p.mapQuery ? propertyMapUrl(p.mapQuery) : null;
  return (
    <main id="detail-view">
      <section className="detail-mast">
        <div className="detail-shell">
          <Link className="detail-back" href="/bostader">
            ← Tillbaka till bostäderna
          </Link>
          <div className="detail-titleline">
            <div className="detail-heading">
              <h1 id="detail-title">{p.address}</h1>
              <p id="detail-subtitle">
                {[p.district, p.city].filter(Boolean).join(", ")}
              </p>
            </div>
            {!p.sold && (
              <div className="detail-heading-actions">
                <button
                  className="detail-heading-action detail-heading-action--interest"
                  onClick={() => setDialog("interest")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8 12 2.6 2.6L16.5 9" />
                  </svg>
                  <span>Anmäl intresse</span>
                </button>
                {p.viewings.length > 0 && (
                  <a
                    className="detail-heading-action detail-heading-action--viewing"
                    href="#detail-viewing-options"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <path d="M7.5 3v4M16.5 3v4M3 10h18M7.5 14h2v2h-2zM13.5 14h2v2h-2z" />
                    </svg>
                    <span>Boka visning</span>
                  </a>
                )}
                {p.biddingActive && (
                  <a
                    className="detail-heading-action detail-heading-action--bidding"
                    href="#detail-bid-panel"
                  >
                    <span className="detail-bid-dot" />
                    Budgivning pågår
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="detail-gallery-block" aria-label="Bostadsbilder">
        <div className="detail-shell">
          <div
            className={`detail-photo-grid${photos.length < 3 ? " fewer-photos" : ""}`}
          >
            {photos.slice(0, 3).map((photo, i) => (
              <button
                className="detail-photo-cell"
                key={photo.id}
                onClick={() => setGallery({ floor: false, index: i })}
                aria-label={`Visa ${photo.alt}`}
              >
                <img
                  src={imageUrl(photo.id, i === 0 ? 1920 : 1200)}
                  alt={photo.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                />
                {i === 0 && p.upcoming && (
                  <span className="detail-upcoming-badge">SNART TILL SALU</span>
                )}
              </button>
            ))}
            {!photos.length && (
              <div className="property-placeholder">Bilder kommer snart</div>
            )}
            <div className="detail-gallery-actions">
              {photos.length > 0 && (
                <button
                  className="detail-gallery-action detail-gallery-action--photos"
                  onClick={() => setGallery({ floor: false, index: 0 })}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="m3 16 5-5 4 4 4-4 5 5" />
                  </svg>
                  <span>Visa alla bilder</span>
                </button>
              )}
              {p.videos.length > 0 && (
                <button
                  className="detail-gallery-action detail-gallery-action--photos"
                  onClick={() => setGallery({ floor: false, index: photos.length })}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="m10 8 6 4-6 4Z" />
                  </svg>
                  <span>Visa video</span>
                </button>
              )}
              {plans.length > 0 && (
                <button
                  className="detail-gallery-action detail-gallery-action--floorplan"
                  aria-label="Visa planritning"
                  onClick={() => setGallery({ floor: true, index: 0 })}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    style={{ strokeWidth: 1.4 }}
                  >
                    <path d="M3 3H21V21H16M11 21H3V3" />
                    <path d="M13 3V12M13 12H16M19 12H21M3 12H9V17" />
                    <path d="M11 21V16M11 16A5 5 0 0 1 16 21" />
                  </svg>
                  <span className="detail-gallery-tooltip">Planritning</span>
                </button>
              )}
            </div>
          </div>
          <div className="detail-property-overview">
            {(p.sold ? p.finalPrice : p.price) !== null && (
              <div className="detail-price-band">
                <div className="detail-price-primary">
                  <span>{p.sold ? "Slutpris" : "Utgångspris"}</span>
                  <strong>{money((p.sold ? p.finalPrice : p.price)!)}</strong>
                </div>
              </div>
            )}
            <div className="detail-fact-row detail-overview-facts">
              <Overview
                label="Månadsavgift"
                value={p.fee === null ? null : money(p.fee)}
                info={p.feeComment}
              />
              <Overview
                label="Boarea"
                value={p.area === null ? null : `${p.area} kvm`}
              />
              <Overview
                label="Rum"
                value={p.rooms === null ? null : `${p.rooms} rum`}
              />
              <Overview
                label="Våningsplan"
                value={
                  p.floor === null
                    ? null
                    : [p.floor, p.floors].filter(Boolean).join(" / ")
                }
              />
              <Overview label="Hiss" value={p.elevator} />
              <Overview label="Byggnadsår" value={p.year} />
            </div>
          </div>
        </div>
      </section>
      <section className="detail-body">
        <div className="detail-shell detail-two-col">
          <div className="detail-main-copy">
            {(p.heading || p.intro || p.description) && (
              <div className="detail-copy-section">
                <span className="detail-small">Om bostaden</span>
                {p.heading && <h2>{p.heading}</h2>}
                {p.intro && <Copy text={p.intro} />}
                <div
                  hidden={!expanded && !!p.intro}
                  className="detail-story-expanded"
                  id="property-story"
                >
                  {p.description && <Copy text={p.description} />}
                </div>
                {p.description && p.intro && (
                  <button
                    className="detail-story-toggle"
                    aria-expanded={expanded}
                    aria-controls="property-story"
                    onClick={() => setExpanded(!expanded)}
                  >
                    {expanded ? "Visa mindre" : "Läs mer"} <Chevron />
                  </button>
                )}
              </div>
            )}
            <PropertyFacts p={p} />
            {mapUrl && (
              <section className="detail-map" aria-label="Bostadens läge">
                <iframe
                  title={`Karta över ${p.mapQuery}`}
                  src={mapUrl}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </section>
            )}
          </div>
          <div className="detail-side-column">
            {p.biddingActive && (
              <section
                id="detail-bid-panel"
                className="detail-bid-panel"
                aria-labelledby="detail-bid-panel-title"
              >
                <div className="detail-bid-heading">
                  {p.bids.length > 0 && (
                    <span className="detail-bid-lead-label">Högsta bud</span>
                  )}
                  <span className="detail-bid-kicker" id="detail-bid-panel-title">
                    Budgivning pågår
                  </span>
                </div>
                {p.bids.length > 0 && (
                  <div className="detail-bid-lead">
                    <strong>
                      {money(Math.max(...p.bids.map((b) => b.amount)))}
                    </strong>
                    {p.price !== null && <p>Utgångspris: {money(p.price)}</p>}
                  </div>
                )}
                <button
                  type="button"
                  className="detail-bid-panel-toggle"
                  aria-expanded={bidHistoryExpanded}
                  aria-controls="detail-bid-history"
                  onClick={() => setBidHistoryExpanded(!bidHistoryExpanded)}
                >
                  <strong>Budhistorik</strong>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m6 15 6-6 6 6" />
                  </svg>
                </button>
                <div
                  id="detail-bid-history"
                  className="detail-bid-history"
                  hidden={!bidHistoryExpanded}
                >
                  {p.bids.length > 0 && (
                    <div className="detail-bid-list">
                      {p.bids.map((b) => (
                        <div className="detail-bid-row" key={b.id}>
                          <strong className="detail-bid-row-price">
                            {money(b.amount)}
                          </strong>
                          <span className="detail-bid-row-bidder">
                            {b.alias && /^\d+$/.test(b.alias.trim())
                              ? `Budgivare ${b.alias.trim()}`
                              : b.alias}
                          </span>
                          <time
                            className="detail-bid-row-timestamp"
                            dateTime={b.dateAndTime}
                          >
                            <span className="detail-bid-row-date">
                              {new Intl.DateTimeFormat("sv-SE", {
                                year: "numeric",
                                month: "2-digit",
                                day: "2-digit",
                                timeZone: "Europe/Stockholm",
                              }).format(new Date(b.dateAndTime))}
                            </span>
                            <span className="detail-bid-row-clock">
                              kl. {new Intl.DateTimeFormat("sv-SE", {
                                hour: "2-digit",
                                minute: "2-digit",
                                timeZone: "Europe/Stockholm",
                              }).format(new Date(b.dateAndTime))}
                            </span>
                          </time>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}
            <aside
              className={`detail-contact${!p.viewings.length ? " detail-contact--no-viewings" : ""}`}
            >
              <span className="detail-small">Upptäck bostaden</span>
              <h2>
                {p.sold
                  ? "Bostaden är såld."
                  : p.viewings.length
                    ? "Välkommen på visning."
                    : "Vill du se bostaden?"}
              </h2>
              <div className="detail-viewings" id="detail-viewing-options">
                {p.viewings.map((v) => {
                  const [day, time] = viewingDate(v.start).split(" kl. ");
                  return (
                  <div className="detail-viewing-option" key={v.id}>
                    <div>
                      <strong>
                        {day}{time && <> <span className="detail-viewing-clock">kl. {time}</span></>}
                      </strong>
                    </div>
                    {v.slots.length ? (
                      <button
                        className="detail-viewing-book"
                        onClick={() => setDialog(v)}
                      >
                        Boka
                      </button>
                    ) : v.bookingUrl ? (
                      <a href={v.bookingUrl} className="detail-viewing-book">
                        Boka
                      </a>
                    ) : (
                      <span>{v.comment || "Kontakta mäklaren"}</span>
                    )}
                  </div>
                  );
                })}
                {!p.sold && p.viewings.length === 0 && (
                  <div className="detail-no-viewings" id="detail-no-viewings">
                    <div className="detail-no-viewings-row">
                      <strong>Kontakta oss om visning</strong>
                    </div>
                    <div className="detail-no-viewings-row">
                      <span>Vi hjälper dig vidare med nästa steg.</span>
                    </div>
                  </div>
                )}
              </div>
              {p.viewings.length > 0 && (
                <p className="detail-contact-desc">
                  Välj den visning som passar dig bäst, eller lämna en generell
                  intresseanmälan så återkommer vi med mer information.
                </p>
              )}
              {!p.viewings.length && (
                <p className="detail-contact-desc">
                  {p.missingViewingText ||
                    (p.sold
                      ? "Kontakta oss så hjälper vi dig vidare med nästa steg."
                      : "Är du intresserad av bostaden? Lämna en intresseanmälan så återkommer vi med mer information och eventuella kommande visningar.")}
                </p>
              )}
              {!p.sold && (
                <button
                  className="detail-contact-main"
                  onClick={() => setDialog("interest")}
                >
                  <span>Anmäl intresse</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </button>
              )}
              {p.broker && (
                <div className="detail-agent">
                  {p.broker.image && (
                    <div className="detail-agent-mark">
                      <img
                        src={p.broker.image}
                        alt={p.broker.name}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                  <div className="detail-agent-info">
                    <strong>{p.broker.name}</strong>
                    {p.broker.phone && (
                      <a href={`tel:${p.broker.phone.replace(/[^+\d]/g, "")}`}>
                        {phoneNumber(p.broker.phone)}
                      </a>
                    )}
                    {p.broker.email && (
                      <a href={`mailto:${p.broker.email}`}>{p.broker.email}</a>
                    )}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
      {dialog && (
        <Modal
          label={dialog === "interest" ? "Anmäl intresse" : "Boka visning"}
          variant="booking"
          className="booking-dialog"
          onClose={close}
        >
          <EnquiryForm
            kind={dialog === "interest" ? "interest" : "viewing"}
            estateId={p.id}
            address={p.address}
            viewing={dialog === "interest" ? undefined : dialog}
            onClose={close}
          />
        </Modal>
      )}
      {gallery && (
        <Gallery
          images={selected}
          videos={gallery.floor ? [] : p.videos}
          index={gallery.index}
          floor={gallery.floor}
          onClose={closeGallery}
        />
      )}
    </main>
  );
}
function PropertyFacts({ p }: { p: Property }) {
  const nodes = new Map<string, ReactNode>();
  for (const group of p.sections) {
    nodes.set(
      group.title,
      <Accordion title={group.title}>
        <ul className="detail-inline-list">
          {group.fields.map((f) => (
            <Fragment key={f.label}>
              {group.title === "Ekonomi" &&
                f ===
                  group.fields.find(
                    (item) =>
                      item.label !== "Total driftkostnad" &&
                      item.value.endsWith(" kr/år"),
                  ) && (
                  <li>
                    <span>Driftkostnaden fördelas enligt följande</span>
                  </li>
                )}
              <li
                className={
                  (group.title === "Förening" &&
                    [
                      "Gårdsplats",
                      "Parkering",
                      "Renoveringar",
                      "Ekonomi",
                      "Om föreningen",
                      "Gemensamma utrymmen",
                      "Övrigt",
                    ].includes(f.label)) ||
                  f.value.length > 140
                    ? "association-text-section"
                    : ""
                }
              >
                {f.info ? (
                  <FactTooltip label={f.label} text={f.info}>
                    {f.label}
                  </FactTooltip>
                ) : (
                  <span>{f.label}</span>
                )}
                <strong className="preserve-lines">{f.value}</strong>
              </li>
            </Fragment>
          ))}
        </ul>
      </Accordion>,
    );
  }
  nodes.set(
    "Rumsbeskrivning",
    <>
      {(p.roomDescriptions.length > 0 || p.interiorDescription) && (
        <Accordion title="Rumsbeskrivning">
          <div className="detail-room-description">
            {p.interiorDescription && <Copy text={p.interiorDescription} />}
            <div className="detail-room-grid">
              {p.roomDescriptions.map((r, i) => (
                <div className="detail-room-item" key={i}>
                  <div className="detail-room-text">
                    <h5>{r.heading}</h5>
                    <Copy text={r.text} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Accordion>
      )}
    </>,
  );
  nodes.set(
    "Dokument",
    <>
      {p.documents.length > 0 && (
        <Accordion title="Dokument">
          <ul className="detail-documents">
            {p.documents.map((d) => (
              <li key={d.id}>
                <a href={d.href} target="_blank" rel="noopener noreferrer">
                  {d.name}
                </a>
              </li>
            ))}
          </ul>
        </Accordion>
      )}
    </>,
  );
  nodes.set(
    "Boendekalkyl",
    <>
      <Accordion title="Boendekalkyl">
        <p>
          Kontakta mäklaren om du behöver hjälp att ta fram en boendekalkyl.
        </p>
        <p>
          När du köper din bostad genom Central Fastighetsförmedling kan du
          ansöka om bolån hos vår banksamarbetspartner{" "}
          <a
            href="https://www.nordea.se/privat/produkter/bolan/lanelofte.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Nordea
          </a>
          .
        </p>
      </Accordion>
    </>,
  );
  nodes.set(
    "Länkar och media",
    <>
      {p.links.length > 0 && (
        <Accordion title="Länkar och media">
          {p.links.map((l) => (
            <p key={l.url}>
              <a href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            </p>
          ))}
        </Accordion>
      )}
    </>,
  );
  return (
    <div className="detail-info-card">
      <h3>Fakta om bostaden</h3>
      {factSectionOrder.map((title) => (
        <Fragment key={title}>{nodes.get(title)}</Fragment>
      ))}
    </div>
  );
}

function Overview({
  label,
  value,
  info,
}: {
  label: string;
  value: string | null;
  info?: string;
}) {
  if (value === null) return null;
  return (
    <div className={`detail-fact${info ? " detail-fact--has-info" : ""}`}>
      <span className="detail-fact-label">{label}</span>
      <span className="detail-fee-value-line">
        <strong>{value}</strong>
        {info && <FactTooltip label={label} text={info} overview />}
      </span>
    </div>
  );
}
export function Accordion({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`detail-room${open ? " open" : ""}`}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <svg viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
      <div className="detail-accordion-copy" hidden={!open}>
        {children}
      </div>
    </div>
  );
}
function Chevron() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18">
      <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" />
    </svg>
  );
}
function Copy({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((part, i) => (
          <p key={i} className="preserve-lines">
            {part}
          </p>
        ))}
    </>
  );
}
function videoPlayerUrl(src: string) {
  const url = new URL(src);
  for (const option of [
    "title", "byline", "portrait", "badge", "vimeo_logo",
    "airplay", "chromecast", "pip", "speed", "quality_selector",
  ]) {
    url.searchParams.set(option, "0");
  }
  url.searchParams.set("controls", "1");
  url.searchParams.set("playsinline", "1");
  return url.href;
}

function Gallery({
  images,
  videos,
  index: initial,
  floor,
  onClose,
}: {
  images: Property["photos"];
  videos: Property["videos"];
  index: number;
  floor: boolean;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initial);
  const touch = useRef<number | null>(null);
  const count = images.length + videos.length;
  const video = index >= images.length ? videos[index - images.length] : null;
  const move = useCallback(
    (step: number) =>
      setIndex((i) => (i + step + count) % count),
    [count],
  );
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        move(e.key === "ArrowLeft" ? -1 : 1);
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [move]);
  return (
    <Modal
      label={floor ? "Planritning" : "Bildgalleri"}
      variant={floor ? "floorplan" : "gallery"}
      onClose={onClose}
    >
      <div
        className={floor ? "detail-floorplan-preview" : "detail-lightbox-stage"}
        onTouchStart={(e) => {
          touch.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touch.current !== null) {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
            touch.current = null;
          }
        }}
      >
        {video ? (
          <iframe
            key={video.src}
            className="detail-lightbox-video"
            src={videoPlayerUrl(video.src)}
            title={video.title}
            tabIndex={0}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <img
            className={floor ? undefined : "detail-lightbox-image"}
            src={imageUrl(images[index].id, 2560)}
            alt={images[index].alt}
          />
        )}
      </div>
      <div
        hidden={floor && images.length < 2}
        className={
          floor
            ? "gallery-controls floorplan-controls"
            : "detail-lightbox-bottom"
        }
      >
        <button
          hidden={count < 2}
          className={
            floor ? undefined : "detail-lightbox-nav detail-lightbox-prev"
          }
          onClick={() => move(-1)}
          aria-label="Föregående bild"
        >
          ‹
        </button>
        {!floor && <span>{video ? "Video" : "Bild"} {index + 1} av {count}</span>}
        <button
          hidden={count < 2}
          className={
            floor ? undefined : "detail-lightbox-nav detail-lightbox-next"
          }
          onClick={() => move(1)}
          aria-label="Nästa bild"
        >
          ›
        </button>
      </div>
      {floor && (
        <div className="detail-floorplan-foot">
          <span>
            Viss avvikelse kan förekomma. Skala och mått kan avvika från verkligheten.
          </span>
        </div>
      )}
    </Modal>
  );
}
