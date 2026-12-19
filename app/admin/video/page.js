import VideoEditor from "@/components/admin/VideoEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminVideoPage() {
  const { about } = await getContentFresh();
  return <VideoEditor about={about} />;
}
