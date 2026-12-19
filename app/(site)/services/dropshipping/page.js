import Cta from "@/components/Cta";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  const { dropshipping } = await getContent();
  return { title: "US dropshipping", description: dropshipping.text };
}

export default async function DropshippingPage() {
  const content = await getContent();
  const page = content.dropshipping;
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="mx-auto grid max-w-(--container-page) gap-10 px-5 pb-16 md:px-10 lg:grid-cols-2 xl:px-20">
        <Reveal>
          <h2 className="heading mb-4 text-[2rem]">{page.includedHeading || "What's included"}</h2>
          <ul className="mb-0 list-none space-y-4 ps-0 text-base leading-[1.7] text-subtle">
            {page.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-8 mb-0 text-subtle">{page.note}</p>
        </Reveal>
        <Reveal className="rounded-[2rem] bg-white p-6 sm:p-10">
          <h2 className="heading mb-6 text-[1.75rem]">{page.formHeading || "Start a store brief"}</h2>
          <ContactForm defaultLane="dropshipping" site={content.site} copy={content.contactPage} />
        </Reveal>
      </section>
      <Process process={content.process} />
      <Cta heading={content.cta.heading} button={content.cta.button} />
    </>
  );
}
