"use client";

import { useState } from "react";
import { saveContentAction } from "@/app/admin/actions";
import AdminHeader from "./AdminHeader";
import { useAdminSave } from "./AdminSave";
import { TextArea, TextInput } from "./Fields";

export default function ContactEditor({ content }) {
  const [site, setSite] = useState(content.site);
  const [page, setPage] = useState(content.contactPage);
  const [status, setStatus] = useState("");

  async function save() {
    try {
      await saveContentAction({ ...content, site, contactPage: page });
      setStatus("Saved");
    } catch {
      setStatus("Could not save");
    }
  }

  useAdminSave(save);

  return (
    <>
      <AdminHeader kicker="12 · Contact" title="Contact" text="Public contact details, page copy, and the brief form." />
      <div className="admin-stack">
        <section className="admin-card">
          <h2>Studio details</h2>
          <TextInput label="Email" value={site.email} onChange={(v) => setSite((c) => ({ ...c, email: v }))} />
          <TextInput label="Phone" value={site.phone} onChange={(v) => setSite((c) => ({ ...c, phone: v }))} />
          <TextInput label="Phone link" value={site.phoneHref} onChange={(v) => setSite((c) => ({ ...c, phoneHref: v }))} />
          <TextInput label="WhatsApp" value={site.whatsapp} onChange={(v) => setSite((c) => ({ ...c, whatsapp: v }))} />
          <TextInput label="Location" value={site.location} onChange={(v) => setSite((c) => ({ ...c, location: v }))} />
          <TextInput label="Reply line" value={site.reply} onChange={(v) => setSite((c) => ({ ...c, reply: v }))} />
          <TextInput label="Call CTA" value={site.callCta} onChange={(v) => setSite((c) => ({ ...c, callCta: v }))} />
        </section>
        <section className="admin-card">
          <h2>Contact page</h2>
          <TextInput label="Title" value={page.title} onChange={(v) => setPage((c) => ({ ...c, title: v }))} />
          <TextArea label="Text" value={page.text} onChange={(v) => setPage((c) => ({ ...c, text: v }))} />
          <TextInput label="Form heading" value={page.formHeading} onChange={(v) => setPage((c) => ({ ...c, formHeading: v }))} />
          <TextInput label="Email heading" value={page.emailHeading} onChange={(v) => setPage((c) => ({ ...c, emailHeading: v }))} />
          <TextInput label="Phone heading" value={page.phoneHeading} onChange={(v) => setPage((c) => ({ ...c, phoneHeading: v }))} />
          <TextInput label="Location heading" value={page.locationHeading} onChange={(v) => setPage((c) => ({ ...c, locationHeading: v }))} />
          <TextInput label="WhatsApp CTA" value={page.whatsappCta} onChange={(v) => setPage((c) => ({ ...c, whatsappCta: v }))} />
          <TextInput label="Name label" value={page.nameLabel} onChange={(v) => setPage((c) => ({ ...c, nameLabel: v }))} />
          <TextInput label="Email label" value={page.emailLabel} onChange={(v) => setPage((c) => ({ ...c, emailLabel: v }))} />
          <TextInput label="Need label" value={page.needLabel} onChange={(v) => setPage((c) => ({ ...c, needLabel: v }))} />
          <TextInput label="Message label" value={page.messageLabel} onChange={(v) => setPage((c) => ({ ...c, messageLabel: v }))} />
          <TextInput label="Message placeholder" value={page.messagePlaceholder} onChange={(v) => setPage((c) => ({ ...c, messagePlaceholder: v }))} />
          <TextInput label="Submit label" value={page.submitLabel} onChange={(v) => setPage((c) => ({ ...c, submitLabel: v }))} />
          <TextInput label="Sending label" value={page.sendingLabel} onChange={(v) => setPage((c) => ({ ...c, sendingLabel: v }))} />
          {(page.lanes || []).map((lane, index) => (
            <div key={lane.value || index} className="admin-nested">
              <TextInput
                label="Lane value"
                value={lane.value}
                onChange={(v) => setPage((c) => ({ ...c, lanes: c.lanes.map((item, i) => (i === index ? { ...item, value: v } : item)) }))}
              />
              <TextInput
                label="Lane label"
                value={lane.label}
                onChange={(v) => setPage((c) => ({ ...c, lanes: c.lanes.map((item, i) => (i === index ? { ...item, label: v } : item)) }))}
              />
            </div>
          ))}
        </section>
        <p className="admin-status">{status}</p>
      </div>
    </>
  );
}
