"use client";

import { useState } from "react";
import Link from "next/link";
import { defaultContent } from "@/lib/defaults";
import { cx } from "@/lib/cx";
import Reveal from "./Reveal";

export default function Faq({
  faqs = defaultContent.faqs,
  faqSection = defaultContent.faqSection,
}) {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="px-2 py-2 sm:px-4 sm:py-4">
      <div className="mx-auto grid max-w-(--container-panel) gap-12 rounded-[2rem] bg-white px-5 py-14 md:px-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 lg:pt-12 lg:pb-14 xl:grid-cols-[minmax(0,1fr)_39.25rem] xl:px-20">
        <Reveal>
          <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)]">{faqSection.heading}</h2>
          <p className="mt-7 mb-0 max-w-[33rem] text-base leading-[1.8] text-subtle">{faqSection.text}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-12 gap-y-5">
            <Link href="/insights" className="btn btn-outline-neutral w-[11rem] px-0">
              {faqSection.moreCta || "More Questions"}
            </Link>
            <Link href="/contact" className="link-underline text-default">
              {faqSection.contactCta || "Contact Us"}
            </Link>
          </div>
        </Reveal>

        <Reveal className="accordion lg:mt-[1.125rem]" id="faq-list">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="accordion-item">
              <h3 className="accordion-header">
                <button
                  className={cx("accordion-button", open !== i && "collapsed")}
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  {faq.q}
                </button>
              </h3>
              <div className={cx("accordion-collapse collapse", open === i && "show")}>
                <div className="accordion-body">{faq.a}</div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
