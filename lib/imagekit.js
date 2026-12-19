import "server-only";

function privateKey() {
  const value = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!value) {
    throw new Error("IMAGEKIT_PRIVATE_KEY is not set.");
  }
  return value;
}

export async function uploadToImageKit(file, { folder = "/flexshipitllc", fileName } = {}) {
  const bytes = Buffer.from(await file.arrayBuffer());
  const name = fileName || file.name || `upload-${Date.now()}`;
  const body = new FormData();
  body.set("file", new Blob([bytes], { type: file.type || "application/octet-stream" }), name);
  body.set("fileName", name);
  body.set("folder", folder);
  body.set("useUniqueFileName", "true");

  const auth = Buffer.from(`${privateKey()}:`).toString("base64");
  const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    headers: { Authorization: `Basic ${auth}` },
    body,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.url) {
    throw new Error(data.message || "ImageKit upload failed.");
  }
  return data.url;
}
