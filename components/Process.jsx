import { defaultContent } from "@/lib/defaults";
import Reveal from "./Reveal";

export default function Process({ process = defaultContent.process }) {
  return (
    <section className="mx-auto max-w-(--container-page) px-5 py-8 md:px-10 xl:px-20">
      <Reveal className="grid gap-6 lg:grid-cols-2">
        <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)]">{process.heading}</h2>
        <p className="mb-0 text-base leading-[1.8] text-subtle">{process.text}</p>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {process.steps.map((step, index) => (
          <Reveal key={step.title} className="rounded-3xl bg-white p-6">
            <p className="mb-4 text-sm font-semibold tracking-[0.16em] text-primary">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="heading mb-0 text-[1.35rem]">{step.title}</h3>
            <p className="mt-3 mb-0 text-sm leading-[1.7] text-subtle">{step.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
