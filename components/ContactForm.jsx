"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const lanes = [
  { value: "llc", label: "LLC & brand" },
  { value: "dropshipping", label: "Dropshipping" },
  { value: "marketing", label: "Digital marketing" },
];

export default function ContactForm({ defaultLane = "marketing" }) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setPending(true);
    setStatus("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(data.message || "Please check the form and try again.");
        return;
      }
      setStatus(data.message);
      form.reset();
    } catch {
      setStatus(`Could not send. Email ${site.email} or WhatsApp us.`);
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={onSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2.5 block text-sm font-semibold">Name</span>
          <input
            name="name"
            required
            autoComplete="name"
            className="form-control h-13 rounded-full border-transparent bg-white px-5 shadow-[0_0_0_1px_rgb(1_2_5/0.06)] focus:border-ink"
          />
        </label>
        <label className="block">
          <span className="mb-2.5 block text-sm font-semibold">Email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="form-control h-13 rounded-full border-transparent bg-white px-5 shadow-[0_0_0_1px_rgb(1_2_5/0.06)] focus:border-ink"
          />
        </label>
      </div>
      <fieldset>
        <legend className="mb-2.5 text-sm font-semibold">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {lanes.map((lane) => (
            <label
              key={lane.value}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium"
            >
              <input type="radio" name="lane" value={lane.value} defaultChecked={lane.value === defaultLane} />
              {lane.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block">
        <span className="mb-2.5 block text-sm font-semibold">Offer and market</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us the offer and the market."
          className="form-control rounded-3xl border-transparent bg-white px-5 py-4 shadow-[0_0_0_1px_rgb(1_2_5/0.06)] focus:border-ink"
        />
      </label>
      <button type="submit" className="btn btn-neutral w-full sm:w-[14.5625rem]" disabled={pending}>
        {pending ? "Sending…" : "Send brief"}
      </button>
      <p className="mb-0 min-h-5 text-sm text-subtle" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
