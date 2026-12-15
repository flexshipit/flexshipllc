import PageHero from "@/components/PageHero";

export const metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy"
        text="This site uses essential cookies to run forms and remember basic preferences. Campaign pixels are added only when a project requires them."
      />
      <section className="mx-auto max-w-(--container-page) px-5 pb-20 md:px-10 xl:px-20">
        <p className="mb-0 max-w-[40rem] text-base leading-[1.8] text-subtle">
          You can control cookies in your browser. Blocking essential cookies may stop the contact form from sending.
        </p>
      </section>
    </>
  );
}
