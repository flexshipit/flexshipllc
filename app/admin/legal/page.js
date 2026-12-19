import ObjectEditor from "@/components/admin/ObjectEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminLegalPage() {
  const { legal } = await getContentFresh();
  return (
    <ObjectEditor
      kicker="16 · Legal"
      title="Legal"
      text="Privacy, terms, and cookie copy."
      section="legal"
      value={legal}
      fields={[
        { key: "privacyEyebrow", label: "Privacy eyebrow" },
        { key: "privacyTitle", label: "Privacy title" },
        { key: "privacyText", label: "Privacy intro", type: "textarea" },
        { key: "privacy", label: "Privacy policy", type: "textarea", rows: 8 },
        { key: "termsEyebrow", label: "Terms eyebrow" },
        { key: "termsTitle", label: "Terms title" },
        { key: "termsText", label: "Terms intro", type: "textarea" },
        { key: "terms", label: "Terms of service", type: "textarea", rows: 8 },
        { key: "cookiesEyebrow", label: "Cookies eyebrow" },
        { key: "cookiesTitle", label: "Cookies title" },
        { key: "cookiesText", label: "Cookies intro", type: "textarea" },
        { key: "cookies", label: "Cookie policy", type: "textarea", rows: 8 },
      ]}
    />
  );
}
