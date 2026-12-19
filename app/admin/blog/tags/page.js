import TaxonomyDesk from "@/components/admin/blog/TaxonomyDesk";
import { listTags, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogTagsPage() {
  await readyAdminBlog();
  const items = await listTags();
  return <TaxonomyDesk kind="tag" items={items} />;
}
