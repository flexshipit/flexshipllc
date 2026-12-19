import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { mongoUri } from "@/lib/db";
import {
  getCategoryBySlug,
  getPostBySlug,
  getTagBySlug,
  listCategories,
  listPopularPosts,
  listAllPublishedSlugs,
  listPublishedPosts,
  listRelatedPosts,
  listTags,
  publishDueScheduledPosts,
} from "./store";

async function ready() {
  if (!mongoUri()) return false;
  try {
    await publishDueScheduledPosts();
    return true;
  } catch {
    return false;
  }
}

export async function getBlogIndex(filters = {}) {
  "use cache";
  cacheTag("blog");
  if (!mongoUri()) {
    cacheLife("minutes");
    return { items: [], total: 0, page: 1, limit: 9, categories: [], popular: [] };
  }
  cacheLife("minutes");
  if (!(await ready())) return { items: [], total: 0, page: 1, limit: 9, categories: [], popular: [] };
  const [list, categories, popular] = await Promise.all([
    listPublishedPosts(filters),
    listCategories(),
    listPopularPosts(5),
  ]);
  return { ...list, categories, popular };
}

export async function getPublishedArticle(slug) {
  "use cache";
  cacheTag("blog");
  cacheLife("minutes");
  if (!mongoUri()) return null;
  if (!(await ready())) return null;
  const post = await getPostBySlug(slug, { publishedOnly: true });
  if (!post) return null;
  const related = await listRelatedPosts(post, 3);
  const category = post.categorySlug ? await getCategoryBySlug(post.categorySlug) : null;
  return { post, related, category };
}

export async function getCategoryArchive(slug, page = 1) {
  "use cache";
  cacheTag("blog");
  cacheLife("minutes");
  if (!mongoUri()) return null;
  const category = await getCategoryBySlug(slug);
  if (!category || category.status !== "active") return null;
  const list = await listPublishedPosts({ categorySlug: slug, page, limit: 9 });
  return { category, ...list };
}

export async function getTagArchive(slug, page = 1) {
  "use cache";
  cacheTag("blog");
  cacheLife("minutes");
  if (!mongoUri()) return null;
  const tag = await getTagBySlug(slug);
  if (!tag) return null;
  const list = await listPublishedPosts({ tag: slug, page, limit: 9 });
  return { tag, ...list };
}

export async function getPublishedSlugs() {
  if (!mongoUri()) return { posts: [], categories: [], tags: [] };
  try {
    const [posts, categories, tags] = await Promise.all([listAllPublishedSlugs(), listCategories(), listTags()]);
    return {
      posts,
      categories: categories.map((item) => item.slug),
      tags: tags.map((item) => item.slug),
    };
  } catch {
    return { posts: [], categories: [], tags: [] };
  }
}
