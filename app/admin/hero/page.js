import ObjectEditor from "@/components/admin/ObjectEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminHeroPage() {
  const { hero } = await getContentFresh();
  return (
    <ObjectEditor
      kicker="03 · Hero"
      title="Hero"
      text="The first screen. The portrait updates the moment you choose a file."
      section="hero"
      value={hero}
      fields={[
        { key: "title", label: "Title", type: "textarea", rows: 3 },
        { key: "text", label: "Text", type: "textarea" },
        { key: "primaryCta", label: "Primary CTA" },
        { key: "primaryHref", label: "Primary link" },
        { key: "secondaryCta", label: "Secondary CTA" },
        { key: "secondaryHref", label: "Secondary link" },
        { key: "image", label: "Portrait", type: "image" },
        { key: "imageAlt", label: "Portrait alt" },
        { key: "stat", label: "Stat" },
        { key: "statText", label: "Stat text", type: "textarea" },
        { key: "panelEyebrow", label: "Panel eyebrow" },
        { key: "panelTitle", label: "Panel title" },
        { key: "trustLabel", label: "Trust label" },
      ]}
    />
  );
}
