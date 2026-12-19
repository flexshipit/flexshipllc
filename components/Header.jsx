"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { nav as fallbackNav, site as fallbackSite } from "@/lib/site";
import { cx } from "@/lib/cx";
import Icon from "./Icon";
import Logo from "./Logo";

export default function Header({ nav = fallbackNav, site = fallbackSite }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.classList.add("modal-open");
    const onKey = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="site-header mx-auto flex max-w-(--container-page) items-center gap-6 px-5 py-6 md:px-10 xl:px-20 xl:py-[1.875rem]">
        <Logo site={site} />

        <nav className="ms-[3.25rem] hidden items-center gap-7 xl:flex" aria-label="Main">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="dropdown"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className="nav-trigger flex cursor-pointer items-center gap-3 py-2 text-base font-medium tracking-[-0.02em] whitespace-nowrap text-default"
                  aria-expanded={openMenu === item.label}
                  onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                >
                  {item.label}
                  <Icon name="chevron-down" size={18} strokeWidth={2} className="nav-chevron" />
                </button>
                <div
                  className={cx(
                    "dropdown-menu mega-menu",
                    item.children.length > 3 && "mega-menu-wide",
                    openMenu === item.label && "show",
                  )}
                >
                  <div className={cx("grid gap-1", item.children.length > 3 && "grid-cols-2")}>
                    {item.children.map((child, i) => (
                      <Link
                        key={child.label}
                        className="dropdown-item mega-item"
                        href={child.href}
                        style={{ "--i": i }}
                        onClick={() => setOpenMenu(null)}
                      >
                        <span className="mega-icon">
                          <Icon name={child.icon} size={20} />
                        </span>
                        <span className="min-w-0 grow">
                          <span className="block font-semibold tracking-[-0.02em] text-default">
                            {child.label}
                          </span>
                          <span className="mt-0.5 block text-sm whitespace-normal text-subtle">
                            {child.desc}
                          </span>
                        </span>
                        <Icon name="arrow-right" size={18} className="mega-arrow" />
                      </Link>
                    ))}
                  </div>
                  {item.promo && (
                    <Link
                      className="dropdown-item mega-item mega-promo panel-dark bg-[url(/images/bg-1.png)] bg-left"
                      href={item.promo.href}
                      style={{ "--i": item.children.length }}
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="min-w-0 grow">
                        <span className="block font-semibold tracking-[-0.02em]">{item.promo.title}</span>
                        <span className="mt-0.5 block text-sm whitespace-normal text-white/65">
                          {item.promo.text}
                        </span>
                      </span>
                      <span className="mega-promo-btn">
                        <Icon name="arrow-right" size={18} />
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="py-2 text-base font-medium tracking-[-0.02em] text-default no-underline hover:text-subtle"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ms-auto flex items-center gap-2.5">
          <Link
            href="/contact"
            className="btn btn-sm btn-outline-neutral hidden h-[2.8125rem] px-7 whitespace-nowrap sm:inline-flex"
          >
            {site.headerCta || "Get started"}
          </Link>
          <a href={site.whatsapp} className="btn btn-circle btn-neutral" aria-label="WhatsApp">
            <Icon name="bell" size={22} />
          </a>
          <button
            type="button"
            className="btn btn-circle btn-outline-neutral xl:hidden"
            aria-controls="menu"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Icon name="menu" size={22} />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <button
          type="button"
          className="offcanvas-backdrop"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div
        className={cx("offcanvas offcanvas-end xl:hidden", mobileOpen && "show")}
        tabIndex={-1}
        id="menu"
        aria-label="Menu"
        style={mobileOpen ? { visibility: "visible" } : undefined}
      >
        <div className="offcanvas-header px-6 pt-6">
          <Logo site={site} />
          <button
            type="button"
            className="btn btn-circle btn-outline-neutral ms-auto"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <Icon name="x" size={20} />
          </button>
        </div>
        <div className="offcanvas-body flex flex-col px-6 pb-8">
          <ul className="mb-0 list-none ps-0">
            {nav.map((item, i) => (
              <li key={item.label} className="border-b border-subtle">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className={cx(
                        "group flex w-full cursor-pointer items-center justify-between py-4 text-lg font-medium",
                        mobileSection !== i && "collapsed",
                      )}
                      aria-expanded={mobileSection === i}
                      onClick={() => setMobileSection(mobileSection === i ? null : i)}
                    >
                      {item.label}
                      <Icon
                        name="chevron-down"
                        size={20}
                        className={cx("transition-transform", mobileSection === i && "rotate-180")}
                      />
                    </button>
                    <div className={cx("collapse", mobileSection === i && "show")}>
                      <ul className="mb-0 list-none ps-0 pb-3">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              className="flex items-center gap-3 py-2 text-subtle no-underline hover:text-default"
                              onClick={() => setMobileOpen(false)}
                            >
                              <Icon name={child.icon} size={18} className="text-primary-darker" />
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-4 text-lg font-medium text-default no-underline"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="btn btn-neutral mt-8 w-full shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            {site.headerCta || "Get started"}
          </Link>
        </div>
      </div>
    </>
  );
}
