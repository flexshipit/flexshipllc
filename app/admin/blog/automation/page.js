import AutomationForm from "@/components/admin/blog/AutomationForm";
import { getAutomationSettings, listCategories, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogAutomationPage() {
  await readyAdminBlog();
  const [settings, categories] = await Promise.all([getAutomationSettings(), listCategories()]);
  return <AutomationForm settings={settings} categories={categories} />;
}
