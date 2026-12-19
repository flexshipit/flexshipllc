import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

export function blogCronToken() {
  const secret = String(process.env.JWT_SECRET || "").trim();
  if (!secret) return "";
  return createHmac("sha256", secret).update("flexship-blog-cron").digest("hex");
}

function safeEqual(left, right) {
  const a = Buffer.from(String(left || ""));
  const b = Buffer.from(String(right || ""));
  if (!a.length || a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function authorizeCron(request) {
  const header = String(request.headers.get("authorization") || "");
  const bearer = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  const given = bearer || String(request.headers.get("x-blog-cron") || "").trim();
  const jwt = String(process.env.JWT_SECRET || "").trim();
  return safeEqual(given, blogCronToken()) || safeEqual(given, jwt);
}
