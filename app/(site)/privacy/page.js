import PageHero from "@/components/PageHero";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  const { legal } = await getContent();
  return { title: legal.privacyTitle || "Privacy Policy", description: legal.privacyText };
}

export default async function PrivacyPage() {
  const { legal } = await getContent();
  return (
    <>
      <PageHero
        eyebrow={legal.privacyEyebrow || "Legal"}
        title={legal.privacyTitle || "Privacy Policy"}
        text={legal.privacyText}
      />
      <section className="mx-auto max-w-(--container-page) px-5 pb-20 md:px-10 xl:px-20">
        <div className="max-w-[40rem] whitespace-pre-line text-base leading-[1.8] text-subtle">{legal.privacy}</div>
      </section>
    </>
  );
}
