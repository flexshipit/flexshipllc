import "server-only";
import { readFile } from "fs/promises";
import path from "path";
import { cacheLife, cacheTag, io } from "next/cache";
import { defaultContent } from "./defaults";
import { getDb, mongoUri } from "./db";

const CONTENT_ID = "main";

function migrateNav(nav) {
  const items = Array.isArray(nav) ? nav : defaultContent.nav;
  const hasTeamPage = items.some((item) => item.href === "/team" && !item.children);
  const cleaned = items.map((item) => ({
    ...item,
    children: item.children?.filter((child) => child.href !== "/team"),
  }));
  const resources = cleaned.find((item) => item.label === "Resources" && Array.isArray(item.children));
  if (resources && !resources.children.some((child) => child.href === "/blog")) {
    resources.children = [
      { label: "Blog", href: "/blog", icon: "book-open", desc: "Dropshipping and marketplace guides" },
      ...resources.children,
    ];
  }
  if (hasTeamPage) return cleaned;
  const team = { label: "Team", href: "/team" };
  const contactIndex = cleaned.findIndex((item) => item.href === "/contact" && !item.children);
  if (contactIndex >= 0) cleaned.splice(contactIndex, 0, team);
  else cleaned.push(team);
  return cleaned;
}

function mergeContent(saved) {
  return {
    ...defaultContent,
    ...saved,
    site: { ...defaultContent.site, ...saved?.site },
    hero: { ...defaultContent.hero, ...saved?.hero },
    about: { ...defaultContent.about, ...saved?.about },
    connect: { ...defaultContent.connect, ...saved?.connect },
    process: {
      ...defaultContent.process,
      ...saved?.process,
      steps: saved?.process?.steps || defaultContent.process.steps,
    },
    dropshipping: { ...defaultContent.dropshipping, ...saved?.dropshipping },
    marketing: { ...defaultContent.marketing, ...saved?.marketing },
    web: { ...defaultContent.web, ...saved?.web },
    teamSection: { ...defaultContent.teamSection, ...saved?.teamSection },
    workPage: { ...defaultContent.workPage, ...saved?.workPage },
    faqSection: { ...defaultContent.faqSection, ...saved?.faqSection },
    blogSection: { ...defaultContent.blogSection, ...saved?.blogSection },
    insightsPage: { ...defaultContent.insightsPage, ...saved?.insightsPage },
    aboutPage: { ...defaultContent.aboutPage, ...saved?.aboutPage },
    servicesPage: { ...defaultContent.servicesPage, ...saved?.servicesPage },
    contactPage: { ...defaultContent.contactPage, ...saved?.contactPage },
    footer: { ...defaultContent.footer, ...saved?.footer },
    legal: { ...defaultContent.legal, ...saved?.legal },
    cta: { ...defaultContent.cta, ...saved?.cta },
    nav: migrateNav(saved?.nav),
    sectors: saved?.sectors || defaultContent.sectors,
    services: saved?.services || defaultContent.services,
    team: saved?.team || defaultContent.team,
    categories: saved?.categories || defaultContent.categories,
    cases: saved?.cases || defaultContent.cases,
    testimonials: saved?.testimonials || defaultContent.testimonials,
    faqs: saved?.faqs || defaultContent.faqs,
    posts: saved?.posts || defaultContent.posts,
  };
}

function stripMeta(doc) {
  if (!doc) return null;
  const { _id, updatedAt, ...rest } = doc;
  return rest;
}

async function seedFromDisk() {
  try {
    const raw = await readFile(path.join(process.cwd(), "data", "content.json"), "utf8");
    return mergeContent(JSON.parse(raw));
  } catch {
    return defaultContent;
  }
}

async function readContentFromDb() {
  if (!mongoUri()) {
    return seedFromDisk();
  }

  try {
    const db = await getDb();
    const collection = db.collection("content");
    const existing = await collection.findOne({ _id: CONTENT_ID });
    if (existing) {
      return mergeContent(stripMeta(existing));
    }
    const seeded = await seedFromDisk();
    await collection.updateOne(
      { _id: CONTENT_ID },
      { $set: { ...seeded, updatedAt: new Date().toISOString() } },
      { upsert: true },
    );
    return seeded;
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build") {
      return seedFromDisk();
    }
    throw error;
  }
}

export async function getContent() {
  "use cache";
  cacheTag("content");
  if (!mongoUri()) {
    cacheLife("minutes");
    return seedFromDisk();
  }
  cacheLife("max");
  return readContentFromDb();
}

export async function getContentFresh() {
  await io();
  return readContentFromDb();
}

export async function saveContent(next) {
  const merged = mergeContent(next);
  const db = await getDb();
  await db.collection("content").updateOne(
    { _id: CONTENT_ID },
    { $set: { ...merged, updatedAt: new Date().toISOString() } },
    { upsert: true },
  );
  return merged;
}

export function teamPhotos(content) {
  return (content.team || []).slice(0, 4).map((person) => person.image);
}
