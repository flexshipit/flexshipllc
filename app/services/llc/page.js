import Cta from "@/components/Cta";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "LLC setup & brand",
  description:
    "FlexShip IT LLC builds an LLC-ready public presence: name, mark, site, and a channel plan before ads or a rebuild start.",
};

export default function LlcPage() {
  return (
    <>
      <PageHero
        eyebrow="Company · FlexShip IT LLC"
        title="A company presence ads can trust."
        text="Name, mark, color, and a channel plan before the ads or the rebuild start. So the marketing looks like one brand — and suppliers, processors, and customers see a real company."
      />
      <section className="mx-auto grid max-w-(--container-page) gap-10 px-5 pb-16 md:px-10 lg:grid-cols-2 xl:px-20">
        <Reveal>
          <h2 className="heading mb-4 text-[2rem]">What&apos;s in the lane</h2>
          <ul className="mb-0 list-none space-y-4 ps-0 text-base leading-[1.7] text-subtle">
            <li>Brand basics: name, mark, color, and voice before spend.</li>
            <li>A marketing site that says who the company is, who it is for, and how to get in touch.</li>
            <li>Proof, policies, and a contact path ready for ads and search.</li>
            <li>Plan first, then build and spend — no vanity rebuild.</li>
          </ul>
          <p className="mt-8 mb-0 text-subtle">
            We are not a law firm. Formation paperwork stays with your registered agent or counsel. We make the public
            company — site, brand, and offer — ready to operate next to dropshipping and campaigns.
          </p>
        </Reveal>
        <Reveal className="rounded-[2rem] bg-white p-6 sm:p-10">
          <h2 className="heading mb-6 text-[1.75rem]">Start with LLC & brand</h2>
          <ContactForm defaultLane="llc" />
        </Reveal>
      </section>
      <Cta />
    </>
  );
}
