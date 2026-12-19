"use client";

import { useState } from "react";
import { saveSectionAction } from "@/app/admin/actions";
import AdminHeader from "./AdminHeader";
import { useAdminSave } from "./AdminSave";
import { ImageField, TextArea, TextInput } from "./Fields";

export default function ObjectEditor({ kicker, title, text, section, value, fields }) {
  const [form, setForm] = useState(value);
  const [status, setStatus] = useState("");

  function set(key, next) {
    setForm((current) => ({ ...current, [key]: next }));
  }

  async function save() {
    setStatus("");
    try {
      await saveSectionAction(section, form);
      setStatus("Saved");
    } catch {
      setStatus("Could not save");
    }
  }

  useAdminSave(save);

  return (
    <>
      <AdminHeader kicker={kicker} title={title} text={text} />
      <div className="admin-card">
        {fields.map((field) => {
          if (field.type === "textarea") {
            return (
              <TextArea
                key={field.key}
                label={field.label}
                value={form[field.key]}
                onChange={(next) => set(field.key, next)}
                rows={field.rows}
              />
            );
          }
          if (field.type === "image") {
            return (
              <ImageField
                key={field.key}
                label={field.label}
                value={form[field.key]}
                onChange={(next) => set(field.key, next)}
              />
            );
          }
          return (
            <TextInput
              key={field.key}
              label={field.label}
              value={form[field.key]}
              onChange={(next) => set(field.key, next)}
            />
          );
        })}
        <p className="admin-status">{status}</p>
      </div>
    </>
  );
}
