import CollectionEditor from "@/components/admin/CollectionEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminOffersPage() {
  const { services } = await getContentFresh();
  return (
    <CollectionEditor
      kicker="06 · Offers"
      title="Offers"
      text="Service cards on the services page: title, points, links, and icons."
      section="services"
      items={services}
      idKey="slug"
      fields={[
        { key: "slug", label: "Slug" },
        { key: "title", label: "Title" },
        { key: "eyebrow", label: "Eyebrow" },
        { key: "summary", label: "Summary", type: "textarea" },
        { key: "href", label: "Link" },
        { key: "icon", label: "Icon" },
        { key: "points", label: "Points (one per line)", type: "list" },
      ]}
    />
  );
}
