import { SignJWT, jwtVerify } from "jose";

export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

export function adminCookieName() {
  return process.env.ADMIN_COOKIE_NAME || "flexship_it_llc_token";
}

function secretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not set.");
  }
  return new TextEncoder().encode(secret);
}

function adminEmail() {
  return String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
}

function adminPassword() {
  return String(process.env.ADMIN_PASSWORD || "");
}

function safeEqual(a, b) {
  const left = String(a);
  const right = String(b);
  if (left.length !== right.length) return false;
  let mismatch = 0;
  for (let i = 0; i < left.length; i += 1) {
    mismatch |= left.charCodeAt(i) ^ right.charCodeAt(i);
  }
  return mismatch === 0;
}

export function verifyAdminCredentials(email, password) {
  const expectedEmail = adminEmail();
  const expectedPassword = adminPassword();
  if (!expectedEmail || !expectedPassword) return false;
  return safeEqual(String(email || "").trim().toLowerCase(), expectedEmail) && safeEqual(password, expectedPassword);
}

export async function createSessionToken(email) {
  return new SignJWT({ role: "admin", email: String(email || "").trim().toLowerCase() })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secretKey());
}

export async function isValidSession(value) {
  if (!value) return false;
  try {
    const { payload } = await jwtVerify(String(value), secretKey());
    return payload.role === "admin";
  } catch {
    return false;
  }
}
