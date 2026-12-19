import Link from "next/link";
import { imageKitTransform } from "@/lib/blog/text";

export default function ArticleCard({ post }) {
  return (
    <article className="blog-card">
      {post.featuredImage?.url && (
        <img
          src={imageKitTransform(post.featuredImage.url, 800)}
          alt={post.featuredImage.alt || post.title}
          loading="lazy"
          width={800}
          height={450}
        />
      )}
      <p className="blog-kicker">
        {post.categorySlug} · {post.readingTime || 1} min read
      </p>
      <h2>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p>{post.excerpt}</p>
      <time dateTime={post.publishedAt}>{post.publishedAt ? post.publishedAt.slice(0, 10) : ""}</time>
    </article>
  );
}
