"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";
import { cx } from "@/lib/cx";
import { AdminSaveProvider, useAdminSaveState } from "./AdminSave";

const groups = [
  {
    label: "Studio",
    items: [
      { href: "/admin", label: "Dashboard", n: "01" },
      { href: "/admin/brand", label: "Brand", n: "02" },
      { href: "/admin/hero", label: "Hero", n: "03" },
    ],
  },
  {
    label: "Site",
    items: [
      { href: "/admin/work", label: "Work", n: "04" },
      { href: "/admin/services", label: "Services", n: "05" },
      { href: "/admin/offers", label: "Offers", n: "06" },
      { href: "/admin/team", label: "Team", n: "07" },
      { href: "/admin/reviews", label: "Reviews", n: "08" },
      { href: "/admin/posts", label: "Posts", n: "09" },
      { href: "/admin/faqs", label: "FAQs", n: "10" },
      { href: "/admin/video", label: "Video", n: "11" },
      { href: "/admin/contact", label: "Contact", n: "12" },
    ],
  },
  {
    label: "Blog Management",
    items: [
      { href: "/admin/blog", label: "Overview", n: "17" },
      { href: "/admin/blog/articles", label: "All Articles", n: "18" },
      { href: "/admin/blog/new", label: "Create Article", n: "19" },
      { href: "/admin/blog/generate", label: "AI Generator", n: "20" },
      { href: "/admin/blog/topics", label: "Topic Research", n: "21" },
      { href: "/admin/blog/categories", label: "Categories", n: "22" },
      { href: "/admin/blog/tags", label: "Tags", n: "23" },
      { href: "/admin/blog/schedule", label: "Schedule", n: "24" },
      { href: "/admin/blog/automation", label: "Automation", n: "25" },
      { href: "/admin/blog/history", label: "History", n: "26" },
    ],
  },
  {
    label: "System",
    items: [
      { href: "/admin/nav", label: "Connect", n: "13" },
      { href: "/admin/inbox", label: "Inbox", n: "14" },
      { href: "/admin/pages", label: "Pages", n: "15" },
      { href: "/admin/legal", label: "Legal", n: "16" },
    ],
  },
];

function AdminTopbar() {
  const save = useAdminSaveState();
  return (
    <div className="admin-topbar">
      <button
        type="button"
        className="admin-save"
        onClick={() => save?.save()}
        disabled={!save?.canSave || save?.pending}
      >
        {save?.pending ? "Saving" : "Save"}
      </button>
    </div>
  );
}

function AdminChrome({ children }) {
  const pathname = usePathname();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/admin" className="admin-brand">
          <strong>
            STUDIO
            <br />
            DESK
          </strong>
        </Link>
        {groups.map((group) => (
          <div key={group.label} className="admin-group">
            <p>{group.label}</p>
            {group.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cx(
                  "admin-link",
                  (pathname === item.href || (item.href !== "/admin" && item.href !== "/admin/blog" && pathname.startsWith(`${item.href}/`)) || (item.href === "/admin/blog" && pathname === "/admin/blog")) &&
                    "is-active",
                )}
              >
                <span>{item.n}</span>
                {item.label}
              </Link>
            ))}
          </div>
        ))}
        <div className="admin-sidebar-foot">
          <Link href="/" className="admin-link admin-foot-link">
            View site
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="admin-link admin-logout admin-foot-link">
              Log out
            </button>
          </form>
        </div>
      </aside>
      <div className="admin-main">
        <AdminTopbar />
        {children}
      </div>
    </div>
  );
}

export default function AdminShell({ children }) {
  return (
    <AdminSaveProvider>
      <AdminChrome>{children}</AdminChrome>
    </AdminSaveProvider>
  );
}
