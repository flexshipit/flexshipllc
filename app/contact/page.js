import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description:
    "Tell FlexShip IT LLC the offer and the market. We reply within one working day. Free 30-minute call.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={site.callCta}
        title="Let's grow incredible work together."
        text={`${site.reply}. Email ${site.email} or call ${site.phone}. Studio in ${site.location}.`}
      />
      <section className="mx-auto grid max-w-(--container-page) gap-10 px-5 pb-20 md:px-10 lg:grid-cols-[minmax(0,1fr)_28rem] xl:px-20">
        <Reveal className="rounded-[2rem] bg-white p-6 sm:p-10">
          <h2 className="heading mb-6 text-[1.75rem]">Tell us the offer and the market</h2>
          <ContactForm />
        </Reveal>
        <Reveal className="panel-dark flex flex-col justify-between rounded-[2rem] bg-[url(/images/bg-1.png)] bg-left p-8 sm:p-10">
          <div>
            <p className="mb-2 text-sm tracking-[0.2em] uppercase text-white/65">Email</p>
            <a href={`mailto:${site.email}`} className="heading mb-8 block text-[1.75rem] text-white no-underline">
              {site.email}
            </a>
            <p className="mb-2 text-sm tracking-[0.2em] uppercase text-white/65">Call / WhatsApp</p>
            <a href={site.phoneHref} className="heading mb-8 block text-[1.75rem] text-white no-underline">
              {site.phone}
            </a>
            <p className="mb-2 text-sm tracking-[0.2em] uppercase text-white/65">Based in</p>
            <p className="heading mb-0 text-[1.75rem]">{site.location}</p>
          </div>
          <a href={site.whatsapp} className="btn btn-light mt-10 w-full justify-center">
            WhatsApp the studio
          </a>
        </Reveal>
      </section>
    </>
  );
}
