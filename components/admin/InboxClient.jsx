"use client";

import { useState } from "react";
import { deleteInboxAction } from "@/app/admin/actions";
import AdminHeader from "./AdminHeader";

export default function InboxClient({ inbox }) {
  const [data, setData] = useState(inbox);

  async function remove(kind, id) {
    await deleteInboxAction(kind, id);
    setData((current) => ({
      ...current,
      [kind]: current[kind].filter((item) => item.id !== id),
    }));
  }

  return (
    <>
      <AdminHeader kicker="14 · Inbox" title="Inbox" text="Contact briefs and newsletter signups from the live site." />
      <div className="admin-stack">
        <section className="admin-card">
          <h2>Contact briefs</h2>
          {data.contacts.length === 0 && <p>No briefs yet.</p>}
          <ul className="admin-inbox-list">
            {data.contacts.map((item) => (
              <li key={item.id}>
                <strong>{item.name}</strong>
                <span>
                  {item.email} · {item.lane}
                </span>
                <p>{item.message}</p>
                <button type="button" className="admin-danger" onClick={() => remove("contacts", item.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="admin-card">
          <h2>Newsletter</h2>
          {data.newsletter.length === 0 && <p>No subscribers yet.</p>}
          <ul className="admin-inbox-list">
            {data.newsletter.map((item) => (
              <li key={item.id}>
                <strong>{item.email}</strong>
                <button type="button" className="admin-danger" onClick={() => remove("newsletter", item.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
