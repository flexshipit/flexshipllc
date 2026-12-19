import "server-only";
import { FREE_TEXT_MODELS } from "./constants";

const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta";

function apiKey() {
  const value = String(process.env.GEMINI_API_KEY || "").trim();
  if (!value) {
    throw new Error("GEMINI_API_KEY is not set.");
  }
  return value;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function quotaMessage(status, body) {
  const text = JSON.stringify(body || {});
  if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(text)) {
    return "Gemini free-tier quota is exhausted. Try again later or lower daily generation attempts.";
  }
  if (status === 401 || status === 403) {
    return "Gemini rejected the API key or this model is not available on the current plan.";
  }
  return body?.error?.message || `Gemini request failed (${status}).`;
}

export async function listGeminiModels() {
  const response = await fetch(`${GEMINI_BASE}/models`, {
    headers: { "x-goog-api-key": apiKey() },
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(quotaMessage(response.status, data));
  }
  return (data.models || []).map((model) => String(model.name || "").replace(/^models\//, ""));
}

export async function resolveTextModel(preferred) {
  const wanted = String(preferred || FREE_TEXT_MODELS[0]).trim();
  try {
    const available = await listGeminiModels();
    if (available.includes(wanted)) return wanted;
    const fallback = FREE_TEXT_MODELS.find((model) => available.includes(model));
    if (fallback) return fallback;
  } catch {
    return wanted;
  }
  return wanted;
}

async function generateContent(model, body, { timeoutMs = 120000, retries = 2 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(`${GEMINI_BASE}/models/${encodeURIComponent(model)}:generateContent`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey(),
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = quotaMessage(response.status, data);
        if ((response.status === 429 || response.status >= 500) && attempt < retries) {
          await sleep(1500 * (attempt + 1));
          lastError = new Error(message);
          continue;
        }
        throw new Error(message);
      }
      return data;
    } catch (error) {
      lastError = error.name === "AbortError" ? new Error("Gemini request timed out.") : error;
      if (attempt >= retries) throw lastError;
      await sleep(1200 * (attempt + 1));
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

function candidateText(data) {
  const parts = data?.candidates?.[0]?.content?.parts || [];
  return parts
    .map((part) => part.text || "")
    .join("")
    .trim();
}

function candidateImage(data) {
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const image = parts.find((part) => part.inlineData?.data || part.inline_data?.data);
  const inline = image?.inlineData || image?.inline_data;
  if (!inline?.data) return null;
  return {
    mimeType: inline.mimeType || inline.mime_type || "image/png",
    buffer: Buffer.from(inline.data, "base64"),
  };
}

export function usageFrom(data) {
  const usage = data?.usageMetadata || {};
  return {
    promptTokens: usage.promptTokenCount || 0,
    outputTokens: usage.candidatesTokenCount || 0,
    totalTokens: usage.totalTokenCount || 0,
  };
}

export async function generateJson({ model, prompt, schema, timeoutMs }) {
  const data = await generateContent(
    model,
    {
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseJsonSchema: schema,
        maxOutputTokens: 16384,
      },
    },
    { timeoutMs },
  );
  const text = candidateText(data);
  if (!text) throw new Error("Gemini returned an empty article.");
  try {
    return { json: JSON.parse(text), usage: usageFrom(data), raw: data };
  } catch {
    throw new Error("Gemini returned invalid JSON.");
  }
}

export async function generateImage({ model, prompt }) {
  const data = await generateContent(
    model,
    {
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ["TEXT", "IMAGE"],
      },
    },
    { timeoutMs: 90000, retries: 1 },
  );
  const image = candidateImage(data);
  if (!image) {
    throw new Error("This Gemini model did not return an image. Free-tier keys usually cannot generate images.");
  }
  return { ...image, usage: usageFrom(data) };
}
