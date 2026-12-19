import { NextResponse } from "next/server";
import { adminCookieName, isValidSession } from "@/lib/session";

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin") || pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }
  const session = request.cookies.get(adminCookieName())?.value;
  if (!(await isValidSession(session))) {
    const login = new URL("/admin/login", request.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
