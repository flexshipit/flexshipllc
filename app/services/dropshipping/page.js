import Cta from "@/components/Cta";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Dropshipping",
  description:
    "FlexShip IT LLC dropshipping: product research, store ops, catalogs, checkout, and fulfillment coordination next to paid media.",
};

export default function DropshippingPage() {
  return (
    <>
      <PageHero
        eyebrow="Store · dropshipping"
        title="The storefront is part of the media plan."
        text="Product discovery, trust, and checkout that work on a phone. Paid traffic only pays when the store can take the order. Ops sit next to ads, search, and the website."
      />
      <section className="mx-auto grid max-w-(--container-page) gap-10 px-5 pb-16 md:px-10 lg:grid-cols-2 xl:px-20">
        <Reveal>
          <h2 className="heading mb-4 text-[2rem]">What&apos;s included</h2>
          <ul className="mb-0 list-none space-y-4 ps-0 text-base leading-[1.7] text-subtle">
            <li>Catalogs, collections, and product pages.</li>
            <li>Checkout that can take an order, plus offer-led landing pages.</li>
            <li>Tracking before spend.</li>
            <li>Project and operations managers for research, orders, and fulfillment workflows.</li>
          </ul>
          <p className="mt-8 mb-0 text-subtle">
            Abdullah-Al Mehedi Hasan and Arafat Sunny run dropshipping project and operations work. Md Habibur Rahman
            manages ecommerce stores. That work sits next to paid media so the message, the page, and the follow-up
            belong to one plan.
          </p>
        </Reveal>
        <Reveal className="rounded-[2rem] bg-white p-6 sm:p-10">
          <h2 className="heading mb-6 text-[1.75rem]">Start a store brief</h2>
          <ContactForm defaultLane="dropshipping" />
        </Reveal>
      </section>
      <Cta />
    </>
  );
}
