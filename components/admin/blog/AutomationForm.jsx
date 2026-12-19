"use client";

import { useState } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import { runBlogAutomationNowAction, saveBlogAutomationAction } from "@/app/admin/blog/actions";

export default function AutomationForm({ settings, categories }) {
  const [form, setForm] = useState(settings);
  const [status, setStatus] = useState("");

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save() {
    const saved = await saveBlogAutomationAction(form);
    setForm(saved);
    setStatus("Saved");
  }

  async function runNow() {
    setStatus("Running automation…");
    const result = await runBlogAutomationNowAction();
    setStatus(result.error || result.reason || "Finished");
  }

  return (
    <>
      <AdminHeader kicker="Blog · Automation" title="Schedule" text="Daily generation stays on the server. Visitors cannot change these settings." />
      <div className="admin-card admin-stack">
        <label className="admin-field">
          <span>Enabled</span>
          <input type="checkbox" checked={Boolean(form.enabled)} onChange={(event) => set("enabled", event.target.checked)} />
        </label>
        <label className="admin-field">
          <span>Posts per day</span>
          <input type="number" min="1" max="5" value={form.postsPerDay} onChange={(event) => set("postsPerDay", Number(event.target.value))} />
        </label>
        <label className="admin-field">
          <span>Publish time</span>
          <input value={form.publishTime} onChange={(event) => set("publishTime", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Timezone</span>
          <input value={form.timezone} onChange={(event) => set("timezone", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Minimum words</span>
          <input type="number" value={form.minWords} onChange={(event) => set("minWords", Number(event.target.value))} />
        </label>
        <label className="admin-field">
          <span>Image count</span>
          <input type="number" min="2" max="3" value={form.imageCount} onChange={(event) => set("imageCount", Number(event.target.value))} />
        </label>
        <label className="admin-field">
          <span>Image source</span>
          <select value={form.preferredImageSource} onChange={(event) => set("preferredImageSource", event.target.value)}>
            <option value="auto">Gemini if available, otherwise stock</option>
            <option value="stock">Licensed stock only</option>
          </select>
        </label>
        <label className="admin-field">
          <span>Auto-publish</span>
          <input type="checkbox" checked={Boolean(form.autoPublish)} onChange={(event) => set("autoPublish", event.target.checked)} />
        </label>
        <label className="admin-field">
          <span>Max daily attempts</span>
          <input type="number" value={form.maxDailyAttempts} onChange={(event) => set("maxDailyAttempts", Number(event.target.value))} />
        </label>
        <label className="admin-field">
          <span>Text model</span>
          <input value={form.textModel} onChange={(event) => set("textModel", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Allowed categories</span>
          <select
            multiple
            value={form.allowedCategorySlugs || []}
            onChange={(event) => set("allowedCategorySlugs", Array.from(event.target.selectedOptions).map((option) => option.value))}
          >
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <p>Last success: {form.lastSuccessAt || "None"}</p>
        <button type="button" className="admin-save" onClick={save}>
          Save settings
        </button>
        <button type="button" className="admin-secondary" onClick={runNow}>
          Run now
        </button>
        <p className="admin-status">{status}</p>
      </div>
    </>
  );
}
