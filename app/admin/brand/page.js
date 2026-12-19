import ObjectEditor from "@/components/admin/ObjectEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminBrandPage() {
  const { site } = await getContentFresh();
  return (
    <ObjectEditor
      kicker="02 · Brand"
      title="Brand"
      text="Name, logo, contact details, and the public site identity."
      section="site"
      value={site}
      fields={[
        { key: "name", label: "Name" },
        { key: "legalName", label: "Legal name" },
        { key: "title", label: "Site title" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "logo", label: "Logo", type: "image" },
        { key: "favicon", label: "Favicon", type: "image" },
        { key: "url", label: "Site URL" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
        { key: "phoneHref", label: "Phone link" },
        { key: "whatsapp", label: "WhatsApp link" },
        { key: "location", label: "Location" },
        { key: "market", label: "Market" },
        { key: "reply", label: "Reply line" },
        { key: "callCta", label: "Call CTA" },
        { key: "headerCta", label: "Header CTA" },
      ]}
    />
  );
}
