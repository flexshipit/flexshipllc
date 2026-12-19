import "server-only";

function privateKey() {
  const value = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!value) {
    throw new Error("IMAGEKIT_PRIVATE_KEY is not set.");
  }
  return value;
}

async function uploadPayload(fileBlob, name, folder) {
  const body = new FormData();
  body.set("file", fileBlob, name);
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
  return data;
}

export async function uploadToImageKit(file, { folder = "/flexshipitllc", fileName } = {}) {
  const bytes = Buffer.from(await file.arrayBuffer());
  const name = fileName || file.name || `upload-${Date.now()}`;
  const data = await uploadPayload(new Blob([bytes], { type: file.type || "application/octet-stream" }), name, folder);
  return data.url;
}

export async function uploadBufferToImageKit(buffer, { folder = "/flexshipitllc/blog", fileName, mimeType } = {}) {
  const name = fileName || `blog-${Date.now()}.jpg`;
  const data = await uploadPayload(
    new Blob([buffer], { type: mimeType || "image/jpeg" }),
    name,
    folder,
  );
  return {
    fileId: data.fileId || "",
    url: data.url,
    name: data.name || name,
    width: data.width || null,
    height: data.height || null,
  };
}
