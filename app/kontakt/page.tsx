import { pageMetadata } from "@/lib/seo";
import Content from "@/components/generated/Contact";
export const metadata = pageMetadata("Kontakta våra mäklare", "Kontakta Central Fastighetsförmedling för frågor om att köpa eller sälja bostad. Träffa våra mäklare och hitta kontaktuppgifter till vårt kontor.", "/kontakt");
export default function Page() {
  return <Content />;
}
