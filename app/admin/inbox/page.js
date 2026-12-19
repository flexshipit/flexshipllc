import InboxClient from "@/components/admin/InboxClient";
import { getInbox } from "@/lib/inbox";

export const instant = false;

export default async function AdminInboxPage() {
  const inbox = await getInbox();
  return <InboxClient inbox={inbox} />;
}
