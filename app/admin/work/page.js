import CollectionEditor from "@/components/admin/CollectionEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminWorkPage() {
  const { cases } = await getContentFresh();
  return (
    <CollectionEditor
      kicker="04 · Work"
      title="Work"
      text="Add, edit, and delete case studies on the public site."
      section="cases"
      items={cases}
      idKey="slug"
      fields={[
        { key: "slug", label: "Slug" },
        { key: "title", label: "Title" },
        { key: "client", label: "Client" },
        { key: "year", label: "Year", type: "number" },
        { key: "category", label: "Category (dropshipping, marketing, web)" },
        { key: "image", label: "Image", type: "image" },
        { key: "summary", label: "Summary", type: "textarea" },
        { key: "body", label: "Body", type: "textarea", rows: 8 },
      ]}
    />
  );
}
