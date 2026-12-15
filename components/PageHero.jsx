import Reveal from "./Reveal";

export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="mx-auto max-w-(--container-page) px-5 pt-4 pb-10 md:px-10 xl:px-20">
      <Reveal>
        {eyebrow && (
          <p className="mb-4 flex items-center gap-3 text-[0.9375rem] font-medium tracking-[-0.03em]">
            <span className="h-px w-[3.3125rem] bg-ink" />
            {eyebrow}
          </p>
        )}
        <h1 className="display mb-0 max-w-[18ch] text-[clamp(2.75rem,0.25rem+5.1vw,4.75rem)] leading-[1.05]">
          {title}
        </h1>
        {text && <p className="mt-6 mb-0 max-w-[36rem] text-base leading-[1.8] text-subtle">{text}</p>}
      </Reveal>
    </section>
  );
}
