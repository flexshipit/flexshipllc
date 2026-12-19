"use client";

import { useAdminSave } from "./AdminSave";

export default function DashboardSave() {
  useAdminSave(async () => {});
  return null;
}
