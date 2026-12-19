"use client";

import { useState } from "react";
import { saveContentAction } from "@/app/admin/actions";
import AdminHeader from "./AdminHeader";
import { useAdminSave } from "./AdminSave";
import { TextArea, TextInput } from "./Fields";

function emptyNavItem() {
  return { label: "New item", href: "/" };
}

export default function NavEditor({ content, connect, hideHeader = false }) {
  const [nav, setNav] = useState(content.nav || []);
  const [footer, setFooter] = useState(content.footer);
  const [status, setStatus] = useState("");

  async function save() {
    try {
      await saveContentAction({ ...content, connect: connect || content.connect, nav, footer });
      setStatus("Saved");
    } catch {
      setStatus("Could not save");
    }
  }

  useAdminSave(save);

  function updateNav(index, patch) {
    setNav((current) => current.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  return (
    <>
      {!hideHeader && (
        <AdminHeader kicker="13 · Connect" title="Connect" text="Header menus, footer columns, and social links." />
      )}
      <div className="admin-stack">
        <section className="admin-card">
          <div className="admin-card-top">
            <h2>Header navigation</h2>
            <button type="button" className="admin-secondary" onClick={() => setNav((current) => [...current, emptyNavItem()])}>
              Add item
            </button>
          </div>
          {nav.map((item, index) => (
            <div key={`${item.label}-${index}`} className="admin-nested">
              <div className="admin-card-top">
                <strong>
                  {String(index + 1).padStart(2, "0")} · {item.label}
                </strong>
                <button type="button" className="admin-danger" onClick={() => setNav((current) => current.filter((_, i) => i !== index))}>
                  Delete
                </button>
              </div>
              <TextInput label="Label" value={item.label} onChange={(v) => updateNav(index, { label: v })} />
              <TextInput label="Link" value={item.href} onChange={(v) => updateNav(index, { href: v })} />
              {(item.children || []).map((child, childIndex) => (
                <div key={`${child.label}-${childIndex}`} className="admin-nested">
                  <TextInput
                    label="Child label"
                    value={child.label}
                    onChange={(v) =>
                      updateNav(index, {
                        children: item.children.map((entry, i) => (i === childIndex ? { ...entry, label: v } : entry)),
                      })
                    }
                  />
                  <TextInput
                    label="Child link"
                    value={child.href}
                    onChange={(v) =>
                      updateNav(index, {
                        children: item.children.map((entry, i) => (i === childIndex ? { ...entry, href: v } : entry)),
                      })
                    }
                  />
                  <TextInput
                    label="Child icon"
                    value={child.icon}
                    onChange={(v) =>
                      updateNav(index, {
                        children: item.children.map((entry, i) => (i === childIndex ? { ...entry, icon: v } : entry)),
                      })
                    }
                  />
                  <TextInput
                    label="Child description"
                    value={child.desc}
                    onChange={(v) =>
                      updateNav(index, {
                        children: item.children.map((entry, i) => (i === childIndex ? { ...entry, desc: v } : entry)),
                      })
                    }
                  />
                  <button
                    type="button"
                    className="admin-danger"
                    onClick={() => updateNav(index, { children: item.children.filter((_, i) => i !== childIndex) })}
                  >
                    Delete child
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="admin-secondary"
                onClick={() =>
                  updateNav(index, {
                    children: [...(item.children || []), { label: "New link", href: "/", icon: "arrow-right", desc: "" }],
                  })
                }
              >
                Add child
              </button>
              {item.promo && (
                <>
                  <TextInput
                    label="Promo title"
                    value={item.promo.title}
                    onChange={(v) => updateNav(index, { promo: { ...item.promo, title: v } })}
                  />
                  <TextInput
                    label="Promo text"
                    value={item.promo.text}
                    onChange={(v) => updateNav(index, { promo: { ...item.promo, text: v } })}
                  />
                  <TextInput
                    label="Promo link"
                    value={item.promo.href}
                    onChange={(v) => updateNav(index, { promo: { ...item.promo, href: v } })}
                  />
                </>
              )}
            </div>
          ))}
        </section>
        <section className="admin-card">
          <h2>Footer</h2>
          <TextArea label="About" value={footer.about} onChange={(v) => setFooter((c) => ({ ...c, about: v }))} />
          <TextInput label="Newsletter label" value={footer.newsletterLabel} onChange={(v) => setFooter((c) => ({ ...c, newsletterLabel: v }))} />
          <TextInput label="Newsletter placeholder" value={footer.newsletterPlaceholder} onChange={(v) => setFooter((c) => ({ ...c, newsletterPlaceholder: v }))} />
          <TextInput label="Contact heading" value={footer.contactHeading} onChange={(v) => setFooter((c) => ({ ...c, contactHeading: v }))} />
          <TextInput label="Tagline" value={footer.tagline} onChange={(v) => setFooter((c) => ({ ...c, tagline: v }))} />
          <TextInput label="Made with line" value={footer.madeWith} onChange={(v) => setFooter((c) => ({ ...c, madeWith: v }))} />
          {(footer.columns || []).map((column, columnIndex) => (
            <div key={`${column.title}-${columnIndex}`} className="admin-nested">
              <TextInput
                label="Column title"
                value={column.title}
                onChange={(v) =>
                  setFooter((c) => ({
                    ...c,
                    columns: c.columns.map((item, i) => (i === columnIndex ? { ...item, title: v } : item)),
                  }))
                }
              />
              {(column.links || []).map((link, linkIndex) => (
                <div key={`${link.label}-${linkIndex}`} className="admin-nested">
                  <TextInput
                    label="Link label"
                    value={link.label}
                    onChange={(v) =>
                      setFooter((c) => ({
                        ...c,
                        columns: c.columns.map((item, i) =>
                          i === columnIndex
                            ? { ...item, links: item.links.map((entry, j) => (j === linkIndex ? { ...entry, label: v } : entry)) }
                            : item,
                        ),
                      }))
                    }
                  />
                  <TextInput
                    label="Link href"
                    value={link.href}
                    onChange={(v) =>
                      setFooter((c) => ({
                        ...c,
                        columns: c.columns.map((item, i) =>
                          i === columnIndex
                            ? { ...item, links: item.links.map((entry, j) => (j === linkIndex ? { ...entry, href: v } : entry)) }
                            : item,
                        ),
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          ))}
          {(footer.social || []).map((item, index) => (
            <div key={`${item.label}-${index}`} className="admin-nested">
              <TextInput
                label="Social label"
                value={item.label}
                onChange={(v) => setFooter((c) => ({ ...c, social: c.social.map((entry, i) => (i === index ? { ...entry, label: v } : entry)) }))}
              />
              <TextInput
                label="Social icon"
                value={item.icon}
                onChange={(v) => setFooter((c) => ({ ...c, social: c.social.map((entry, i) => (i === index ? { ...entry, icon: v } : entry)) }))}
              />
              <TextInput
                label="Social link"
                value={item.href}
                onChange={(v) => setFooter((c) => ({ ...c, social: c.social.map((entry, i) => (i === index ? { ...entry, href: v } : entry)) }))}
              />
            </div>
          ))}
          {(footer.contact || []).map((item, index) => (
            <div key={`${item.label}-${index}`} className="admin-nested">
              <TextInput
                label="Contact label"
                value={item.label}
                onChange={(v) => setFooter((c) => ({ ...c, contact: c.contact.map((entry, i) => (i === index ? { ...entry, label: v } : entry)) }))}
              />
              <TextInput
                label="Contact icon"
                value={item.icon}
                onChange={(v) => setFooter((c) => ({ ...c, contact: c.contact.map((entry, i) => (i === index ? { ...entry, icon: v } : entry)) }))}
              />
              <TextInput
                label="Contact link"
                value={item.href}
                onChange={(v) => setFooter((c) => ({ ...c, contact: c.contact.map((entry, i) => (i === index ? { ...entry, href: v } : entry)) }))}
              />
            </div>
          ))}
        </section>
        <p className="admin-status">{status}</p>
      </div>
    </>
  );
}
