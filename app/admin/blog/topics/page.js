import TopicDesk from "@/components/admin/blog/TopicDesk";
import { listCategories, listTopics, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogTopicsPage() {
  await readyAdminBlog();
  const [topics, categories] = await Promise.all([listTopics(), listCategories()]);
  return <TopicDesk topics={topics} categories={categories} />;
}
