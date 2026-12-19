import { readFile } from "fs/promises";
import path from "path";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set.");
const defaultContent = JSON.parse(await readFile(path.join(process.cwd(), "data", "content.json"), "utf8"));

function fillMissing(target, source) {
  if (Array.isArray(source)) return target ?? source;
  if (source && typeof source === "object") {
    const out = { ...(target && typeof target === "object" ? target : {}) };
    for (const [key, value] of Object.entries(source)) {
      out[key] = fillMissing(out[key], value);
    }
    return out;
  }
  return target ?? source;
}

function migrateNav(nav) {
  const items = Array.isArray(nav) ? nav : defaultContent.nav;
  const cleaned = items.map((item) => ({
    ...item,
    children: item.children?.filter((child) => child.href !== "/team"),
  }));
  if (cleaned.some((item) => item.href === "/team" && !item.children)) return cleaned;
  const team = { label: "Team", href: "/team" };
  const contactIndex = cleaned.findIndex((item) => item.href === "/contact" && !item.children);
  if (contactIndex >= 0) cleaned.splice(contactIndex, 0, team);
  else cleaned.push(team);
  return cleaned;
}

const client = new MongoClient(uri);
await client.connect();
const collection = client.db().collection("content");
const existing = await collection.findOne({ _id: "main" });
const next = fillMissing(existing || {}, defaultContent);
next.nav = migrateNav(existing?.nav || defaultContent.nav);
if (Array.isArray(next.cases)) {
  next.cases = next.cases.map((item) => ({
    ...item,
    body: item.body || item.summary || "",
  }));
}
delete next._id;
await collection.updateOne(
  { _id: "main" },
  { $set: { ...next, updatedAt: new Date().toISOString() } },
  { upsert: true },
);
await client.close();
console.log("Patched content: Team is a top-level nav page.");
