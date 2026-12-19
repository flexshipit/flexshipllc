import BlogOverview from "@/components/admin/blog/BlogOverview";
import { getFreshAdminBlog, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogOverviewPage() {
  await readyAdminBlog();
  const { stats, settings } = await getFreshAdminBlog();
  return <BlogOverview stats={stats} settings={settings} />;
}
