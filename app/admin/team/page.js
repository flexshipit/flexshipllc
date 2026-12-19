import CollectionEditor from "@/components/admin/CollectionEditor";
import { getContentFresh } from "@/lib/content";

export const instant = false;

export default async function AdminTeamPage() {
  const { team } = await getContentFresh();
  return (
    <CollectionEditor
      kicker="07 · Team"
      title="Team"
      text="The people who run the work. Photos, roles, and contact details."
      section="team"
      items={team}
      fields={[
        { key: "id", label: "ID" },
        { key: "name", label: "Name" },
        { key: "role", label: "Role" },
        { key: "department", label: "Department" },
        { key: "email", label: "Email" },
        { key: "phones", label: "Phones" },
        { key: "experience", label: "Experience" },
        { key: "since", label: "Since" },
        { key: "image", label: "Photo", type: "image" },
        { key: "bio", label: "Bio", type: "textarea" },
        { key: "note", label: "Studio note", type: "textarea" },
      ]}
    />
  );
}
