"use client";

import { useState } from "react";
import { saveSectionAction } from "@/app/admin/actions";
import AdminHeader from "./AdminHeader";
import { useAdminSave } from "./AdminSave";
import { ImageField, TextArea, TextInput, VideoField } from "./Fields";

export default function VideoEditor({ about }) {
  const [form, setForm] = useState(about);
  const [status, setStatus] = useState("");

  function set(key, next) {
    setForm((current) => ({ ...current, [key]: next }));
  }

  async function save() {
    setStatus("");
    try {
      await saveSectionAction("about", form);
      setStatus("Saved");
    } catch {
      setStatus("Could not save");
    }
  }

  useAdminSave(save);

  return (
    <>
      <AdminHeader kicker="11 · Video" title="Walkthrough" text="The film and the still that holds its place." />
      <div className="admin-card">
        <VideoField label="Video" value={form.video} poster={form.videoPoster || form.howWeWorkImage} onChange={(v) => set("video", v)} />
        <ImageField label="Poster" value={form.videoPoster || form.howWeWorkImage} onChange={(v) => set("videoPoster", v)} />
        <TextInput label="Title" value={form.videoLabel} onChange={(v) => set("videoLabel", v)} />
        <TextInput label="Caption" value={form.videoCaption} onChange={(v) => set("videoCaption", v)} />
        <TextInput label="How we work label" value={form.howWeWorkLabel} onChange={(v) => set("howWeWorkLabel", v)} />
        <ImageField label="Still image" value={form.howWeWorkImage} onChange={(v) => set("howWeWorkImage", v)} />
        <TextInput label="About heading" value={form.heading} onChange={(v) => set("heading", v)} />
        <TextArea label="About text" value={form.text} onChange={(v) => set("text", v)} />
        <p className="admin-status">{status}</p>
      </div>
    </>
  );
}
