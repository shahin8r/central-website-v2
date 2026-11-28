import Guide from "@/components/generated/Guide";
import { GuideProvider } from "@/components/guide-steps";
export const metadata = {
  title: "Bostadsguiden",
  alternates: { canonical: "/bostadsguiden" },
};
export default function Page() {
  return (
    <GuideProvider>
      <Guide />
    </GuideProvider>
  );
}
