import { getPublishedSlugs } from "@/lib/blog/public";
import { getContent } from "@/lib/content";
import { routes } from "@/lib/site";

export default async function sitemap() {
  const { cases, posts, site } = await getContent();
  const blog = await getPublishedSlugs();
  const lastModified = "2026-12-19";
  const staticUrls = routes.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
  const work = cases.map((item) => ({
    url: `${site.url}/work/${item.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const insights = posts.map((post) => ({
    url: `${site.url}/insights/${post.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));
  const journal = (blog.posts || []).map((slug) => ({
    url: `${site.url}/blog/${slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.6,
  }));
  const blogCategories = (blog.categories || []).map((slug) => ({
    url: `${site.url}/blog/category/${slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.4,
  }));
  return [...staticUrls, ...work, ...insights, ...journal, ...blogCategories];
}
