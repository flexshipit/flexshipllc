import "server-only";
import { io } from "next/cache";
import { getDb } from "./db";

function serialize(doc) {
  return {
    id: String(doc._id),
    createdAt: doc.createdAt,
    ...(doc.name ? { name: doc.name } : {}),
    ...(doc.email ? { email: doc.email } : {}),
    ...(doc.lane ? { lane: doc.lane } : {}),
    ...(doc.message ? { message: doc.message } : {}),
  };
}

export async function getInbox() {
  await io();
  const db = await getDb();
  const [contacts, newsletter] = await Promise.all([
    db.collection("contacts").find({}).sort({ createdAt: -1 }).toArray(),
    db.collection("newsletter").find({}).sort({ createdAt: -1 }).toArray(),
  ]);
  return {
    contacts: contacts.map(serialize),
    newsletter: newsletter.map(serialize),
  };
}

export async function addContact(entry) {
  const db = await getDb();
  await db.collection("contacts").insertOne({
    createdAt: new Date().toISOString(),
    name: entry.name,
    email: entry.email,
    lane: entry.lane,
    message: entry.message,
  });
}

export async function addSubscriber(email) {
  const db = await getDb();
  const existing = await db.collection("newsletter").findOne({ email });
  if (!existing) {
    await db.collection("newsletter").insertOne({
      createdAt: new Date().toISOString(),
      email,
    });
  }
}

export async function deleteInboxItem(kind, id) {
  const db = await getDb();
  const { ObjectId } = await import("mongodb");
  if (!ObjectId.isValid(id)) return;
  if (kind === "contacts") {
    await db.collection("contacts").deleteOne({ _id: new ObjectId(id) });
  }
  if (kind === "newsletter") {
    await db.collection("newsletter").deleteOne({ _id: new ObjectId(id) });
  }
}
