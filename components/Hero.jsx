import Link from "next/link";
import { sectors } from "@/lib/site";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-(--container-page) gap-14 px-5 pt-8 pb-16 md:px-10 lg:pt-[3.125rem] xl:grid-cols-[minmax(0,1fr)_35.6875rem] xl:grid-rows-[auto_1fr] xl:gap-6 xl:px-20 xl:pb-16">
      <Reveal className="flex flex-col items-center text-center xl:items-start xl:text-left">
        <h1 className="display mb-0 text-[clamp(2.75rem,0.25rem+5.1vw,4.75rem)] leading-[1.05]">
          Stay ahead of the curve with LLC, dropshipping, and marketing
        </h1>
        <p className="mt-4 mb-0 max-w-[33rem] text-base leading-[1.8] text-subtle">
          FlexShip IT LLC plans paid ads, SEO, and websites that turn traffic into leads and sales. One team for the
          company, the store, and the campaigns — working with brands across Bangladesh.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-[3.25rem] gap-y-5 xl:justify-start">
          <Link href="/contact" className="btn btn-neutral w-[14.5625rem] justify-between px-[1.375rem]">
            Schedule Call <Icon name="arrow-right" size={24} />
          </Link>
          <Link href="/work" className="link-underline text-default">
            View Case Study
          </Link>
        </div>
      </Reveal>

      <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-[minmax(0,18.875rem)_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[18.875rem_16.125rem_minmax(0,1fr)] lg:grid-rows-[17.1875rem] xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-[2.1875rem] xl:-me-4 xl:grid-cols-[18.875rem_minmax(0,1fr)] xl:grid-rows-[17.1875rem_13.5rem]">
        <div className="relative h-[12.5rem] sm:h-auto">
          <img
            src="/photos/hero-team.jpg"
            alt="FlexShip IT studio team"
            className="size-full rounded-3xl rounded-tl-[100%] object-cover"
          />
          <span className="absolute -top-5 right-2 grid size-16 place-items-center rounded-full bg-ink text-primary shadow-float sm:-top-8 sm:right-auto sm:left-[9.625rem] sm:size-[6.75rem]">
            <Icon name="trending-up" size={48} strokeWidth={2.25} className="size-8 sm:size-12" />
          </span>
        </div>

        <div className="flex flex-col rounded-3xl bg-muted px-4 pt-6 pb-5 sm:px-6 sm:pt-10 sm:pb-9">
          <p className="display mb-0 text-[3.25rem] leading-[0.8] tracking-[-0.06em] sm:text-[5.5rem]">120+</p>
          <p className="mt-4 mb-0 text-sm leading-[1.4] text-[#5c5d5f] sm:mt-8 sm:text-[1.0625rem]">
            projects across ads, SEO, web, and dropshipping stores that brands trust us with
          </p>
          <div
            className="progress mt-5 h-1.5 rounded-none bg-emphasis pt-0 sm:mt-8 xl:mt-auto"
            role="progressbar"
            aria-label="Client retention"
            aria-valuenow={67}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="progress-bar rounded-none bg-ink" style={{ width: "67%" }} />
          </div>
        </div>

        <div className="panel-dark relative col-span-2 flex min-h-[13.5rem] overflow-hidden rounded-3xl bg-[url(/images/bg-1.png)] bg-left lg:col-span-1 lg:max-xl:flex-col xl:col-span-2">
          <div className="relative z-1 self-center py-8 ps-8 pe-4 lg:max-xl:self-start lg:max-xl:pb-0">
            <p className="mb-3 flex items-center gap-3 text-[0.9375rem] font-medium tracking-[-0.03em]">
              <span className="h-px w-[3.3125rem] bg-white" />
              Leads that become successful
            </p>
            <h2 className="heading mb-0 max-w-[17rem] text-[2rem] leading-[1.3] font-medium">
              Traffic is not the goal. Leads and sales are.
            </h2>
          </div>
          <div
            className="ms-auto hidden items-end gap-2.5 pe-[1.3125rem] sm:flex lg:max-xl:mt-auto lg:max-xl:gap-2"
            aria-hidden="true"
          >
            <span className="hero-bar h-[5.875rem] w-[4.3125rem] bg-primary-light lg:max-xl:h-14 lg:max-xl:w-10" />
            <span className="hero-bar h-[8.4375rem] w-[4.3125rem] bg-primary-dark [animation-delay:0.15s] lg:max-xl:h-20 lg:max-xl:w-10" />
            <span className="hero-bar h-[10.3125rem] w-[4.3125rem] bg-primary-darker [animation-delay:0.3s] lg:max-xl:h-[6.25rem] lg:max-xl:w-10" />
          </div>
        </div>
      </Reveal>

      <Reveal className="flex flex-col items-center gap-x-[3.5rem] gap-y-5 text-center xl:col-start-1 xl:row-start-2 xl:flex-row xl:flex-wrap xl:self-end xl:text-left">
        <p className="mb-0 text-base leading-[1.4] font-medium tracking-[-0.02em] xl:w-[11rem]">
          Trusted by brands across Bangladesh
        </p>
        <ul className="mb-0 flex list-none flex-wrap items-center justify-center gap-3 ps-0 sm:gap-4">
          {sectors.map((sector) => (
            <li
              key={sector}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold tracking-[-0.02em] text-ink"
            >
              {sector}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
