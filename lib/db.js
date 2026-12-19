import "server-only";
import { MongoClient } from "mongodb";

const globalForMongo = globalThis;

function uri() {
  const value = process.env.MONGODB_URI;
  if (!value) {
    throw new Error("MONGODB_URI is not set.");
  }
  return value;
}

export async function getDb() {
  if (!globalForMongo._flexshipMongo) {
    const client = new MongoClient(uri());
    globalForMongo._flexshipMongo = client.connect().then(() => client);
  }
  const client = await globalForMongo._flexshipMongo;
  return client.db();
}
