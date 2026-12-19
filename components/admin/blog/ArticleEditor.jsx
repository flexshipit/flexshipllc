"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import AdminHeader from "@/components/admin/AdminHeader";
import { ImageField, TextArea, TextInput } from "@/components/admin/Fields";
import { publishBlogPostAction, saveBlogPostAction } from "@/app/admin/blog/actions";

const BLOCK_TYPES = ["h2", "h3", "p", "ul", "ol", "quote", "table", "image"];

function emptyBlock(type) {
  if (type === "ul" || type === "ol") return { type, items: [""] };
  if (type === "table") return { type, headers: ["", ""], rows: [["", ""]] };
  if (type === "image") return { type, url: "", alt: "", caption: "" };
  return { type, text: "" };
}

export default function ArticleEditor({ post, categories, tags }) {
  const router = useRouter();
  const [form, setForm] = useState(
    post || {
      title: "",
      slug: "",
      excerpt: "",
      content: [{ type: "p", text: "" }],
      categorySlug: categories[0]?.slug || "",
      tags: [],
      author: "FlexShip IT LLC",
      seoTitle: "",
      seoDescription: "",
      status: "draft",
      source: "manual",
      featuredImage: { url: "", alt: "", caption: "" },
      inlineImages: [],
      scheduledAt: "",
    },
  );
  const [status, setStatus] = useState("");
  const headings = useMemo(() => (form.content || []).filter((block) => block.type === "h2"), [form.content]);

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function updateBlock(index, next) {
    set(
      "content",
      form.content.map((block, i) => (i === index ? next : block)),
    );
  }

  async function save(nextStatus) {
    setStatus("Saving…");
    try {
      const saved = await saveBlogPostAction({ ...form, status: nextStatus || form.status });
      setForm(saved);
      setStatus("Saved");
      if (!form.id) router.replace(`/admin/blog/articles/${saved.id}`);
      router.refresh();
      return saved;
    } catch (error) {
      setStatus(error.message || "Could not save");
      return null;
    }
  }

  async function publish(schedule) {
    const saved = await save(schedule ? "scheduled" : form.status);
    if (!saved) return;
    const result = await publishBlogPostAction(saved.id, schedule ? form.scheduledAt : null);
    setStatus(result.error || (schedule ? "Scheduled" : "Published"));
    if (result.post) setForm(result.post);
    router.refresh();
  }

  return (
    <>
      <AdminHeader kicker="Blog · Editor" title={form.id ? "Edit article" : "New article"} text="Structured blocks, SEO, and images." />
      <div className="admin-stack">
        <div className="admin-card">
          <TextInput label="Title" value={form.title} onChange={(value) => set("title", value)} />
          <TextInput label="Slug" value={form.slug} onChange={(value) => set("slug", value)} />
          <TextArea label="Excerpt" value={form.excerpt} onChange={(value) => set("excerpt", value)} />
          <TextInput label="SEO title" value={form.seoTitle} onChange={(value) => set("seoTitle", value)} />
          <TextArea label="SEO description" value={form.seoDescription} onChange={(value) => set("seoDescription", value)} />
          <label className="admin-field">
            <span>Category</span>
            <select value={form.categorySlug} onChange={(event) => set("categorySlug", event.target.value)}>
              {categories.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="admin-field">
            <span>Tags</span>
            <select
              multiple
              value={form.tags || []}
              onChange={(event) => set("tags", Array.from(event.target.selectedOptions).map((option) => option.value))}
            >
              {tags.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <ImageField
            label="Featured image"
            value={form.featuredImage?.url}
            onChange={(url) => set("featuredImage", { ...(form.featuredImage || {}), url, type: "featured" })}
          />
          <TextInput
            label="Featured alt text"
            value={form.featuredImage?.alt}
            onChange={(alt) => set("featuredImage", { ...(form.featuredImage || {}), alt })}
          />
          <TextInput label="Author" value={form.author} onChange={(value) => set("author", value)} />
          <TextInput label="Schedule (ISO date)" value={form.scheduledAt || ""} onChange={(value) => set("scheduledAt", value)} />
        </div>
        <div className="admin-card">
          <h2>Content</h2>
          {(form.content || []).map((block, index) => (
            <div key={index} className="admin-blog-block">
              <select value={block.type} onChange={(event) => updateBlock(index, emptyBlock(event.target.value))}>
                {BLOCK_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
              {block.type === "ul" || block.type === "ol" ? (
                <textarea
                  rows={4}
                  value={(block.items || []).join("\n")}
                  onChange={(event) => updateBlock(index, { ...block, items: event.target.value.split("\n") })}
                />
              ) : block.type === "table" ? (
                <textarea
                  rows={5}
                  value={[block.headers || [], ...(block.rows || [])].map((row) => row.join(" | ")).join("\n")}
                  onChange={(event) => {
                    const lines = event.target.value.split("\n").map((line) => line.split("|").map((cell) => cell.trim()));
                    updateBlock(index, { ...block, headers: lines[0] || [], rows: lines.slice(1) });
                  }}
                />
              ) : block.type === "image" ? (
                <>
                  <input value={block.url || ""} onChange={(event) => updateBlock(index, { ...block, url: event.target.value })} placeholder="Image URL" />
                  <input value={block.alt || ""} onChange={(event) => updateBlock(index, { ...block, alt: event.target.value })} placeholder="Alt text" />
                  <input
                    value={block.caption || ""}
                    onChange={(event) => updateBlock(index, { ...block, caption: event.target.value })}
                    placeholder="Caption"
                  />
                </>
              ) : (
                <textarea rows={block.type === "p" ? 5 : 2} value={block.text || ""} onChange={(event) => updateBlock(index, { ...block, text: event.target.value })} />
              )}
              <button type="button" className="admin-danger" onClick={() => set("content", form.content.filter((_, i) => i !== index))}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className="admin-secondary" onClick={() => set("content", [...form.content, emptyBlock("p")])}>
            Add block
          </button>
          {headings.length > 0 && <p className="admin-status">{headings.length} H2 sections</p>}
        </div>
        <div className="admin-header-actions">
          <button type="button" className="admin-save" onClick={() => save("draft")}>
            Save draft
          </button>
          <button type="button" className="admin-secondary" onClick={() => publish(false)}>
            Publish
          </button>
          <button type="button" className="admin-secondary" onClick={() => publish(true)}>
            Schedule
          </button>
        </div>
        <p className="admin-status">{status}</p>
      </div>
    </>
  );
}
