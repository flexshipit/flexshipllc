import ContactEditor from "@/components/admin/ContactEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminContactPage() {
  const content = await getContentFresh();
  return <ContactEditor content={content} />;
}
