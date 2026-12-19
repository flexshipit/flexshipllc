"use client";

import { useState } from "react";
import { sendTestMailAction } from "@/app/admin/actions";
import AdminHeader from "./AdminHeader";
import { TextInput } from "./Fields";
import NavEditor from "./NavEditor";

const tabs = ["Pixel", "Google", "Mailbox"];

export default function ConnectEditor({ content }) {
  const [tab, setTab] = useState("Pixel");
  const [connect, setConnect] = useState(content.connect || {});
  const [status, setStatus] = useState("");

  function set(key, value) {
    setConnect((current) => ({ ...current, [key]: value }));
  }

  async function sendTest() {
    setStatus("Sending test…");
    const result = await sendTestMailAction(connect);
    setStatus(result?.ok ? "Test mail sent" : result?.error || "Could not send test mail");
  }

  return (
    <>
      <AdminHeader kicker="13 · Connect" title="Connect" text="Pixel, search, analytics, the mailbox, and the public menus." />
      <div className="admin-stack">
        <section className="admin-card">
          <div className="admin-tabs">
            {tabs.map((item) => (
              <button key={item} type="button" className={tab === item ? "is-active" : ""} onClick={() => setTab(item)}>
                {item}
              </button>
            ))}
          </div>
          {tab === "Pixel" && (
            <>
              <h2>Pixel</h2>
              <TextInput label="Pixel ID" value={connect.pixelId} onChange={(v) => set("pixelId", v)} />
              <p className="admin-hint">Loads on the public site after you save.</p>
              <TextInput
                label="Conversion API token"
                value={connect.pixelToken}
                onChange={(v) => set("pixelToken", v)}
                type="password"
              />
              <p className="admin-hint">Kept on the server. Contact form leads are sent when this is set.</p>
            </>
          )}
          {tab === "Google" && (
            <>
              <h2>Google</h2>
              <TextInput
                label="Search Console verification"
                value={connect.searchConsole}
                onChange={(v) => set("searchConsole", v)}
              />
              <p className="admin-hint">The content value from the HTML meta tag.</p>
              <TextInput label="Analytics measurement ID" value={connect.googleId} onChange={(v) => set("googleId", v)} />
              <p className="admin-hint">Example: G-XXXXXXX</p>
            </>
          )}
          {tab === "Mailbox" && (
            <>
              <h2>Mailbox</h2>
              <TextInput label="Host" value={connect.mailHost} onChange={(v) => set("mailHost", v)} />
              <TextInput label="Port" value={connect.mailPort || "587"} onChange={(v) => set("mailPort", v)} />
              <TextInput label="Username" value={connect.mailUser} onChange={(v) => set("mailUser", v)} />
              <TextInput label="Password" value={connect.mailPass} onChange={(v) => set("mailPass", v)} type="password" />
              <TextInput
                label="From"
                value={connect.mailFrom}
                onChange={(v) => set("mailFrom", v)}
                placeholder="FlexShip IT LLC <hello@flexshipit.com>"
              />
              <TextInput label="Inbox" value={connect.mailInbox} onChange={(v) => set("mailInbox", v)} />
              <label className="admin-check">
                <input
                  type="checkbox"
                  checked={Boolean(connect.mailSsl)}
                  onChange={(event) => set("mailSsl", event.target.checked)}
                />
                Use SSL (port 465)
              </label>
              <button type="button" className="admin-secondary" onClick={sendTest}>
                Send test
              </button>
            </>
          )}
          <p className="admin-status">{status}</p>
        </section>
        <NavEditor content={content} connect={connect} hideHeader />
      </div>
    </>
  );
}
