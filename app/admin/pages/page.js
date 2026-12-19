import PagesEditor from "@/components/admin/PagesEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminPagesPage() {
  const content = await getContentFresh();
  return <PagesEditor content={content} />;
}
