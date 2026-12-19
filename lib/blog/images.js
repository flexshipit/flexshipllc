import "server-only";
import { uploadBufferToImageKit } from "@/lib/imagekit";
import { generateImage } from "./gemini";
import { cleanText, isSafeHttpUrl, slugify } from "./text";

const OPEN_LICENSE = /^(cc0|cc-by|cc by|public domain|pd|cc-by-sa|cc by-sa)/i;

function wikiHeaders() {
  return {
    "User-Agent": "FlexShipITLLCBlog/1.0 (https://flexshipit.com; editorial image fallback)",
    Accept: "application/json",
  };
}

function licenseOk(meta = {}) {
  const license = String(meta.LicenseShortName?.value || meta.License?.value || meta.UsageTerms?.value || "");
  return OPEN_LICENSE.test(license.replace(/<[^>]+>/g, ""));
}

function attributionFrom(meta = {}, title) {
  const artist = cleanText(meta.Artist?.value || meta.Credit?.value || "Wikimedia Commons contributor", 200);
  const license = cleanText(meta.LicenseShortName?.value || meta.License?.value || "See source", 80);
  return `${title} — ${artist} / ${license}`;
}

async function searchCommons(query) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("origin", "*");
  url.searchParams.set("generator", "search");
  url.searchParams.set("gsrsearch", query);
  url.searchParams.set("gsrnamespace", "6");
  url.searchParams.set("gsrlimit", "12");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url|mime|size|extmetadata");
  url.searchParams.set("iiurlwidth", "1600");

  const response = await fetch(url, { headers: wikiHeaders(), cache: "no-store" });
  if (!response.ok) throw new Error("Wikimedia Commons search failed.");
  const data = await response.json();
  const pages = Object.values(data?.query?.pages || {});
  return pages
    .map((page) => {
      const info = page.imageinfo?.[0];
      if (!info) return null;
      const mime = String(info.mime || "");
      if (!mime.startsWith("image/") || mime.includes("svg")) return null;
      const meta = info.extmetadata || {};
      if (!licenseOk(meta)) return null;
      const download = info.thumburl || info.url;
      if (!isSafeHttpUrl(download)) return null;
      return {
        title: cleanText(page.title || query, 160),
        downloadUrl: download,
        sourceUrl: info.descriptionurl || info.url,
        mimeType: mime,
        license: cleanText(meta.LicenseShortName?.value || meta.License?.value || "", 80),
        attribution: attributionFrom(meta, cleanText(page.title || query, 160)),
      };
    })
    .filter(Boolean);
}

async function downloadImage(url) {
  const parsed = new URL(url);
  if (!["upload.wikimedia.org", "commons.wikimedia.org"].includes(parsed.hostname) && !parsed.hostname.endsWith(".wikimedia.org")) {
    throw new Error("Blocked image host.");
  }
  const response = await fetch(url, { headers: wikiHeaders(), cache: "no-store" });
  if (!response.ok) throw new Error("Could not download a licensed image.");
  const mimeType = response.headers.get("content-type") || "image/jpeg";
  if (!mimeType.startsWith("image/")) throw new Error("The downloaded file was not an image.");
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 8_000) throw new Error("The downloaded image was too small.");
  if (buffer.length > 6_000_000) throw new Error("The downloaded image was too large.");
  return { buffer, mimeType };
}

async function uploadEditorialImage({ buffer, mimeType, fileName }) {
  return uploadBufferToImageKit(buffer, {
    folder: "/flexshipitllc/blog",
    fileName,
    mimeType,
  });
}

export async function collectArticleImages({
  title,
  categoryName,
  queries,
  count = 3,
  preferredSource = "auto",
  imageModel,
}) {
  const wanted = Math.min(3, Math.max(2, Number(count) || 3));
  const searchTerms = (queries?.length ? queries : [`${categoryName} ecommerce`, `${title} warehouse packing`, "online store laptop desk"])
    .map((item) => cleanText(item, 80))
    .filter(Boolean);
  const images = [];
  const notes = [];

  if (preferredSource !== "stock") {
    for (let i = 0; i < wanted; i += 1) {
      try {
        const generated = await generateImage({
          model: imageModel,
          prompt: `Professional editorial photograph for an ecommerce article titled "${title}". Theme: ${searchTerms[i] || categoryName}. Natural lighting, no text, no logos, no watermarks, no celebrity likeness, no fake marketplace UI.`,
        });
        const uploaded = await uploadEditorialImage({
          buffer: generated.buffer,
          mimeType: generated.mimeType,
          fileName: `${slugify(title) || "article"}-${i + 1}.png`,
        });
        images.push({
          fileId: uploaded.fileId,
          url: uploaded.url,
          alt: `${title} illustration ${i + 1}`,
          caption: i === 0 ? title : searchTerms[i] || categoryName,
          position: i === 0 ? "featured" : `inline-${i}`,
          source: "gemini",
          attribution: "",
          license: "Generated for FlexShip IT LLC",
          type: i === 0 ? "featured" : "inline",
        });
      } catch (error) {
        notes.push(error.message);
        break;
      }
    }
  }

  if (images.length < wanted) {
    const used = new Set();
    for (const term of searchTerms) {
      if (images.length >= wanted) break;
      let hits = [];
      try {
        hits = await searchCommons(`${term} ${categoryName}`);
      } catch (error) {
        notes.push(error.message);
        continue;
      }
      for (const hit of hits) {
        if (images.length >= wanted) break;
        if (used.has(hit.downloadUrl)) continue;
        used.add(hit.downloadUrl);
        try {
          const file = await downloadImage(hit.downloadUrl);
          const uploaded = await uploadEditorialImage({
            buffer: file.buffer,
            mimeType: file.mimeType,
            fileName: `${slugify(hit.title) || "commons"}-${images.length + 1}.jpg`,
          });
          images.push({
            fileId: uploaded.fileId,
            url: uploaded.url,
            alt: hit.title,
            caption: hit.title,
            position: images.length === 0 ? "featured" : `inline-${images.length}`,
            source: "wikimedia",
            attribution: hit.attribution,
            license: hit.license,
            sourceUrl: hit.sourceUrl,
            type: images.length === 0 ? "featured" : "inline",
          });
        } catch (error) {
          notes.push(error.message);
        }
      }
    }
  }

  return {
    images,
    ok: images.length >= 2,
    notes,
  };
}
