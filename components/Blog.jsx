import Link from "next/link";
import { posts } from "@/lib/site";
import { cx } from "@/lib/cx";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Blog() {
  return (
    <section
      id="services"
      className="mx-auto max-w-(--container-page) px-5 pt-16 pb-16 md:px-10 lg:pt-[4.25rem] lg:pb-[7.9375rem] xl:px-20"
    >
      <Reveal className="grid gap-8 lg:grid-cols-2 lg:gap-6 xl:grid-cols-[minmax(0,1fr)_34.75rem]">
        <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">
          LLC, dropshipping & digital marketing that grow traffic and increase revenue
        </h2>
        <div>
          <p className="mb-0 text-base leading-[1.8] text-subtle">
            Paid ads, SEO, and websites from one studio. The campaign and the page are planned together — with
            dropshipping ops and an LLC-ready brand sitting in the same plan.
          </p>
          <Link href="/insights" className="btn btn-outline-neutral mt-10 px-14">
            See more
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-[3.375rem] lg:grid-cols-3" id="blog">
        {posts.map((post, i) => (
          <Reveal
            as="article"
            key={post.slug}
            className="group/post relative flex flex-col rounded-3xl bg-white p-6 last:md:max-lg:col-span-2 sm:p-8 lg:p-6 xl:p-8"
          >
            <div className="flex items-center justify-between">
              <span className={cx("size-3.5 rounded-full", post.color)} aria-hidden="true" />
              <span className="text-base text-subtle">{post.readTime}</span>
            </div>
            <h3 className="heading mt-4 mb-0 text-[1.5rem] leading-[1.4] lg:text-[1.375rem] xl:text-[1.75rem]">
              <Link href={`/insights/${post.slug}`} className="text-default no-underline after:absolute after:inset-0 hover:text-default">
                {post.title}
              </Link>
            </h3>
            <div className="mt-auto flex items-end justify-between gap-6 pt-7">
              <p className="mb-0 line-clamp-3 max-w-[18rem] text-base leading-[1.4] text-subtle group-last/post:md:max-lg:max-w-[36rem]">
                {post.excerpt}
              </p>
              <span
                className={cx(
                  "btn btn-arrow pointer-events-none shrink-0",
                  i === 0 ? "btn-neutral" : "btn-outline-neutral group-hover/post:bg-ink group-hover/post:text-white",
                )}
                aria-hidden="true"
              >
                <Icon name="arrow-right" size={24} />
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
