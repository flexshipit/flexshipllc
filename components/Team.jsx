import { defaultContent } from "@/lib/defaults";
import Reveal from "./Reveal";

export default function Team({
  team = defaultContent.team,
  teamSection = defaultContent.teamSection,
  compact = false,
  showIntro = true,
}) {
  const people = compact ? team.slice(0, 3) : team;

  return (
    <section id="team" className="mx-auto max-w-(--container-page) px-5 py-16 md:px-10 xl:px-20">
      {showIntro && (
        <Reveal>
          <p className="mb-4 flex items-center gap-3 text-[0.9375rem] font-medium tracking-[-0.03em]">
            <span className="h-px w-[3.3125rem] bg-ink" />
            {teamSection.eyebrow}
          </p>
          <h2 className="display mb-0 max-w-[16ch] text-[clamp(2.4rem,1.2rem+3.4vw,4.75rem)] leading-[0.95] uppercase">
            {teamSection.title}
          </h2>
          <p className="mt-6 mb-0 max-w-[36rem] text-base leading-[1.8] text-subtle">{teamSection.text}</p>
        </Reveal>
      )}

      <div className="mt-14 space-y-16 lg:space-y-24">
        {people.map((person) => (
          <Reveal key={person.id || person.email}>
            <article className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[1.75rem] bg-night">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="aspect-[4/4.4] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="heading mb-0 text-[1.35rem]">{person.name}</h3>
                  <p className="mb-0 text-[0.7rem] font-medium tracking-[0.12em] text-subtle uppercase">
                    {person.role}
                  </p>
                </div>
                <a
                  href={`mailto:${person.email}`}
                  className="btn btn-neutral mt-4 w-full justify-center"
                >
                  Email
                </a>
              </div>
              <div className="flex flex-col lg:col-span-7">
                <div className="space-y-5">
                  <p className="mb-0 text-[1.2rem] leading-[1.6] font-medium sm:text-[1.35rem]">{person.bio}</p>
                  <p className="mb-0 text-[1.2rem] leading-[1.6] font-medium sm:text-[1.35rem]">{person.note}</p>
                </div>
                <div className="mt-auto grid gap-6 border-y border-muted pt-8 pb-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-1 text-[0.7rem] font-medium tracking-[0.12em] text-subtle uppercase">Department</p>
                    <p className="mb-4 text-base font-semibold">{person.department}</p>
                    <p className="mb-1 text-[0.7rem] font-medium tracking-[0.12em] text-subtle uppercase">Experience</p>
                    <p className="mb-0 text-base font-semibold">{person.experience}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-[0.7rem] font-medium tracking-[0.12em] text-subtle uppercase">Contact</p>
                    <p className="mb-1 text-base font-semibold">{person.phones}</p>
                    <a href={`mailto:${person.email}`} className="text-base font-semibold text-default no-underline">
                      {person.email}
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
