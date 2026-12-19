import { BLOG_STATUSES } from "./constants";
import { cleanText, isSafeHttpUrl, readingTimeMinutes, slugify, wordCountFromBlocks } from "./text";

const BLOCK_TYPES = new Set(["h2", "h3", "p", "ul", "ol", "table", "quote", "image", "faq"]);

export function sanitizeBlocks(blocks = []) {
  return (Array.isArray(blocks) ? blocks : [])
    .map((block) => {
      if (!block || !BLOCK_TYPES.has(block.type)) return null;
      if (block.type === "ul" || block.type === "ol") {
        const items = (block.items || []).map((item) => cleanText(item, 500)).filter(Boolean);
        return items.length ? { type: block.type, items } : null;
      }
      if (block.type === "table") {
        const headers = (block.headers || []).map((item) => cleanText(item, 80)).filter(Boolean);
        const rows = (block.rows || [])
          .map((row) => (Array.isArray(row) ? row.map((cell) => cleanText(cell, 200)) : []))
          .filter((row) => row.length);
        return headers.length && rows.length ? { type: "table", headers, rows } : null;
      }
      if (block.type === "image") {
        if (!isSafeHttpUrl(block.url)) return null;
        return {
          type: "image",
          url: block.url,
          alt: cleanText(block.alt || "", 160),
          caption: cleanText(block.caption || "", 240),
          attribution: cleanText(block.attribution || "", 240),
        };
      }
      if (block.type === "faq") {
        const faqs = (block.faqs || [])
          .map((faq) => ({ q: cleanText(faq.q, 200), a: cleanText(faq.a, 1200) }))
          .filter((faq) => faq.q && faq.a);
        return faqs.length ? { type: "faq", faqs } : null;
      }
      const text = cleanText(block.text, block.type === "p" ? 4000 : 240);
      return text ? { type: block.type, text } : null;
    })
    .filter(Boolean);
}

export function sanitizeImage(image, type) {
  if (!image?.url || !isSafeHttpUrl(image.url)) return null;
  return {
    fileId: cleanText(image.fileId || "", 80),
    url: image.url,
    alt: cleanText(image.alt || "", 160),
    caption: cleanText(image.caption || "", 240),
    position: cleanText(image.position || type, 40),
    source: cleanText(image.source || "", 40),
    attribution: cleanText(image.attribution || "", 240),
    license: cleanText(image.license || "", 80),
    sourceUrl: isSafeHttpUrl(image.sourceUrl) ? image.sourceUrl : "",
    type,
  };
}

export function buildToc(blocks) {
  return blocks
    .filter((block) => block.type === "h2" || block.type === "h3")
    .map((block) => ({
      id: slugify(block.text),
      text: block.text,
      level: block.type === "h3" ? 3 : 2,
    }));
}

export function validateArticle(article, { minWords = 2000, requireImages = true } = {}) {
  const errors = [];
  if (!article.title) errors.push("Title is required.");
  if (!article.slug) errors.push("Slug is required.");
  if (!article.excerpt) errors.push("Excerpt is required.");
  if (!article.categorySlug) errors.push("Category is required.");
  if (!BLOG_STATUSES.includes(article.status)) errors.push("Status is invalid.");
  const words = wordCountFromBlocks(article.content);
  if (article.source === "ai" && words < minWords) {
    errors.push(`AI articles need at least ${minWords} words. This draft has ${words}.`);
  }
  const images = [article.featuredImage, ...(article.inlineImages || [])].filter(Boolean);
  if (requireImages && article.status === "published" && images.length < 2) {
    errors.push("Published articles need 2–3 relevant images.");
  }
  return {
    ok: errors.length === 0,
    errors,
    wordCount: words,
    readingTime: readingTimeMinutes(words),
  };
}

export function articleFromGemini(payload, extras) {
  const content = sanitizeBlocks(payload.content || payload.sections || []);
  const faqs = (payload.faqs || [])
    .map((faq) => ({ q: cleanText(faq.q || faq.question, 200), a: cleanText(faq.a || faq.answer, 1200) }))
    .filter((faq) => faq.q && faq.a);
  if (faqs.length && !content.some((block) => block.type === "faq")) {
    content.push({ type: "faq", faqs });
  }
  return {
    title: cleanText(payload.headline || payload.title, 160),
    seoTitle: cleanText(payload.seoTitle || payload.title, 70),
    slug: slugify(payload.slug || payload.headline || payload.title),
    excerpt: cleanText(payload.excerpt, 320),
    seoDescription: cleanText(payload.seoDescription || payload.excerpt, 170),
    keywords: (payload.keywords || []).map((item) => cleanText(item, 40)).filter(Boolean).slice(0, 12),
    content,
    toc: buildToc(content),
    faqs,
    references: (payload.references || [])
      .map((item) => ({
        title: cleanText(item.title || item, 160),
        url: isSafeHttpUrl(item.url) ? item.url : "",
      }))
      .filter((item) => item.title),
    relatedSlugs: [],
    ...extras,
  };
}
