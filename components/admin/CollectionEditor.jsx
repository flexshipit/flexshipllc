"use client";

import { useState } from "react";
import { saveSectionAction } from "@/app/admin/actions";
import AdminHeader from "./AdminHeader";
import { useAdminSave } from "./AdminSave";
import { ImageField, TextArea, TextInput, VideoField } from "./Fields";

function emptyItem(fields) {
  return Object.fromEntries(fields.map((field) => [field.key, field.type === "list" ? [] : ""]));
}

function itemTitle(item) {
  return item.name || item.title || item.q || item.label || item.quote || "Item";
}

export default function CollectionEditor({
  kicker,
  title,
  text,
  section,
  items,
  fields,
  idKey = "id",
}) {
  const [list, setList] = useState(items);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState("");
  const [dragIndex, setDragIndex] = useState(null);
  const current = list[active] || list[0];

  function update(index, key, value) {
    setList((itemsNow) => itemsNow.map((item, i) => (i === index ? { ...item, [key]: value } : item)));
  }

  function addItem() {
    const item = emptyItem(fields);
    if (idKey === "id" && !item.id) item.id = `item-${Date.now()}`;
    if (idKey === "slug" && !item.slug) item.slug = `item-${Date.now()}`;
    setList((itemsNow) => [...itemsNow, item]);
    setActive(list.length);
  }

  function removeItem(index) {
    setList((itemsNow) => itemsNow.filter((_, i) => i !== index));
    setActive((currentIndex) => Math.max(0, currentIndex - (index <= currentIndex ? 1 : 0)));
  }

  function moveItem(from, to) {
    if (from === to || from == null || to == null) return;
    setList((itemsNow) => {
      const next = [...itemsNow];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    setActive(to);
  }

  async function save() {
    setStatus("");
    try {
      await saveSectionAction(section, list);
      setStatus("Saved");
    } catch {
      setStatus("Could not save");
    }
  }

  useAdminSave(save);

  return (
    <>
      <AdminHeader
        kicker={kicker}
        title={title}
        text={text}
        action={
          <button type="button" className="admin-secondary" onClick={addItem}>
            Add {title}
          </button>
        }
      />
      <p className="admin-reorder-hint">Drag the index to reorder. Save to publish.</p>
      <div className="admin-collection">
        <ol className="admin-index">
          {list.map((item, index) => (
            <li key={item[idKey] || index}>
              <button
                type="button"
                draggable
                className={index === active ? "is-active" : ""}
                onClick={() => setActive(index)}
                onDragStart={() => setDragIndex(index)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => {
                  moveItem(dragIndex, index);
                  setDragIndex(null);
                }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {itemTitle(item)}
              </button>
            </li>
          ))}
        </ol>
        {current ? (
          <article className="admin-card">
            <div className="admin-card-top">
              <strong>{itemTitle(current)}</strong>
              <button type="button" className="admin-danger" onClick={() => removeItem(active)}>
                Delete
              </button>
            </div>
            {fields.map((field) => {
              if (field.type === "textarea") {
                return (
                  <TextArea
                    key={field.key}
                    label={field.label}
                    value={current[field.key]}
                    onChange={(next) => update(active, field.key, next)}
                    rows={field.rows}
                  />
                );
              }
              if (field.type === "image") {
                return (
                  <ImageField
                    key={field.key}
                    label={field.label}
                    value={current[field.key]}
                    onChange={(next) => update(active, field.key, next)}
                  />
                );
              }
              if (field.type === "video") {
                return (
                  <VideoField
                    key={field.key}
                    label={field.label}
                    value={current[field.key]}
                    onChange={(next) => update(active, field.key, next)}
                  />
                );
              }
              if (field.type === "list") {
                return (
                  <TextArea
                    key={field.key}
                    label={field.label}
                    value={(current[field.key] || []).join("\n")}
                    onChange={(next) =>
                      update(
                        active,
                        field.key,
                        next
                          .split("\n")
                          .map((line) => line.trim())
                          .filter(Boolean),
                      )
                    }
                    rows={4}
                  />
                );
              }
              return (
                <TextInput
                  key={field.key}
                  label={field.label}
                  value={current[field.key]}
                  onChange={(next) => update(active, field.key, field.type === "number" ? Number(next) : next)}
                  type={field.type === "number" ? "number" : "text"}
                />
              );
            })}
          </article>
        ) : (
          <p className="admin-status">Nothing here yet.</p>
        )}
      </div>
      <p className="admin-status">{status}</p>
    </>
  );
}
