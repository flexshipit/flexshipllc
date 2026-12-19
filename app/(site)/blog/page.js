import { Suspense } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ArticleCard from "@/components/blog/ArticleCard";
import { getBlogIndex } from "@/lib/blog/public";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  return {
    title: "Blog",
    description: "Dropshipping, marketplace, and ecommerce growth articles from FlexShip IT LLC.",
    alternates: { canonical: "/blog" },
  };
}

async function BlogIndexResults({ searchParams }) {
  const params = await searchParams;
  const q = String(params?.q || "");
  const page = Number(params?.page) || 1;
  const [{ items, total, limit, categories, popular }, content] = await Promise.all([
    getBlogIndex({ q, page, limit: 9 }),
    getContent(),
  ]);
  const featured = items[0];
  const pages = Math.max(1, Math.ceil(total / (limit || 9)));

  return (
    <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
      <form className="blog-search" action="/blog">
        <input name="q" defaultValue={q} placeholder="Search articles" />
        <button type="submit" className="btn btn-neutral">
          Search
        </button>
      </form>
      <nav className="blog-cats" aria-label="Categories">
        {categories.map((category) => (
          <Link key={category.slug} href={`/blog/category/${category.slug}`}>
            {category.name}
          </Link>
        ))}
      </nav>
      {featured && (
        <div className="blog-featured">
          <ArticleCard post={featured} />
        </div>
      )}
      <div className="blog-grid">
        {items.slice(featured ? 1 : 0).map((post) => (
          <ArticleCard key={post.slug} post={post} />
        ))}
      </div>
      {!items.length && <p>No published articles yet.</p>}
      {popular.length > 0 && (
        <aside className="blog-popular">
          <h2>Popular</h2>
          <ul>
            {popular.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      {pages > 1 && (
        <p className="blog-pager">
          {page > 1 && <Link href={`/blog?page=${page - 1}${q ? `&q=${encodeURIComponent(q)}` : ""}`}>Previous</Link>}
          <span>
            Page {page} of {pages}
          </span>
          {page < pages && <Link href={`/blog?page=${page + 1}${q ? `&q=${encodeURIComponent(q)}` : ""}`}>Next</Link>}
        </p>
      )}
      <p className="mt-10">
        <Link href="/contact">{content.insightsPage?.cta || "Book a free discovery call"}</Link>
      </p>
    </section>
  );
}

export default function BlogIndexPage({ searchParams }) {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Dropshipping notes for operators."
        text="Marketplace selling, product research, fulfillment, and growth — written for people running stores."
      />
      <Suspense fallback={<p className="mx-auto max-w-(--container-page) px-5">Loading articles…</p>}>
        <BlogIndexResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}
