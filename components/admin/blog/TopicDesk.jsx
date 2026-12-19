"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminHeader from "@/components/admin/AdminHeader";
import { generateBlogArticleAction, generateBlogTopicsAction, saveBlogTopicAction } from "@/app/admin/blog/actions";

export default function TopicDesk({ topics, categories }) {
  const router = useRouter();
  const [categorySlug, setCategorySlug] = useState(categories[0]?.slug || "");
  const [status, setStatus] = useState("");

  async function generate() {
    setStatus("Researching topics…");
    try {
      await generateBlogTopicsAction({ categorySlug, count: 8 });
      setStatus("Topics added");
      router.refresh();
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function update(topic, next) {
    await saveBlogTopicAction({ ...topic, ...next });
    router.refresh();
  }

  async function write(topic) {
    setStatus("Generating article…");
    const result = await generateBlogArticleAction({
      topic: topic.title,
      categorySlug: topic.categorySlug,
      topicId: topic.id,
      instructions: topic.angle,
    });
    setStatus(result.error || "Draft created");
    if (result.post) router.push(`/admin/blog/articles/${result.post.id}`);
  }

  return (
    <>
      <AdminHeader kicker="Blog · Topics" title="Research" text="Generate, approve, and turn topics into articles." />
      <div className="admin-blog-toolbar">
        <select value={categorySlug} onChange={(event) => setCategorySlug(event.target.value)}>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
        <button type="button" className="admin-save" onClick={generate}>
          Generate ideas
        </button>
      </div>
      <p className="admin-status">{status}</p>
      <div className="admin-stack">
        {topics.map((topic) => (
          <article key={topic.id} className="admin-card">
            <input defaultValue={topic.title} onBlur={(event) => update(topic, { title: event.target.value })} />
            <p>{topic.angle}</p>
            <p>
              {topic.categorySlug} · {topic.status}
            </p>
            <div className="admin-header-actions">
              <button type="button" className="admin-secondary" onClick={() => update(topic, { status: "approved" })}>
                Approve
              </button>
              <button type="button" className="admin-secondary" onClick={() => update(topic, { status: "rejected" })}>
                Reject
              </button>
              <button type="button" className="admin-secondary" onClick={() => update(topic, { status: "used" })}>
                Mark used
              </button>
              <button type="button" className="admin-save" onClick={() => write(topic)}>
                Generate article
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
