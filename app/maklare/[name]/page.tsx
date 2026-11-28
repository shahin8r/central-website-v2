import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/forms";
const brokers = {
  "arber-ismajli": {
    name: "Arber Ismajli",
    title: "Fastighetsmäklare",
    email: "arber@centralfast.se",
    phone: "070-073 90 05",
    image: "/arber.jpg",
  },
};
export function generateStaticParams() {
  return Object.keys(brokers).map((name) => ({ name }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const broker = brokers[name as keyof typeof brokers];
  if (!broker) notFound();
  return pageMetadata(
    broker.name,
    `Kontakta ${broker.name}, fastighetsmäklare på Central Fastighetsförmedling, för hjälp med försäljning, bostadsvärdering och frågor om bostadsmarknaden.`,
    `/maklare/${name}`, broker.image,
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const broker = brokers[name as keyof typeof brokers];
  if (!broker) notFound();
  return (
    <main className="broker-page container">
      <h1 className="section-heading">{broker.name}</h1>
      <div className="broker-layout">
        <img src={broker.image} alt={broker.name} />
        <div>
          <p>{broker.title}</p>
          <p>
            Engagemang och tillgänglighet är kärnvärden som präglar varje steg i
            Arbers arbete. Genom att lyssna noggrant och anpassa sig till varje
            unikt scenario skapar Arber en personlig och skräddarsydd service.
          </p>
          <p>
            Om du funderar på att sälja din bostad, har frågor om marknaden
            eller vill ha en värdering av ditt hem, kontakta Arber för en första
            kontakt.
          </p>
          <p>
            <a href={`tel:${broker.phone.replace(/\D/g, "")}`}>
              {broker.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${broker.email}`}>{broker.email}</a>
          </p>
        </div>
      </div>
      <EnquiryForm kind="contact" inline />
    </main>
  );
}
