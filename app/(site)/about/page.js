import Link from "next/link";
import About from "@/components/About";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  const { aboutPage, site } = await getContent();
  return { title: "About the studio", description: aboutPage.text || site.description };
}

export default async function AboutPage() {
  const content = await getContent();
  return (
    <>
      <PageHero
        eyebrow={content.aboutPage.eyebrow}
        title={content.aboutPage.title}
        text={content.aboutPage.text}
      />
      <About about={content.about} team={content.team} />
      <Process process={content.process} />
      <p className="mx-auto mb-16 max-w-(--container-page) px-5 text-subtle md:px-10 xl:px-20">
        {content.aboutPage.note}{" "}
        <Link href="/contact" className="link-underline text-default">
          {content.aboutPage.noteCta || "Book the call"}
        </Link>
      </p>
      <Cta heading={content.cta.heading} button={content.cta.button} />
    </>
  );
}
