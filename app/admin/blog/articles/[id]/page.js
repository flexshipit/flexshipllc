import { notFound } from "next/navigation";
import ArticleEditor from "@/components/admin/blog/ArticleEditor";
import { getPostById, listCategories, listTags, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogEditPage({ params }) {
  await readyAdminBlog();
  const { id } = await params;
  const [post, categories, tags] = await Promise.all([
    getPostById(id),
    listCategories({ includeInactive: true }),
    listTags(),
  ]);
  if (!post) notFound();
  return <ArticleEditor post={post} categories={categories} tags={tags} />;
}
