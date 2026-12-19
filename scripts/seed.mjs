import { readFile } from "fs/promises";
import path from "path";
import { MongoClient } from "mongodb";

const root = process.cwd();
const uri = process.env.MONGODB_URI;
const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;

if (!uri) throw new Error("MONGODB_URI is not set.");
if (!privateKey) throw new Error("IMAGEKIT_PRIVATE_KEY is not set.");

const files = [
  ["logo", "public/images/logo.png", "logo.png"],
  ["hero", "public/photos/hero-team.jpg", "hero-team.jpg"],
  ["howWeWork", "public/photos/how-we-work.jpg", "how-we-work.jpg"],
  ["ibrahim", "public/photos/team/ibrahim-mahmud.jpg", "ibrahim-mahmud.jpg"],
  ["tanvir", "public/photos/team/tanvir-hasan.jpg", "tanvir-hasan.jpg"],
  ["rashedul", "public/photos/team/rashedul-islam.jpg", "rashedul-islam.jpg"],
  ["saleh", "public/photos/team/saleh-adib-hasnat.jpg", "saleh-adib-hasnat.jpg"],
  ["prethom", "public/photos/team/prethom-saha.jpg", "prethom-saha.jpg"],
  ["raufur", "public/photos/team/raufur-rahman.jpg", "raufur-rahman.jpg"],
  ["abdullah", "public/photos/team/abdullah-al-mehedi-hasan.jpg", "abdullah-al-mehedi-hasan.jpg"],
  ["habibur", "public/photos/team/md-habibur-rahman.jpg", "md-habibur-rahman.jpg"],
  ["arafat", "public/photos/team/arafat-sunny.jpg", "arafat-sunny.jpg"],
  ["case1", "public/photos/case-1.jpg", "case-1.jpg"],
  ["case2", "public/photos/case-2.jpg", "case-2.jpg"],
  ["case3", "public/photos/case-3.jpg", "case-3.jpg"],
  ["case4", "public/photos/case-4.jpg", "case-4.jpg"],
  ["case5", "public/photos/case-5.jpg", "case-5.jpg"],
  ["case6", "public/photos/case-6.jpg", "case-6.jpg"],
];

async function upload(localPath, fileName) {
  const bytes = await readFile(path.join(root, localPath));
  const body = new FormData();
  body.set("file", new Blob([bytes]), fileName);
  body.set("fileName", fileName);
  body.set("folder", "/flexshipitllc");
  body.set("useUniqueFileName", "true");
  const auth = Buffer.from(`${privateKey}:`).toString("base64");
  const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    headers: { Authorization: `Basic ${auth}` },
    body,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.url) {
    throw new Error(`${fileName}: ${data.message || response.statusText}`);
  }
  return data.url;
}

function rewrite(content, urls) {
  const next = structuredClone(content);
  next.site = {
    ...next.site,
    url: process.env.NEXT_PUBLIC_SITE_URL || next.site.url,
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
      ? `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`
      : next.site.whatsapp,
    logo: urls.logo,
  };
  next.hero = { ...next.hero, image: urls.hero };
  next.about = { ...next.about, howWeWorkImage: urls.howWeWork };
  const teamMap = {
    "ibrahim-mahmud": urls.ibrahim,
    "tanvir-hasan": urls.tanvir,
    "rashedul-islam": urls.rashedul,
    "saleh-adib-hasnat": urls.saleh,
    "prethom-saha": urls.prethom,
    "raufur-rahman": urls.raufur,
    "abdullah-al-mehedi-hasan": urls.abdullah,
    "md-habibur-rahman": urls.habibur,
    "arafat-sunny": urls.arafat,
  };
  next.team = (next.team || []).map((person) => ({
    ...person,
    image: teamMap[person.id] || person.image,
  }));
  const caseMap = {
    "/photos/case-1.jpg": urls.case1,
    "/photos/case-2.jpg": urls.case2,
    "/photos/case-3.jpg": urls.case3,
    "/photos/case-4.jpg": urls.case4,
    "/photos/case-5.jpg": urls.case5,
    "/photos/case-6.jpg": urls.case6,
  };
  next.cases = (next.cases || []).map((item) => ({
    ...item,
    image: caseMap[item.image] || item.image,
  }));
  const avatarMap = {
    "/photos/team/md-habibur-rahman.jpg": urls.habibur,
    "/photos/team/abdullah-al-mehedi-hasan.jpg": urls.abdullah,
    "/photos/team/saleh-adib-hasnat.jpg": urls.saleh,
    "/photos/team/prethom-saha.jpg": urls.prethom,
    "/photos/team/tanvir-hasan.jpg": urls.tanvir,
  };
  next.testimonials = (next.testimonials || []).map((item) => ({
    ...item,
    avatar: avatarMap[item.avatar] || item.avatar,
  }));
  return next;
}

const client = new MongoClient(uri);
await client.connect();
const db = client.db();
const existing = await db.collection("content").findOne({ _id: "main" });
const source = existing
  ? (({ _id, updatedAt, ...rest }) => rest)(existing)
  : JSON.parse(await readFile(path.join(root, "data", "content.json"), "utf8"));

const alreadyHosted = String(source?.site?.logo || "").includes("ik.imagekit.io");
let content = source;
if (!alreadyHosted) {
  const urls = {};
  for (const [key, localPath, fileName] of files) {
    urls[key] = await upload(localPath, fileName);
    console.log(`uploaded ${fileName}`);
  }
  content = rewrite(source, urls);
}

await db.collection("content").updateOne(
  { _id: "main" },
  { $set: { ...content, updatedAt: new Date().toISOString() } },
  { upsert: true },
);
await db.collection("contacts").createIndex({ createdAt: -1 });
await db.collection("newsletter").createIndex({ email: 1 }, { unique: true });
console.log("MongoDB content is ready.");
await client.close();
