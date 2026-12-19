"use client";

import { useState } from "react";
import Link from "next/link";
import { footer as fallbackFooter, site as fallbackSite } from "@/lib/site";
import Icon from "./Icon";
import Logo from "./Logo";

export default function Footer({ footer = fallbackFooter, site = fallbackSite }) {
  const [status, setStatus] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.email;
    if (!email.checkValidity()) {
      setStatus("Please enter a valid email address.");
      email.focus();
      return;
    }
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.value }),
      });
      const data = await res.json();
      setStatus(data.message || "Thanks! You're on the list.");
      form.reset();
    } catch {
      setStatus(`Something went wrong. Email ${site.email} instead.`);
    }
  }

  return (
    <footer className="mx-auto max-w-(--container-page) px-5 pt-16 pb-8 md:px-10 lg:pt-[5.3125rem] xl:px-20">
      <div className="grid gap-14 xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] xl:gap-16 2xl:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)] 2xl:gap-20">
        <div className="md:max-xl:grid md:max-xl:grid-cols-2 md:max-xl:gap-x-12">
          <div>
            <Logo size="lg" site={site} />
            <p className="mt-6 mb-0 text-[0.9375rem] leading-[1.6] text-subtle">{footer.about}</p>
          </div>
          <div>
            <form className="relative mt-7 max-w-[22.5rem] md:max-xl:mt-0 md:max-xl:max-w-none" onSubmit={onSubmit} noValidate>
              <label htmlFor="newsletter-email" className="mb-2.5 block text-sm font-semibold">
                {footer.newsletterLabel || "Get growth tips in your inbox"}
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="newsletter-email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder={footer.newsletterPlaceholder || "Your email address"}
                  className="form-control h-13 rounded-full border-transparent bg-white ps-5 pe-15 text-[0.9375rem] shadow-[0_0_0_1px_rgb(1_2_5/0.06)] focus:border-ink"
                />
                <button
                  type="submit"
                  className="btn btn-circle btn-neutral absolute top-1.5 right-1.5 size-10 hover:bg-primary hover:text-white"
                  aria-label="Subscribe"
                >
                  <Icon name="arrow-right" size={18} />
                </button>
              </div>
              <p className="mt-2 mb-0 min-h-5 text-sm text-subtle" role="status" aria-live="polite">
                {status}
              </p>
            </form>

            <ul className="mt-4 mb-0 flex list-none gap-2.5 ps-0">
              {footer.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="grid size-10 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-primary hover:text-white"
                    aria-label={s.label}
                  >
                    <Icon name={s.icon} size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1.6fr)] xl:gap-x-6">
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-0 text-lg font-semibold">{col.title}</h2>
              <ul className="mt-6 mb-0 list-none space-y-3.5 ps-0">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-subtle no-underline transition-colors hover:text-default">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-3 xl:col-span-1">
            <h2 className="mb-0 text-lg font-semibold">{footer.contactHeading || "Contact"}</h2>
            <ul className="mt-6 mb-0 flex list-none flex-col gap-3.5 ps-0 sm:max-xl:flex-row sm:max-xl:flex-wrap sm:max-xl:gap-x-10">
              {footer.contact.map((c) => (
                <li key={c.label} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center">
                    <Icon name={c.icon} size={15} className="text-ink" />
                  </span>
                  {"href" in c && c.href ? (
                    <a
                      href={c.href}
                      className="whitespace-nowrap text-subtle no-underline transition-colors hover:text-default"
                    >
                      {c.label}
                    </a>
                  ) : (
                    <span className="text-subtle">{c.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-muted pt-6 text-sm text-subtle">
        <p className="mb-0">
          © 2026 {site.legalName}
          <span className="mx-1.5 text-muted" aria-hidden="true">
            ·
          </span>
          {footer.tagline || "US dropshipping studio"}
        </p>
        <p className="mb-0 flex items-center gap-1">
          {footer.madeWith || "Made with care for"} <Icon name="heart" size={13} className="text-danger" />
          <a href={site.url} className="text-default no-underline hover:underline">
            {site.legalName}
          </a>
        </p>
      </div>
    </footer>
  );
}
