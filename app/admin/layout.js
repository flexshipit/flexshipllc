import { Suspense } from "react";
import { getAdminSession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminLayout({ children }) {
  const loggedIn = await getAdminSession();
  if (!loggedIn) {
    return <div className="admin-login-wrap">{children}</div>;
  }
  return (
    <AdminShell>
      <Suspense fallback={<p className="admin-status">Loading desk…</p>}>{children}</Suspense>
    </AdminShell>
  );
}
