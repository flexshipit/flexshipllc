export function videoKind(url = "") {
  const value = String(url || "").trim();
  if (!value) return "none";
  if (/youtube\.com|youtu\.be|youtube-nocookie\.com|vimeo\.com/i.test(value)) return "embed";
  return "file";
}

export function embedSrc(url = "") {
  const value = String(url || "").trim();
  if (!value) return "";
  try {
    const parsed = new URL(value);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    }
    if (parsed.hostname.includes("youtube")) {
      const id = parsed.searchParams.get("v") || parsed.pathname.split("/").filter(Boolean).pop();
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      return `https://player.vimeo.com/video/${id}?autoplay=1`;
    }
  } catch {
    return value;
  }
  return value;
}

export function isVideoFile(file) {
  const type = String(file?.type || "");
  const name = String(file?.name || "");
  return type.startsWith("video/") || /\.(mp4|webm|ogg|mov|m4v)$/i.test(name);
}
