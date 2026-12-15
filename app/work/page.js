import CaseStudies from "@/components/CaseStudies";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Selected work",
  description:
    "Ecommerce stores, portfolios, landing pages, and campaigns from FlexShip IT LLC. Live work across dropshipping, brand, and digital marketing.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Stores, pages, and campaigns."
        text="Ecommerce stores, portfolios, landing pages, and the FlexShip agency site. Some client builds stay under NDA — on a call we walk through the live work."
      />
      <CaseStudies />
      <Cta />
    </>
  );
}
