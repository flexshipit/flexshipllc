import "server-only";
import { io } from "next/cache";
import { cookies } from "next/headers";
import {
  SESSION_MAX_AGE,
  adminCookieName,
  createSessionToken,
  isValidSession,
  verifyAdminCredentials,
} from "./session";

export { adminCookieName, isValidSession, verifyAdminCredentials };

export async function getAdminSession() {
  const store = await cookies();
  await io();
  return isValidSession(store.get(adminCookieName())?.value);
}

export async function requireAdmin() {
  const ok = await getAdminSession();
  if (!ok) {
    throw new Error("Unauthorized");
  }
}

export async function setAdminSession(email) {
  const store = await cookies();
  store.set(adminCookieName(), await createSessionToken(email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(adminCookieName());
}
