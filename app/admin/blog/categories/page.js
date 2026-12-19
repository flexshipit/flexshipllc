import TaxonomyDesk from "@/components/admin/blog/TaxonomyDesk";
import { listCategories, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogCategoriesPage() {
  await readyAdminBlog();
  const items = await listCategories({ includeInactive: true });
  return <TaxonomyDesk kind="category" items={items} />;
}
