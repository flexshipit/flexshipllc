import Link from "next/link";
import About from "@/components/About";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { team } from "@/lib/site";

export const metadata = {
  title: "About the studio",
  description:
    "FlexShip IT LLC is a digital agency from Gopalganj. Ibrahim Mahmud leads the studio, with marketing, dropshipping, ecommerce, and engineering beside him.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Studio · Gopalganj, Bangladesh"
        title="A studio for leads and sales."
        text="FlexShip IT LLC plans paid ads, SEO, and websites so the traffic has a page that can convert it. Marketing and development sit in one team. Dropshipping and LLC-ready brand work sit in the same plan."
      />
      <About />
      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <Reveal>
          <h2 className="heading mb-10 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)]">The people who run the work</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {team.map((person) => (
            <Reveal key={person.email} className="rounded-3xl bg-white p-6 sm:p-8">
              <p className="mb-1 text-sm font-medium text-subtle">{person.department}</p>
              <h3 className="heading mb-0 text-[1.5rem]">{person.name}</h3>
              <p className="mt-1 mb-0 text-base text-subtle">{person.role}</p>
              <a href={`mailto:${person.email}`} className="mt-4 inline-block text-sm text-default underline underline-offset-4">
                {person.email}
              </a>
              {person.note && <p className="mt-4 mb-0 text-sm leading-[1.6] text-subtle">{person.note}</p>}
            </Reveal>
          ))}
        </div>
        <p className="mt-10 mb-0 text-subtle">
          How we work: a short call or brief, a fixed proposal, then ads, pages, and tracking move together.{" "}
          <Link href="/contact" className="link-underline text-default">
            Book the call
          </Link>
        </p>
      </section>
      <Cta />
    </>
  );
}
