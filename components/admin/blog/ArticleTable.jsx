"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AdminHeader from "@/components/admin/AdminHeader";
import { bulkBlogPostsAction } from "@/app/admin/blog/actions";

export default function ArticleTable({ initial, categories }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState("");

  const items = useMemo(() => {
    return (initial.items || []).filter((item) => {
      if (status && item.status !== status) return false;
      if (category && item.categorySlug !== category) return false;
      if (q && !`${item.title} ${item.slug}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [initial.items, q, status, category]);

  function toggle(id) {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  async function run(action) {
    if (!selected.length) return;
    if (action === "delete" && !window.confirm("Delete the selected articles?")) return;
    const result = await bulkBlogPostsAction(selected, action);
    setMessage(result.error || "Updated");
    setSelected([]);
    router.refresh();
  }

  return (
    <>
      <AdminHeader kicker="Blog · Articles" title="All articles" text="Search, filter, and publish the journal." />
      <div className="admin-blog-toolbar">
        <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search title or slug" />
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">All statuses</option>
          {["draft", "generating", "needs_attention", "scheduled", "published", "archived"].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
        <button type="button" className="admin-secondary" onClick={() => run("publish")}>
          Publish
        </button>
        <button type="button" className="admin-secondary" onClick={() => run("draft")}>
          Draft
        </button>
        <button type="button" className="admin-danger" onClick={() => run("delete")}>
          Delete
        </button>
      </div>
      <p className="admin-status">{message}</p>
      <div className="admin-card admin-blog-table-wrap">
        <table className="admin-blog-table">
          <thead>
            <tr>
              <th></th>
              <th>Title</th>
              <th>Category</th>
              <th>Author</th>
              <th>Status</th>
              <th>Source</th>
              <th>Published</th>
              <th>Updated</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} />
                </td>
                <td>{item.title}</td>
                <td>{item.categorySlug}</td>
                <td>{item.author}</td>
                <td>{item.status}</td>
                <td>{item.source}</td>
                <td>{item.publishedAt ? item.publishedAt.slice(0, 10) : "—"}</td>
                <td>{item.updatedAt ? item.updatedAt.slice(0, 10) : "—"}</td>
                <td>
                  <Link href={`/admin/blog/articles/${item.id}`}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
