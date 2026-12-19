import PageHero from "@/components/PageHero";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  const { legal } = await getContent();
  return { title: legal.termsTitle || "Terms of Service", description: legal.termsText };
}

export default async function TermsPage() {
  const { legal } = await getContent();
  return (
    <>
      <PageHero
        eyebrow={legal.termsEyebrow || "Legal"}
        title={legal.termsTitle || "Terms of Service"}
        text={legal.termsText}
      />
      <section className="mx-auto max-w-(--container-page) px-5 pb-20 md:px-10 xl:px-20">
        <div className="max-w-[40rem] whitespace-pre-line text-base leading-[1.8] text-subtle">{legal.terms}</div>
      </section>
    </>
  );
}
