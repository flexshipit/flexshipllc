import ArticleTable from "@/components/admin/blog/ArticleTable";
import { listAdminPosts, listCategories, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogArticlesPage() {
  await readyAdminBlog();
  const [initial, categories] = await Promise.all([listAdminPosts({ limit: 50 }), listCategories({ includeInactive: true })]);
  return <ArticleTable initial={initial} categories={categories} />;
}
