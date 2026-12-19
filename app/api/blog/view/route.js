import { incrementPostViews } from "@/lib/blog/store";

const hits = new Map();

export async function POST(request) {
  const ip = request.headers.get("x-forwarded-for") || "local";
  const now = Date.now();
  const last = hits.get(ip) || 0;
  if (now - last < 4000) {
    return Response.json({ ok: true, skipped: true });
  }
  hits.set(ip, now);
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }
  const slug = String(body.slug || "").trim();
  if (!slug) return Response.json({ error: "Missing slug." }, { status: 400 });
  await incrementPostViews(slug);
  return Response.json({ ok: true });
}
