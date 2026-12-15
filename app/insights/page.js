import Link from "next/link";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { posts } from "@/lib/site";
import { cx } from "@/lib/cx";

export const metadata = {
  title: "Insights",
  description: "Notes from FlexShip IT LLC on LLC-ready brands, dropshipping operations, and digital marketing.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Insights on LLC, stores, and growth."
        text="Practical notes from the studio — not vanity reports."
      />
      <section className="mx-auto max-w-(--container-page) px-5 pb-8 md:px-10 xl:px-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} as="article" className="group/post relative flex flex-col rounded-3xl bg-white p-8">
              <div className="flex items-center justify-between">
                <span className={cx("size-3.5 rounded-full", post.color)} aria-hidden="true" />
                <span className="text-base text-subtle">{post.readTime}</span>
              </div>
              <h2 className="heading mt-4 mb-0 text-[1.5rem] leading-[1.4]">
                <Link href={`/insights/${post.slug}`} className="text-default no-underline after:absolute after:inset-0">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-4 mb-0 text-base leading-[1.6] text-subtle">{post.excerpt}</p>
              <span
                className={cx(
                  "btn btn-arrow pointer-events-none mt-8",
                  i === 0 ? "btn-neutral" : "btn-outline-neutral",
                )}
                aria-hidden="true"
              >
                <Icon name="arrow-right" size={24} />
              </span>
            </Reveal>
          ))}
        </div>
      </section>
      <Faq />
      <Cta />
    </>
  );
}
