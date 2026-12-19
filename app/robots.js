import { getContent } from "@/lib/content";

export default async function robots() {
  const { site } = await getContent();
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
