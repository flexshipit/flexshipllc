import { notFound } from "next/navigation";
import Link from "next/link";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import { getContent } from "@/lib/content";

export async function generateStaticParams() {
  try {
    const { cases } = await getContent();
    return cases.map((item) => ({ slug: item.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { cases } = await getContent();
  const item = cases.find((entry) => entry.slug === slug);
  if (!item) return { title: "Work" };
  return { title: item.title, description: item.summary };
}

export default async function WorkDetailPage({ params }) {
  const { slug } = await params;
  const content = await getContent();
  const item = content.cases.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <>
      <PageHero eyebrow={`${item.client} · ${item.year}`} title={item.title} text={item.summary} />
      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <img src={item.image} alt="" className="w-full rounded-[2rem] object-cover" />
        <p className="mt-8 mb-0 max-w-[40rem] whitespace-pre-line text-base leading-[1.8] text-subtle">
          {item.body || item.summary}
        </p>
        <Link href="/work" className="btn btn-outline-neutral mt-10 w-[14.5625rem] justify-between px-[1.375rem]">
          {content.workPage.backLabel || "All work"} <Icon name="arrow-right" size={24} />
        </Link>
      </section>
      <Cta heading={content.cta.heading} button={content.cta.button} />
    </>
  );
}
