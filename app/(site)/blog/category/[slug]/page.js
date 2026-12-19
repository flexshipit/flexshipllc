import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ArticleCard from "@/components/blog/ArticleCard";
import { getCategoryArchive, getPublishedSlugs } from "@/lib/blog/public";

export async function generateStaticParams() {
  const data = await getPublishedSlugs();
  const slugs = data.categories || [];
  return (slugs.length ? slugs : ["placeholder"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getCategoryArchive(slug);
  if (!data) return { title: "Blog", robots: { index: false, follow: false } };
  return {
    title: data.category.seoTitle || data.category.name,
    description: data.category.seoDescription || data.category.description,
    alternates: { canonical: `/blog/category/${slug}` },
  };
}

export default async function BlogCategoryPage({ params }) {
  const { slug } = await params;
  const data = await getCategoryArchive(slug, 1);
  if (!data) notFound();
  return (
    <>
      <PageHero eyebrow="Category" title={data.category.name} text={data.category.description} />
      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="blog-grid">
          {data.items.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
        {!data.items.length && <p>No published articles in this category yet.</p>}
        <p className="mt-8">
          <Link href="/blog">All articles</Link>
        </p>
      </section>
    </>
  );
}
