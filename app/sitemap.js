import { getContent } from "@/lib/content";
import { routes } from "@/lib/site";

export default async function sitemap() {
  const { cases, posts, site } = await getContent();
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
  return [...staticUrls, ...work, ...insights];
}
