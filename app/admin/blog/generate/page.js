import GeneratorForm from "@/components/admin/blog/GeneratorForm";
import { listCategories, listTopics, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogGeneratePage() {
  await readyAdminBlog();
  const [categories, topics] = await Promise.all([listCategories(), listTopics("approved")]);
  return <GeneratorForm categories={categories} topics={topics} />;
}
