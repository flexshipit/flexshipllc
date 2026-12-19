import { loginAction } from "../actions";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata = { title: "Admin login" };
export const instant = false;

export default async function AdminLoginPage({ searchParams }) {
  if (await getAdminSession()) redirect("/admin");
  const params = await searchParams;
  const error = params?.error;
  const next = params?.next || "/admin";

  return (
    <div className="admin-login">
      <img src="/images/logo.png" alt="" width={56} height={56} />
      <p className="admin-kicker">01 — Sign in</p>
      <h1>Welcome in</h1>
      <p>Edit the live site, team, work, and inbox from one desk.</p>
      <form action={loginAction}>
        <input type="hidden" name="next" value={next} />
        <label>
          Email
          <input type="email" name="email" required autoFocus autoComplete="username" />
        </label>
        <label>
          Password
          <input type="password" name="password" required autoComplete="current-password" />
        </label>
        {error && <p className="admin-error">That email or password did not match.</p>}
        <button type="submit">Enter studio</button>
      </form>
    </div>
  );
}
