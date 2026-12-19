import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  const { site } = await getContent();
  return {
    title: "Contact",
    description: `Tell ${site.legalName} the product and the US market. We reply within one working day.`,
  };
}

export default async function ContactPage() {
  const content = await getContent();
  const { site } = content;
  return (
    <>
      <PageHero
        eyebrow={site.callCta}
        title={content.contactPage.title}
        text={content.contactPage.text || `${site.reply}. Email ${site.email} or call ${site.phone}. Studio in ${site.location}.`}
      />
      <section className="mx-auto grid max-w-(--container-page) items-start gap-10 px-5 pb-20 md:px-10 lg:grid-cols-[minmax(0,1fr)_28rem] xl:px-20">
        <Reveal className="min-w-0 overflow-hidden rounded-[2rem] bg-white p-6 sm:p-10">
          <h2 className="heading mb-6 text-[1.75rem]">{content.contactPage.formHeading}</h2>
          <ContactForm site={site} copy={content.contactPage} />
        </Reveal>
        <Reveal className="panel-dark relative z-1 flex min-h-[28rem] min-w-0 flex-col justify-between overflow-hidden rounded-[2rem] bg-[url(/images/bg-1.png)] bg-left p-8 sm:p-10">
          <div>
            <p className="mb-2 text-sm tracking-[0.2em] uppercase text-white/65">{content.contactPage.emailHeading || "Email"}</p>
            <a href={`mailto:${site.email}`} className="heading mb-8 block text-[1.75rem] text-white no-underline">
              {site.email}
            </a>
            <p className="mb-2 text-sm tracking-[0.2em] uppercase text-white/65">{content.contactPage.phoneHeading || "Call / WhatsApp"}</p>
            <a href={site.phoneHref} className="heading mb-8 block text-[1.75rem] text-white no-underline">
              {site.phone}
            </a>
            <p className="mb-2 text-sm tracking-[0.2em] uppercase text-white/65">{content.contactPage.locationHeading || "Based in"}</p>
            <p className="heading mb-0 text-[1.75rem]">{site.location}</p>
          </div>
          <a href={site.whatsapp} className="btn btn-light mt-10 w-full justify-center">
            {content.contactPage.whatsappCta || "WhatsApp the studio"}
          </a>
        </Reveal>
      </section>
    </>
  );
}
