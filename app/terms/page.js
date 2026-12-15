import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        text={`Work with ${site.legalName} is scoped in writing: deliverables, timeline, and price before production starts.`}
      />
      <section className="mx-auto max-w-(--container-page) px-5 pb-20 md:px-10 xl:px-20">
        <div className="max-w-[40rem] space-y-4 text-base leading-[1.8] text-subtle">
          <p>
            Upon final settlement, custom design files, source deliverables, and rights to finished work transfer to
            you. Third-party licenses (fonts, stock, platforms) stay under their own terms.
          </p>
          <p>
            We are a marketing, dropshipping operations, and web studio — not a law firm or registered agent. LLC
            formation and tax advice stay with licensed professionals you appoint.
          </p>
        </div>
      </section>
    </>
  );
}
