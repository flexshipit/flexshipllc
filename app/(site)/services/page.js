import Link from "next/link";
import Cta from "@/components/Cta";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import Walkthrough from "@/components/Walkthrough";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  const { servicesPage } = await getContent();
  return { title: "Services", description: servicesPage.text };
}

export default async function ServicesPage() {
  const content = await getContent();
  return (
    <>
      <PageHero
        eyebrow={content.servicesPage.eyebrow}
        title={content.servicesPage.title}
        text={content.servicesPage.text}
      />
      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {content.services.map((service) => (
            <Reveal key={service.slug} className="flex flex-col rounded-3xl bg-white p-8">
              <span className="mega-icon">
                <Icon name={service.icon} size={20} />
              </span>
              <p className="mt-6 mb-0 text-sm font-medium text-subtle">{service.eyebrow}</p>
              <h2 className="heading mt-2 mb-0 text-[1.75rem]">{service.title}</h2>
              <p className="mt-4 mb-0 text-base leading-[1.7] text-subtle">{service.summary}</p>
              <ul className="mt-6 mb-0 list-none space-y-2 ps-0 text-sm text-subtle">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link href={service.href} className="link-underline mt-8 text-default">
                {service.title} →
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <Walkthrough about={content.about} />
      <Process process={content.process} />
      <Cta heading={content.cta.heading} button={content.cta.button} />
    </>
  );
}
