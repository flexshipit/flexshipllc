export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function stripHtml(value) {
  return String(value || "")
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .trim();
}

export function cleanText(value, max = 8000) {
  return stripHtml(value).slice(0, max);
}

export function wordCountFromBlocks(blocks = []) {
  const parts = [];
  for (const block of blocks) {
    if (!block || typeof block !== "object") continue;
    if (block.text) parts.push(block.text);
    if (Array.isArray(block.items)) parts.push(block.items.join(" "));
    if (Array.isArray(block.rows)) {
      for (const row of block.rows) {
        if (Array.isArray(row)) parts.push(row.join(" "));
      }
    }
    if (Array.isArray(block.headers)) parts.push(block.headers.join(" "));
    if (block.caption) parts.push(block.caption);
    if (Array.isArray(block.faqs)) {
      for (const faq of block.faqs) {
        parts.push(faq.q || "", faq.a || "");
      }
    }
  }
  return parts
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

export function readingTimeMinutes(words) {
  return Math.max(1, Math.round(Number(words || 0) / 220));
}

export function similarTitle(a, b) {
  const left = new Set(slugify(a).split("-").filter((part) => part.length > 2));
  const right = new Set(slugify(b).split("-").filter((part) => part.length > 2));
  if (!left.size || !right.size) return false;
  let overlap = 0;
  for (const token of left) {
    if (right.has(token)) overlap += 1;
  }
  return overlap / Math.min(left.size, right.size) >= 0.7;
}

export function dhakaDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function dhakaDateTimeLabel(date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function isSafeHttpUrl(value) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function imageKitTransform(url, width = 1200) {
  const src = String(url || "");
  if (!src.includes("ik.imagekit.io") || src.includes("/tr:")) return src;
  try {
    const parsed = new URL(src);
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 2) return src;
    const [id, ...rest] = parts;
    parsed.pathname = `/${id}/tr:w-${width},q-80,f-auto/${rest.join("/")}`;
    return parsed.toString();
  } catch {
    return src;
  }
}
