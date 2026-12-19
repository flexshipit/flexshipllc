import CollectionEditor from "@/components/admin/CollectionEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminFaqsPage() {
  const { faqs } = await getContentFresh();
  return (
    <CollectionEditor
      kicker="10 · FAQs"
      title="FAQs"
      text="Questions and answers on the homepage and insights page."
      section="faqs"
      items={faqs}
      idKey="q"
      fields={[
        { key: "q", label: "Question" },
        { key: "a", label: "Answer", type: "textarea" },
      ]}
    />
  );
}
