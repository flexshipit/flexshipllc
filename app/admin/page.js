import Link from "next/link";
import AdminHeader from "@/components/admin/AdminHeader";
import DashboardSave from "@/components/admin/DashboardSave";
import { getContentFresh } from "@/lib/content";
import { getInbox } from "@/lib/inbox";

export const instant = false;

export default async function AdminDashboardPage() {
  const content = await getContentFresh();
  const inbox = await getInbox();
  const latest = inbox.contacts[0];
  const portrait = content.team[0];
  const signals = [
    { label: "Portrait", href: "/admin/hero", on: Boolean(content.hero.image) },
    { label: "Work", href: "/admin/work", on: content.cases.length > 0 },
    { label: "Team", href: "/admin/team", on: content.team.length > 0 },
    { label: "Logo", href: "/admin/brand", on: Boolean(content.site.logo) },
    { label: "Pixel", href: "/admin/nav", on: Boolean(content.connect?.pixelId) },
    { label: "Mailbox", href: "/admin/nav", on: Boolean(content.connect?.mailHost) },
  ];
  const signalsOn = signals.filter((item) => item.on).length;
  const cells = Array.from({ length: 16 }, (_, i) => i < signalsOn + 4);

  return (
    <>
      <DashboardSave />
      <AdminHeader
        kicker={`${content.site.location?.split(",")[0] || "Gopalganj"} · ${content.site.legalName || "FlexShip IT"}`}
        title="Studio"
        text="The live site, the people on it, and what still needs connecting."
      />
      <div className="admin-mosaic">
        <article className="admin-tile admin-tile-portrait">
          <img src={portrait?.image || content.hero.image} alt="" />
          <div>
            <p className="admin-tile-kicker">FIG. 01 — STUDIO</p>
            <h2>{content.site.legalName}</h2>
            <p>
              {(content.site.legalName || "FLEXSHIP IT").toUpperCase()} · {(content.site.market || "US").toUpperCase()} ·{" "}
              {(content.site.location || "").toUpperCase()}
            </p>
            <Link href="/admin/hero">Edit hero</Link>
          </div>
        </article>
        <Link href="/admin/work" className="admin-tile admin-tile-preview">
          <img src={content.cases[0]?.image || content.hero.image} alt="" />
          <div className="admin-tile-preview-copy">
            <strong>{content.cases[0]?.title || content.site.name}</strong>
            <span>
              {content.cases[0]?.year || "2026"} · {content.cases[0]?.client || "Agency"}
            </span>
          </div>
        </Link>
        <Link href="/admin/inbox" className="admin-tile admin-tile-inbox">
          <p className="admin-tile-kicker">Inbox</p>
          <strong>{String(inbox.contacts.length).padStart(2, "0")}</strong>
          <p>{latest?.message || "No briefs waiting on the desk."}</p>
          <span>{latest ? `${latest.name} · ${latest.lane || "brief"}` : "Open inbox"}</span>
        </Link>
        <article className="admin-tile admin-tile-latest">
          <div className="admin-tile-head">
            <h2>Latest</h2>
            <Link href="/admin/inbox">All</Link>
          </div>
          <ul>
            <li>
              <span>Newsletter</span>
              <p>{inbox.newsletter[0]?.email || "Please add this address to the monthly note."}</p>
            </li>
            <li>
              <span>{latest?.name || "Inbox"}</span>
              <p>{latest?.message || "No contact briefs yet."}</p>
            </li>
          </ul>
        </article>
        <article className="admin-tile admin-tile-signals">
          <div className="admin-tile-head">
            <p className="admin-tile-kicker">Signals</p>
            <strong>
              {String(signalsOn).padStart(2, "0")}/<em>06</em>
            </strong>
          </div>
          <div className="admin-signal-grid">
            {cells.map((on, i) => (
              <span key={i} className={on ? "is-on" : ""} />
            ))}
          </div>
          <ul className="admin-signal-list">
            {signals.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                <Link href={item.href}>{item.on ? "Live" : "Open"}</Link>
              </li>
            ))}
          </ul>
        </article>
        <article className="admin-tile admin-tile-team">
          <div className="admin-tile-head">
            <h2>Team</h2>
            <Link href="/admin/team">+</Link>
          </div>
          <div className="admin-team-row">
            {content.team.slice(0, 3).map((person) => (
              <Link key={person.id} href="/admin/team">
                <img src={person.image} alt={person.name} />
                <strong>{person.name}</strong>
                <span>{person.role}</span>
              </Link>
            ))}
          </div>
          <p className="admin-team-count">{content.team.length}</p>
        </article>
      </div>
    </>
  );
}
