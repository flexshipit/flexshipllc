import { notFound } from "next/navigation";
import Link from "next/link";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { getContent } from "@/lib/content";

export async function generateStaticParams() {
  try {
    const { posts } = await getContent();
    return posts.map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { posts } = await getContent();
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) return { title: "Insights" };
  return { title: post.title, description: post.excerpt };
}

export default async function InsightPage({ params }) {
  const { slug } = await params;
  const content = await getContent();
  const post = content.posts.find((entry) => entry.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero eyebrow={post.readTime} title={post.title} text={post.excerpt} />
      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="max-w-[40rem] rounded-[2rem] bg-white p-8 text-base leading-[1.8] text-subtle sm:p-12">
          <p className="mb-0 whitespace-pre-line">{post.body}</p>
          <Link href="/contact" className="link-underline mt-8 inline-block text-default">
            {content.insightsPage.cta || "Book a free discovery call"}
          </Link>
        </div>
      </section>
      <Cta heading={content.cta.heading} button={content.cta.button} />
    </>
  );
}
