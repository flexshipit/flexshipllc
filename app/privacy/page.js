import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        text={`${site.legalName} collects only what we need to reply to briefs, run campaigns you approve, and improve this site.`}
      />
      <section className="mx-auto max-w-(--container-page) px-5 pb-20 md:px-10 xl:px-20">
        <div className="max-w-[40rem] space-y-4 text-base leading-[1.8] text-subtle">
          <p>
            Contact and newsletter forms send your name, email, and message to our studio so we can reply within one
            working day. We do not sell that information.
          </p>
          <p>
            Analytics and advertising pixels are used only on properties you authorize. You can email {site.email} to
            request deletion of a stored enquiry.
          </p>
        </div>
      </section>
    </>
  );
}
