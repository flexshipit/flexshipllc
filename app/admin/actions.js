"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearAdminSession,
  requireAdmin,
  setAdminSession,
  verifyAdminCredentials,
} from "@/lib/auth";
import { getContentFresh, saveContent } from "@/lib/content";
import { uploadToImageKit } from "@/lib/imagekit";
import { deleteInboxItem } from "@/lib/inbox";
import { sendMail } from "@/lib/mail";
import { isVideoFile } from "@/lib/video";

function refreshSite() {
  updateTag("content");
  revalidatePath("/", "layout");
}

export async function loginAction(formData) {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const next = String(formData.get("next") || "/admin");
  if (!verifyAdminCredentials(email, password)) {
    redirect("/admin/login?error=1");
  }
  await setAdminSession(email);
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function saveContentAction(nextContent) {
  await requireAdmin();
  await saveContent(nextContent);
  refreshSite();
  return { ok: true };
}

export async function saveSectionAction(section, value) {
  await requireAdmin();
  const content = await getContentFresh();
  content[section] = value;
  await saveContent(content);
  refreshSite();
  return { ok: true };
}

export async function uploadFileAction(formData) {
  await requireAdmin();
  const file = formData.get("file");
  const kind = String(formData.get("kind") || "image");
  if (!file || typeof file === "string") {
    return { error: kind === "video" ? "Choose a video or image file." : "Choose an image file." };
  }
  const type = String(file.type || "");
  const video = isVideoFile(file);
  if (kind === "video") {
    if (!video && !type.startsWith("image/")) {
      return { error: "Use an MP4, WEBM, MOV, or image file." };
    }
    if (file.size > 50 * 1024 * 1024) {
      return { error: "Videos must be under 50MB." };
    }
  } else {
    if (file.size > 6 * 1024 * 1024) {
      return { error: "Images must be under 6MB." };
    }
    if (!type.startsWith("image/") && !/\.(ico|svg)$/i.test(file.name || "")) {
      return { error: "Use a JPG, PNG, WEBP, GIF, ICO, or SVG file." };
    }
  }
  try {
    const url = await uploadToImageKit(file, { folder: video ? "/flexshipitllc/video" : "/flexshipitllc" });
    return { url };
  } catch (error) {
    return { error: error.message || "Upload failed." };
  }
}

export async function uploadImageAction(formData) {
  formData.set("kind", "image");
  return uploadFileAction(formData);
}

export async function sendTestMailAction(connect) {
  await requireAdmin();
  try {
    await sendMail(connect, {
      subject: "FlexShip IT LLC mailbox test",
      text: "The studio mailbox is connected.",
    });
    return { ok: true };
  } catch (error) {
    return { error: error.message || "Could not send test mail." };
  }
}

export async function deleteInboxAction(kind, id) {
  await requireAdmin();
  await deleteInboxItem(kind, id);
  revalidatePath("/admin/inbox");
  return { ok: true };
}
