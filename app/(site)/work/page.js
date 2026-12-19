import CaseStudies from "@/components/CaseStudies";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  const { workPage } = await getContent();
  return { title: "Selected work", description: workPage.text };
}

export default async function WorkPage() {
  const content = await getContent();
  return (
    <>
      <PageHero eyebrow={content.workPage.eyebrow} title={content.workPage.title} text={content.workPage.text} />
      <CaseStudies cases={content.cases} categories={content.categories} heading={content.workPage.homeHeading} />
      <Cta heading={content.cta.heading} button={content.cta.button} />
    </>
  );
}
