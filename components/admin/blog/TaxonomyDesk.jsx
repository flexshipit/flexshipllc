"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminHeader from "@/components/admin/AdminHeader";
import { ImageField, TextArea, TextInput } from "@/components/admin/Fields";
import { deleteBlogCategoryAction, deleteBlogTagAction, saveBlogCategoryAction, saveBlogTagAction } from "@/app/admin/blog/actions";

export default function TaxonomyDesk({ kind, items }) {
  const router = useRouter();
  const isCategory = kind === "category";
  const [form, setForm] = useState(
    isCategory
      ? { name: "", slug: "", description: "", seoTitle: "", seoDescription: "", image: "", status: "active" }
      : { name: "", slug: "", description: "" },
  );
  const [status, setStatus] = useState("");

  async function save() {
    try {
      if (isCategory) await saveBlogCategoryAction(form);
      else await saveBlogTagAction(form);
      setStatus("Saved");
      router.refresh();
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function remove(id) {
    try {
      if (isCategory) await deleteBlogCategoryAction(id);
      else await deleteBlogTagAction(id);
      router.refresh();
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <>
      <AdminHeader kicker={`Blog · ${isCategory ? "Categories" : "Tags"}`} title={isCategory ? "Categories" : "Tags"} text="Organize the public journal." />
      <div className="admin-card">
        <TextInput label="Name" value={form.name} onChange={(name) => setForm({ ...form, name })} />
        <TextInput label="Slug" value={form.slug} onChange={(slug) => setForm({ ...form, slug })} />
        <TextArea label="Description" value={form.description} onChange={(description) => setForm({ ...form, description })} />
        {isCategory && (
          <>
            <TextInput label="SEO title" value={form.seoTitle} onChange={(seoTitle) => setForm({ ...form, seoTitle })} />
            <TextArea label="SEO description" value={form.seoDescription} onChange={(seoDescription) => setForm({ ...form, seoDescription })} />
            <ImageField label="Image" value={form.image} onChange={(image) => setForm({ ...form, image })} />
          </>
        )}
        <button type="button" className="admin-save" onClick={save}>
          Save
        </button>
        <p className="admin-status">{status}</p>
      </div>
      <div className="admin-stack" style={{ marginTop: "1rem" }}>
        {items.map((item) => (
          <article key={item.id} className="admin-card">
            <h2>{item.name}</h2>
            <p>{item.slug}</p>
            <button type="button" className="admin-secondary" onClick={() => setForm(item)}>
              Edit
            </button>
            <button type="button" className="admin-danger" onClick={() => remove(item.id)}>
              Delete
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
