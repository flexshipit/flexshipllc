import ConnectEditor from "@/components/admin/ConnectEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminNavPage() {
  const content = await getContentFresh();
  return <ConnectEditor content={content} />;
}
