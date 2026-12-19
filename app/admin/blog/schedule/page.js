import Link from "next/link";
import AdminHeader from "@/components/admin/AdminHeader";
import { listScheduledPosts, readyAdminBlog } from "@/lib/blog/store";

export const instant = false;

export default async function AdminBlogSchedulePage() {
  await readyAdminBlog();
  const items = await listScheduledPosts();
  return (
    <>
      <AdminHeader kicker="Blog · Schedule" title="Queue" text="Scheduled articles publish when their time arrives." />
      <div className="admin-stack">
        {items.map((item) => (
          <article key={item.id} className="admin-card">
            <h2>{item.title}</h2>
            <p>{item.scheduledAt}</p>
            <Link href={`/admin/blog/articles/${item.id}`}>Edit</Link>
          </article>
        ))}
        {!items.length && <p>No scheduled articles.</p>}
      </div>
    </>
  );
}
