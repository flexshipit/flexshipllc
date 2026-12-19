"use client";

import { useState } from "react";
import { saveContentAction } from "@/app/admin/actions";
import AdminHeader from "./AdminHeader";
import { useAdminSave } from "./AdminSave";
import { ImageField, TextArea, TextInput, VideoField } from "./Fields";

export default function PagesEditor({ content }) {
  const [form, setForm] = useState({
    about: content.about,
    aboutPage: content.aboutPage,
    teamSection: content.teamSection,
    workPage: content.workPage,
    insightsPage: content.insightsPage,
    blogSection: content.blogSection,
    faqSection: content.faqSection,
    contactPage: content.contactPage,
    cta: content.cta,
    sectors: content.sectors,
    categories: content.categories,
  });
  const [status, setStatus] = useState("");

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
        kicker="15 · Pages"
        title="Pages"
        text="About, team intro, work, insights, FAQs, categories, and the closing CTA."
      />
      <div className="admin-stack">
        <section className="admin-card">
          <h2>About</h2>
          <TextInput label="Page eyebrow" value={form.aboutPage.eyebrow} onChange={(v) => setForm((c) => ({ ...c, aboutPage: { ...c.aboutPage, eyebrow: v } }))} />
          <TextInput label="Page title" value={form.aboutPage.title} onChange={(v) => setForm((c) => ({ ...c, aboutPage: { ...c.aboutPage, title: v } }))} />
          <TextArea label="Page text" value={form.aboutPage.text} onChange={(v) => setForm((c) => ({ ...c, aboutPage: { ...c.aboutPage, text: v } }))} />
          <TextArea label="About note" value={form.aboutPage.note} onChange={(v) => setForm((c) => ({ ...c, aboutPage: { ...c.aboutPage, note: v } }))} />
          <TextInput label="About note CTA" value={form.aboutPage.noteCta} onChange={(v) => setForm((c) => ({ ...c, aboutPage: { ...c.aboutPage, noteCta: v } }))} />
          <TextInput label="Heading" value={form.about.heading} onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, heading: v } }))} />
          <TextArea label="About text" value={form.about.text} onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, text: v } }))} />
          <TextInput label="Stat" value={form.about.stat} onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, stat: v } }))} />
          <TextInput label="Stat suffix" value={form.about.statSuffix} onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, statSuffix: v } }))} />
          <TextInput label="Stat text" value={form.about.statText} onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, statText: v } }))} />
          <TextInput label="How we work label" value={form.about.howWeWorkLabel} onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, howWeWorkLabel: v } }))} />
          <ImageField label="How we work image" value={form.about.howWeWorkImage} onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, howWeWorkImage: v } }))} />
          <VideoField
            label="Video"
            value={form.about.video}
            poster={form.about.videoPoster || form.about.howWeWorkImage}
            onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, video: v } }))}
          />
          <ImageField
            label="Video poster"
            value={form.about.videoPoster}
            onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, videoPoster: v } }))}
          />
          <TextInput
            label="Video caption"
            value={form.about.videoCaption}
            onChange={(v) => setForm((c) => ({ ...c, about: { ...c.about, videoCaption: v } }))}
          />
        </section>
        <section className="admin-card">
          <h2>Team page</h2>
          <TextInput label="Eyebrow" value={form.teamSection.eyebrow} onChange={(v) => setForm((c) => ({ ...c, teamSection: { ...c.teamSection, eyebrow: v } }))} />
          <TextInput label="Title" value={form.teamSection.title} onChange={(v) => setForm((c) => ({ ...c, teamSection: { ...c.teamSection, title: v } }))} />
          <TextArea label="Text" value={form.teamSection.text} onChange={(v) => setForm((c) => ({ ...c, teamSection: { ...c.teamSection, text: v } }))} />
        </section>
        <section className="admin-card">
          <h2>Work, insights, FAQs, CTA</h2>
          <TextInput label="Work eyebrow" value={form.workPage.eyebrow} onChange={(v) => setForm((c) => ({ ...c, workPage: { ...c.workPage, eyebrow: v } }))} />
          <TextInput label="Work title" value={form.workPage.title} onChange={(v) => setForm((c) => ({ ...c, workPage: { ...c.workPage, title: v } }))} />
          <TextArea label="Work text" value={form.workPage.text} onChange={(v) => setForm((c) => ({ ...c, workPage: { ...c.workPage, text: v } }))} />
          <TextInput label="Work home heading" value={form.workPage.homeHeading} onChange={(v) => setForm((c) => ({ ...c, workPage: { ...c.workPage, homeHeading: v } }))} />
          <TextInput label="Work back label" value={form.workPage.backLabel} onChange={(v) => setForm((c) => ({ ...c, workPage: { ...c.workPage, backLabel: v } }))} />
          <TextInput label="Insights eyebrow" value={form.insightsPage.eyebrow} onChange={(v) => setForm((c) => ({ ...c, insightsPage: { ...c.insightsPage, eyebrow: v } }))} />
          <TextInput label="Insights title" value={form.insightsPage.title} onChange={(v) => setForm((c) => ({ ...c, insightsPage: { ...c.insightsPage, title: v } }))} />
          <TextArea label="Insights text" value={form.insightsPage.text} onChange={(v) => setForm((c) => ({ ...c, insightsPage: { ...c.insightsPage, text: v } }))} />
          <TextInput label="Insights CTA" value={form.insightsPage.cta} onChange={(v) => setForm((c) => ({ ...c, insightsPage: { ...c.insightsPage, cta: v } }))} />
          <TextInput label="Blog heading" value={form.blogSection.heading} onChange={(v) => setForm((c) => ({ ...c, blogSection: { ...c.blogSection, heading: v } }))} />
          <TextArea label="Blog text" value={form.blogSection.text} onChange={(v) => setForm((c) => ({ ...c, blogSection: { ...c.blogSection, text: v } }))} />
          <TextInput label="Blog CTA" value={form.blogSection.cta} onChange={(v) => setForm((c) => ({ ...c, blogSection: { ...c.blogSection, cta: v } }))} />
          <TextInput label="FAQ heading" value={form.faqSection.heading} onChange={(v) => setForm((c) => ({ ...c, faqSection: { ...c.faqSection, heading: v } }))} />
          <TextArea label="FAQ text" value={form.faqSection.text} onChange={(v) => setForm((c) => ({ ...c, faqSection: { ...c.faqSection, text: v } }))} />
          <TextInput label="FAQ more CTA" value={form.faqSection.moreCta} onChange={(v) => setForm((c) => ({ ...c, faqSection: { ...c.faqSection, moreCta: v } }))} />
          <TextInput label="FAQ contact CTA" value={form.faqSection.contactCta} onChange={(v) => setForm((c) => ({ ...c, faqSection: { ...c.faqSection, contactCta: v } }))} />
          <TextInput label="CTA heading" value={form.cta.heading} onChange={(v) => setForm((c) => ({ ...c, cta: { ...c.cta, heading: v } }))} />
          <TextInput label="CTA button" value={form.cta.button} onChange={(v) => setForm((c) => ({ ...c, cta: { ...c.cta, button: v } }))} />
          <TextArea
            label="Hero sectors (one per line)"
            value={(form.sectors || []).join("\n")}
            onChange={(v) => setForm((c) => ({ ...c, sectors: v.split("\n").map((line) => line.trim()).filter(Boolean) }))}
          />
        </section>
        <section className="admin-card">
          <h2>Work categories</h2>
          {(form.categories || []).map((category, index) => (
            <div key={category.id || index} className="admin-nested">
              <TextInput
                label="ID"
                value={category.id}
                onChange={(v) =>
                  setForm((c) => ({
                    ...c,
                    categories: c.categories.map((item, i) => (i === index ? { ...item, id: v } : item)),
                  }))
                }
              />
              <TextInput
                label="Label"
                value={category.label}
                onChange={(v) =>
                  setForm((c) => ({
                    ...c,
                    categories: c.categories.map((item, i) => (i === index ? { ...item, label: v } : item)),
                  }))
                }
              />
            </div>
          ))}
          <button
            type="button"
            className="admin-secondary"
            onClick={() => setForm((c) => ({ ...c, categories: [...(c.categories || []), { id: `cat-${Date.now()}`, label: "New category" }] }))}
          >
            Add category
          </button>
        </section>
        <p className="admin-status">{status}</p>
      </div>
    </>
  );
}
