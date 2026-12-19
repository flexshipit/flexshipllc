import ArticleEditor from "@/components/admin/blog/ArticleEditor";
import { listCategories, listTags, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogNewPage() {
  await readyAdminBlog();
  const [categories, tags] = await Promise.all([listCategories({ includeInactive: true }), listTags()]);
  return <ArticleEditor categories={categories} tags={tags} />;
}
