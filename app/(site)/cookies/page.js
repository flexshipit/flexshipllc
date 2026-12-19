import PageHero from "@/components/PageHero";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  const { legal } = await getContent();
  return { title: legal.cookiesTitle || "Cookie Policy", description: legal.cookiesText };
}

export default async function CookiesPage() {
  const { legal } = await getContent();
  return (
    <>
      <PageHero
        eyebrow={legal.cookiesEyebrow || "Legal"}
        title={legal.cookiesTitle || "Cookie Policy"}
        text={legal.cookiesText}
      />
      <section className="mx-auto max-w-(--container-page) px-5 pb-20 md:px-10 xl:px-20">
        <p className="mb-0 max-w-[40rem] whitespace-pre-line text-base leading-[1.8] text-subtle">{legal.cookies}</p>
      </section>
    </>
  );
}
