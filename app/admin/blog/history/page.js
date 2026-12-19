import AdminHeader from "@/components/admin/AdminHeader";
import { listGenerationLogs, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogHistoryPage() {
  await readyAdminBlog();
  const logs = await listGenerationLogs(80);
  return (
    <>
      <AdminHeader kicker="Blog · History" title="Runs" text="Generation attempts, models, and failures. Secrets are never stored here." />
      <div className="admin-stack">
        {logs.map((log) => (
          <article key={log.id} className="admin-card">
            <h2>{log.topic || "Generation"}</h2>
            <p>
              {log.status} · {log.model} · {log.createdAt}
            </p>
            {log.error && <p>{log.error}</p>}
            {log.tokenUsage && <p>Tokens: {log.tokenUsage.totalTokens || 0}</p>}
          </article>
        ))}
        {!logs.length && <p>No generation history yet.</p>}
      </div>
    </>
  );
}
