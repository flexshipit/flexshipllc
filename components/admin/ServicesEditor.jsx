"use client";

import { useState } from "react";
import { saveContentAction } from "@/app/admin/actions";
import AdminHeader from "./AdminHeader";
import { useAdminSave } from "./AdminSave";
import { TextArea, TextInput } from "./Fields";

export default function ServicesEditor({ content }) {
  const [form, setForm] = useState({
    dropshipping: content.dropshipping,
    marketing: content.marketing,
    web: content.web,
    process: content.process,
    servicesPage: content.servicesPage,
  });
  const [status, setStatus] = useState("");

  function setLane(lane, key, value) {
    setForm((current) => ({ ...current, [lane]: { ...current[lane], [key]: value } }));
  }

  async function save() {
    try {
      await saveContentAction({ ...content, ...form });
      setStatus("Saved");
    } catch {
      setStatus("Could not save");
    }
  }

  useAdminSave(save);

  return (
    <>
      <AdminHeader
        kicker="05 · Services"
        title="Services"
        text="Dropshipping first, then marketing and web solutions."
      />
      <div className="admin-stack">
        <section className="admin-card">
          <h2>Services page</h2>
          <TextInput label="Eyebrow" value={form.servicesPage.eyebrow} onChange={(v) => setForm((c) => ({ ...c, servicesPage: { ...c.servicesPage, eyebrow: v } }))} />
          <TextInput label="Title" value={form.servicesPage.title} onChange={(v) => setForm((c) => ({ ...c, servicesPage: { ...c.servicesPage, title: v } }))} />
          <TextArea label="Text" value={form.servicesPage.text} onChange={(v) => setForm((c) => ({ ...c, servicesPage: { ...c.servicesPage, text: v } }))} />
        </section>
        {["dropshipping", "marketing", "web"].map((lane) => (
          <section key={lane} className="admin-card">
            <h2>{lane}</h2>
            <TextInput label="Eyebrow" value={form[lane].eyebrow} onChange={(v) => setLane(lane, "eyebrow", v)} />
            <TextInput label="Title" value={form[lane].title} onChange={(v) => setLane(lane, "title", v)} />
            <TextArea label="Text" value={form[lane].text} onChange={(v) => setLane(lane, "text", v)} />
            <TextInput label="Included heading" value={form[lane].includedHeading} onChange={(v) => setLane(lane, "includedHeading", v)} />
            <TextArea
              label="Included (one per line)"
              value={(form[lane].included || []).join("\n")}
              onChange={(v) => setLane(lane, "included", v.split("\n").map((line) => line.trim()).filter(Boolean))}
            />
            <TextArea label="Note" value={form[lane].note} onChange={(v) => setLane(lane, "note", v)} />
            <TextInput label="Form heading" value={form[lane].formHeading} onChange={(v) => setLane(lane, "formHeading", v)} />
          </section>
        ))}
        <section className="admin-card">
          <h2>Dropshipping process</h2>
          <TextInput label="Heading" value={form.process.heading} onChange={(v) => setForm((c) => ({ ...c, process: { ...c.process, heading: v } }))} />
          <TextArea label="Text" value={form.process.text} onChange={(v) => setForm((c) => ({ ...c, process: { ...c.process, text: v } }))} />
          {form.process.steps.map((step, index) => (
            <div key={index} className="admin-nested">
              <div className="admin-card-top">
                <strong>Step {String(index + 1).padStart(2, "0")}</strong>
                <button
                  type="button"
                  className="admin-danger"
                  onClick={() =>
                    setForm((c) => ({
                      ...c,
                      process: { ...c.process, steps: c.process.steps.filter((_, i) => i !== index) },
                    }))
                  }
                >
                  Delete
                </button>
              </div>
              <TextInput
                label="Title"
                value={step.title}
                onChange={(v) =>
                  setForm((c) => ({
                    ...c,
                    process: {
                      ...c.process,
                      steps: c.process.steps.map((item, i) => (i === index ? { ...item, title: v } : item)),
                    },
                  }))
                }
              />
              <TextArea
                label="Step text"
                value={step.text}
                onChange={(v) =>
                  setForm((c) => ({
                    ...c,
                    process: {
                      ...c.process,
                      steps: c.process.steps.map((item, i) => (i === index ? { ...item, text: v } : item)),
                    },
                  }))
                }
              />
            </div>
          ))}
          <button
            type="button"
            className="admin-secondary"
            onClick={() =>
              setForm((c) => ({
                ...c,
                process: { ...c.process, steps: [...c.process.steps, { title: "New step", text: "" }] },
              }))
            }
          >
            Add step
          </button>
        </section>
        <p className="admin-status">{status}</p>
      </div>
    </>
  );
}
