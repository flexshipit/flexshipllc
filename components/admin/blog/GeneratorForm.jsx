"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminHeader from "@/components/admin/AdminHeader";
import { generateBlogArticleAction, regenerateBlogSectionAction } from "@/app/admin/blog/actions";

export default function GeneratorForm({ categories, topics }) {
  const router = useRouter();
  const [categorySlug, setCategorySlug] = useState(categories[0]?.slug || "");
  const [topic, setTopic] = useState("");
  const [topicId, setTopicId] = useState("");
  const [audience, setAudience] = useState("US dropshipping operators");
  const [length, setLength] = useState("2000-3000");
  const [instructions, setInstructions] = useState("");
  const [status, setStatus] = useState("");
  const [post, setPost] = useState(null);

  async function generate() {
    setStatus("Generating article and images… this can take a few minutes.");
    const result = await generateBlogArticleAction({ topic, categorySlug, audience, length, instructions, topicId });
    if (result.error) {
      setStatus(result.error);
      return;
    }
    setPost(result.post);
    setStatus(result.post.status === "needs_attention" ? result.post.attentionReason : "Draft ready");
    router.refresh();
  }

  async function regen(heading) {
    if (!post?.id) return;
    setStatus(`Regenerating ${heading}…`);
    const result = await regenerateBlogSectionAction(post.id, heading);
    if (result.error) setStatus(result.error);
    else {
      setPost(result.post);
      setStatus("Section updated");
    }
  }

  return (
    <>
      <AdminHeader kicker="Blog · AI" title="Generator" text="Gemini writes structured drafts. Images use Gemini when the key allows it, otherwise licensed Commons photos." />
      <div className="admin-card admin-stack">
        <label className="admin-field">
          <span>Category</span>
          <select value={categorySlug} onChange={(event) => setCategorySlug(event.target.value)}>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="admin-field">
          <span>Approved topic</span>
          <select
            value={topicId}
            onChange={(event) => {
              const selected = topics.find((item) => item.id === event.target.value);
              setTopicId(event.target.value);
              if (selected) {
                setTopic(selected.title);
                setCategorySlug(selected.categorySlug || categorySlug);
              }
            }}
          >
            <option value="">Custom topic</option>
            {topics.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <label className="admin-field">
          <span>Topic</span>
          <input value={topic} onChange={(event) => setTopic(event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Audience</span>
          <input value={audience} onChange={(event) => setAudience(event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Length</span>
          <input value={length} onChange={(event) => setLength(event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Extra instructions</span>
          <textarea rows={4} value={instructions} onChange={(event) => setInstructions(event.target.value)} />
        </label>
        <button type="button" className="admin-save" onClick={generate}>
          Generate
        </button>
        <p className="admin-status">{status}</p>
      </div>
      {post && (
        <div className="admin-card" style={{ marginTop: "1rem" }}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <p>
            {post.wordCount} words · {post.status}
          </p>
          {post.featuredImage?.url && <img src={post.featuredImage.url} alt={post.featuredImage.alt || ""} style={{ width: "100%", maxHeight: 280, objectFit: "cover" }} />}
          <p>
            <a href={`/admin/blog/articles/${post.id}`}>Open editor</a>
          </p>
          {(post.content || [])
            .filter((block) => block.type === "h2")
            .map((block) => (
              <button key={block.text} type="button" className="admin-secondary" onClick={() => regen(block.text)}>
                Regenerate {block.text}
              </button>
            ))}
        </div>
      )}
    </>
  );
}
