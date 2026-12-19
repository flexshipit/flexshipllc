import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import Team from "@/components/Team";
import { getContent } from "@/lib/content";

export async function generateMetadata() {
  const { teamSection } = await getContent();
  return { title: "Team", description: teamSection.text };
}

export default async function TeamPage() {
  const content = await getContent();
  return (
    <>
      <PageHero eyebrow={content.teamSection.eyebrow} title={content.teamSection.title} text={content.teamSection.text} />
      <Team team={content.team} teamSection={content.teamSection} showIntro={false} />
      <Cta heading={content.cta.heading} button={content.cta.button} />
    </>
  );
}
