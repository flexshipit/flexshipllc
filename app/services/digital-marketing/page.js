import Cta from "@/components/Cta";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Digital marketing",
  description:
    "Facebook, Google, TikTok, and Instagram campaigns from FlexShip IT LLC. SEO, landing pages, and websites planned with the ads.",
};

export default function MarketingPage() {
  return (
    <>
      <PageHero
        eyebrow="Channel · paid media & search"
        title="Campaigns built around one offer."
        text="Audiences, creative tests, and a page that can take the click. First tests in weeks, then a monthly rhythm. Search is foundation first, then compounding months."
      />
      <section className="mx-auto grid max-w-(--container-page) gap-10 px-5 pb-16 md:px-10 lg:grid-cols-2 xl:px-20">
        <Reveal>
          <h2 className="heading mb-4 text-[2rem]">In the program</h2>
          <ul className="mb-0 list-none space-y-4 ps-0 text-base leading-[1.7] text-subtle">
            <li>Facebook and Instagram ads, Google Search, TikTok and short-form creative.</li>
            <li>One content plan across platforms.</li>
            <li>Technical, local, content, and ecommerce SEO.</li>
            <li>Landing pages: one offer, one next step, fast on a phone.</li>
          </ul>
          <p className="mt-8 mb-0 text-subtle">
            A free look at the offer, the page, and the channels sending people there. Then a fuller audit if the leaks
            are in the site, the ads, or both.
          </p>
        </Reveal>
        <Reveal className="rounded-[2rem] bg-white p-6 sm:p-10">
          <h2 className="heading mb-6 text-[1.75rem]">Start a campaign brief</h2>
          <ContactForm defaultLane="marketing" />
        </Reveal>
      </section>
      <Cta />
    </>
  );
}
