import CollectionEditor from "@/components/admin/CollectionEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminReviewsPage() {
  const { testimonials } = await getContentFresh();
  return (
    <CollectionEditor
      kicker="08 · Reviews"
      title="Reviews"
      text="Quotes shown on the homepage."
      section="testimonials"
      items={testimonials}
      idKey="name"
      fields={[
        { key: "quote", label: "Quote", type: "textarea" },
        { key: "name", label: "Name" },
        { key: "role", label: "Role" },
        { key: "avatar", label: "Avatar", type: "image" },
      ]}
    />
  );
}
