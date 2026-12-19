import CollectionEditor from "@/components/admin/CollectionEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminPostsPage() {
  const { posts } = await getContentFresh();
  return (
    <CollectionEditor
      kicker="09 · Posts"
      title="Posts"
      text="Insights articles on the public site."
      section="posts"
      items={posts}
      idKey="slug"
      fields={[
        { key: "slug", label: "Slug" },
        { key: "title", label: "Title" },
        { key: "excerpt", label: "Excerpt", type: "textarea" },
        { key: "body", label: "Body", type: "textarea", rows: 8 },
        { key: "readTime", label: "Read time" },
        { key: "color", label: "Dot color class" },
      ]}
    />
  );
}
