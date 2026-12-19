import Link from "next/link";
import { defaultContent } from "@/lib/defaults";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Cta({ heading = defaultContent.cta.heading, button = defaultContent.cta.button }) {
  return (
    <section id="contact" className="px-2 pt-2 sm:px-4 sm:pt-4">
      <Reveal className="panel-dark mx-auto flex max-w-(--container-panel) flex-wrap items-center justify-between gap-8 rounded-[2rem] bg-[url(/images/bg-3.jpg)] bg-center px-6 py-14 md:px-10 lg:min-h-[14.625rem] lg:pe-[6.3rem] lg:ps-16">
        <h2 className="display mb-0 text-[clamp(2.75rem,1.4rem+4.4vw,5.75rem)] font-medium">{heading}</h2>
        <Link href="/contact" className="btn btn-light w-[13.6875rem] justify-between px-[1.375rem]">
          {button || "Get Started"} <Icon name="arrow-right" size={24} />
        </Link>
      </Reveal>
    </section>
  );
}
