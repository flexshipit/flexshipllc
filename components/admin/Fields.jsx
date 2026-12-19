"use client";

import { useState } from "react";
import { uploadFileAction } from "@/app/admin/actions";
import { videoKind } from "@/lib/video";
import VideoPlayer from "@/components/VideoPlayer";

export function Field({ label, children }) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function TextInput({ label, value, onChange, ...props }) {
  return (
    <Field label={label}>
      <input value={value || ""} onChange={(event) => onChange(event.target.value)} {...props} />
    </Field>
  );
}

export function TextArea({ label, value, onChange, rows = 4 }) {
  return (
    <Field label={label}>
      <textarea rows={rows} value={value || ""} onChange={(event) => onChange(event.target.value)} />
    </Field>
  );
}

function MediaPreview({ value, kind }) {
  if (!value) return <div className="admin-image-empty">The picture appears here as soon as you choose it.</div>;
  if (kind === "video" && videoKind(value) === "file") {
    return <video src={value} muted playsInline className="admin-media-preview" />;
  }
  if (kind === "video") {
    return <div className="admin-image-empty">Embed ready</div>;
  }
  return <img src={value} alt="" />;
}

export function MediaField({ label, value, onChange, kind = "image", hint }) {
  const [status, setStatus] = useState("");
  const accept = kind === "video" ? "video/*,image/*" : "image/*,.ico,.svg";

  async function onFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus("Uploading…");
    const data = new FormData();
    data.set("file", file);
    data.set("kind", kind);
    const result = await uploadFileAction(data);
    if (result?.url) {
      onChange(result.url);
      setStatus("Live");
    } else {
      setStatus(result?.error || "Upload failed");
    }
  }

  return (
    <div className="admin-field">
      <span>{label}</span>
      <div className="admin-image-field">
        <MediaPreview value={value} kind={kind} />
        <div>
          <label className="admin-replace">
            Replace file
            <input type="file" accept={accept} onChange={onFile} />
          </label>
          <button type="button" className="admin-danger" onClick={() => onChange("")}>
            Delete
          </button>
          <input
            value={value || ""}
            onChange={(event) => onChange(event.target.value)}
            placeholder={kind === "video" ? "MP4 URL, ImageKit URL, or YouTube embed" : "ImageKit URL or /photos/..."}
          />
          <small>{status || hint || "The picture appears here as soon as you choose it."}</small>
        </div>
      </div>
    </div>
  );
}

export function ImageField({ label, value, onChange, hint }) {
  return <MediaField label={label} value={value} onChange={onChange} kind="image" hint={hint} />;
}

export function VideoField({ label, value, onChange, poster }) {
  return (
    <div>
      {value ? (
        <div className="admin-video-preview">
          <VideoPlayer src={value} poster={poster} title={label} className="size-full object-cover" />
        </div>
      ) : null}
      <MediaField
        label={label}
        value={value}
        onChange={onChange}
        kind="video"
        hint="Upload any MP4, WEBM, or MOV, or paste a file or YouTube URL."
      />
    </div>
  );
}

export function SaveButton({ pending, onClick, label = "Save" }) {
  return (
    <button type="button" className="admin-save" onClick={onClick} disabled={pending}>
      {pending ? "Saving…" : label}
    </button>
  );
}
