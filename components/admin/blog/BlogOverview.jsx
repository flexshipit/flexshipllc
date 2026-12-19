import Link from "next/link";
import AdminHeader from "@/components/admin/AdminHeader";

export default function BlogOverview({ stats, settings }) {
  const cards = [
    ["Total", stats.total],
    ["Published", stats.published],
    ["Drafts", stats.draft],
    ["Scheduled", stats.scheduled],
    ["AI articles", stats.ai],
    ["Failed jobs", stats.failed],
    ["This month", stats.publishedThisMonth],
    ["Views", stats.views],
  ];
  const max = Math.max(1, ...cards.map(([, value]) => Number(value) || 0));

  return (
    <>
      <AdminHeader
        kicker="Blog · Overview"
        title="Journal"
        text="AI drafts, scheduled posts, and the public dropshipping journal."
        action={
          <Link href="/admin/blog/generate" className="admin-save">
            Generate
          </Link>
        }
      />
      <div className="admin-blog-stats">
        {cards.map(([label, value]) => (
          <article key={label} className="admin-stat">
            <p className="admin-kicker">{label}</p>
            <strong>{value}</strong>
            <span className="admin-blog-bar" style={{ width: `${Math.max(8, (Number(value) / max) * 100)}%` }} />
          </article>
        ))}
      </div>
      <div className="admin-card" style={{ marginTop: "1rem" }}>
        <h2>Automation</h2>
        <p>
          {settings.enabled ? "Enabled" : "Disabled"} · {settings.postsPerDay} post/day · {settings.publishTime}{" "}
          {settings.timezone}
        </p>
        <p>Last success: {settings.lastSuccessAt || "None yet"}</p>
        <p>
          <Link href="/admin/blog/automation">Open automation settings</Link>
        </p>
      </div>
    </>
  );
}
