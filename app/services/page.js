import Link from "next/link";
import Cta from "@/components/Cta";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/site";

export const metadata = {
  title: "Services",
  description:
    "LLC setup and brand infrastructure, dropshipping stores and operations, and a digital marketing agency — from one FlexShip IT LLC studio.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Paid ads, stores, and a company that can take the click."
        text="Start with your situation. LLC-ready presence, dropshipping ops, or digital marketing — scoped as one plan."
      />
      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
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
                {service.title.split(" ")[0]} →
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <Cta heading="Tell us the offer and the market" />
    </>
  );
}
