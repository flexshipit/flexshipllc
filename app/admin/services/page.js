import ServicesEditor from "@/components/admin/ServicesEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminServicesPage() {
  const content = await getContentFresh();
  return <ServicesEditor content={content} />;
}
