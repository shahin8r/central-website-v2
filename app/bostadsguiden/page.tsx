import { pageMetadata } from "@/lib/seo";
import Guide from "@/components/generated/Guide";
import { GuideProvider } from "@/components/guide-steps";
export const metadata = pageMetadata("Bostadsguiden – köpa och sälja bostad", "Följ bostadsaffären steg för steg. Vår bostadsguide hjälper dig genom processen när du ska köpa eller sälja din bostad.", "/bostadsguiden");
export default function Page() {
  return (
    <GuideProvider>
      <Guide />
    </GuideProvider>
  );
}
