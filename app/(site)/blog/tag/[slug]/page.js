import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ArticleCard from "@/components/blog/ArticleCard";
import { getPublishedSlugs, getTagArchive } from "@/lib/blog/public";

export async function generateStaticParams() {
  const data = await getPublishedSlugs();
  const slugs = data.tags || [];
  return (slugs.length ? slugs : ["placeholder"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getTagArchive(slug);
  if (!data) return { title: "Blog", robots: { index: false, follow: false } };
  return {
    title: data.tag.name,
    description: data.tag.description || `${data.tag.name} articles`,
    alternates: { canonical: `/blog/tag/${slug}` },
  };
}

export default async function BlogTagPage({ params }) {
  const { slug } = await params;
  const data = await getTagArchive(slug);
  if (!data) notFound();
  return (
    <>
      <PageHero eyebrow="Tag" title={data.tag.name} text={data.tag.description || "Articles with this tag."} />
      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="blog-grid">
          {data.items.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
        <p className="mt-8">
          <Link href="/blog">All articles</Link>
        </p>
      </section>
    </>
  );
}
