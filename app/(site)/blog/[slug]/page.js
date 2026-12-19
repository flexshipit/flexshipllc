import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/blog/ArticleBody";
import ArticleCard from "@/components/blog/ArticleCard";
import ViewPing from "@/components/blog/ViewPing";
import { getPublishedArticle, getPublishedSlugs } from "@/lib/blog/public";
import { getContent } from "@/lib/content";
import { imageKitTransform } from "@/lib/blog/text";

export async function generateStaticParams() {
  const data = await getPublishedSlugs();
  const slugs = data.posts || [];
  return (slugs.length ? slugs : ["placeholder"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getPublishedArticle(slug);
  if (!data) return { title: "Blog", robots: { index: false, follow: false } };
  const { post } = data;
  const { site } = await getContent();
  const url = post.canonicalUrl || `${site.url}/blog/${post.slug}`;
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      url,
      type: "article",
      images: post.featuredImage?.url ? [{ url: post.featuredImage.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const data = await getPublishedArticle(slug);
  if (!data) notFound();
  const { post, related, category } = data;
  const { site } = await getContent();
  const url = `${site.url}/blog/${post.slug}`;
  const faqs = post.faqs?.length ? post.faqs : post.content?.find((block) => block.type === "faq")?.faqs || [];

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Organization", name: post.author || site.legalName },
    image: post.featuredImage?.url,
    description: post.excerpt,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Blog", item: `${site.url}/blog` },
      category && { "@type": "ListItem", position: 2, name: category.name, item: `${site.url}/blog/category/${category.slug}` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ].filter(Boolean),
  };
  const faqLd = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }
    : null;

  return (
    <>
      <ViewPing slug={post.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <article className="mx-auto max-w-(--container-page) px-5 pt-6 pb-16 md:px-10 xl:px-20">
        <p className="blog-kicker">
          <Link href="/blog">Blog</Link>
          {category && (
            <>
              {" / "}
              <Link href={`/blog/category/${category.slug}`}>{category.name}</Link>
            </>
          )}
        </p>
        <h1 className="display mt-4 mb-0 max-w-[18ch] text-[clamp(2.4rem,1rem+4vw,4.2rem)] leading-[1.08]">{post.title}</h1>
        <p className="mt-5 max-w-[40rem] text-base leading-[1.8] text-subtle">{post.excerpt}</p>
        <p className="blog-meta">
          {post.author} · {post.publishedAt?.slice(0, 10)} · Updated {post.updatedAt?.slice(0, 10)} · {post.readingTime} min read
        </p>
        {post.featuredImage?.url && (
          <figure className="blog-hero-image">
            <img src={imageKitTransform(post.featuredImage.url, 1400)} alt={post.featuredImage.alt || post.title} width={1400} height={788} />
            {(post.featuredImage.caption || post.featuredImage.attribution) && (
              <figcaption>
                {post.featuredImage.caption}
                {post.featuredImage.attribution ? ` · ${post.featuredImage.attribution}` : ""}
              </figcaption>
            )}
          </figure>
        )}
        <div className="blog-layout">
          <nav className="blog-toc" aria-label="Table of contents">
            <p>Contents</p>
            <ol>
              {(post.toc || []).map((item) => (
                <li key={item.id} className={item.level === 3 ? "is-sub" : ""}>
                  <a href={`#${item.id}`}>{item.text}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div>
            <ArticleBody blocks={post.content} />
            {faqs.length > 0 && !(post.content || []).some((block) => block.type === "faq") && (
              <ArticleBody blocks={[{ type: "faq", faqs }]} />
            )}
          </div>
        </div>
        {post.references?.length > 0 && (
          <section className="blog-refs">
            <h2>References</h2>
            <ul>
              {post.references.map((item) => (
                <li key={item.title}>
                  {item.url ? (
                    <a href={item.url} rel="noreferrer" target="_blank">
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="blog-share">
          <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`}>Share on X</a>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>Share on LinkedIn</a>
        </p>
        {related.length > 0 && (
          <section>
            <h2>Related articles</h2>
            <div className="blog-grid">
              {related.map((item) => (
                <ArticleCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
