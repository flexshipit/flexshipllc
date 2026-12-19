import "server-only";
import { ObjectId } from "mongodb";
import { cacheLife, cacheTag, io } from "next/cache";

export async function readyAdminBlog() {
  await io();
  await ensureBlogReady();
  await publishDueScheduledPosts();
}
import { getDb, mongoUri } from "@/lib/db";
import { DEFAULT_AUTOMATION, DEFAULT_CATEGORIES } from "./constants";
import { slugify } from "./text";

const globalForBlog = globalThis;

function oid(id) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

function serialize(doc) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { id: String(_id), ...rest };
}

export async function blogCollections() {
  const db = await getDb();
  return {
    db,
    posts: db.collection("blog_posts"),
    categories: db.collection("blog_categories"),
    tags: db.collection("blog_tags"),
    topics: db.collection("blog_topics"),
    automation: db.collection("blog_automation"),
    logs: db.collection("blog_generation_logs"),
    locks: db.collection("blog_locks"),
  };
}

export async function ensureBlogReady() {
  if (!mongoUri()) return false;
  if (globalForBlog._flexshipBlogReady) return true;
  const cols = await blogCollections();
  await Promise.all([
    cols.posts.createIndex({ slug: 1 }, { unique: true }),
    cols.posts.createIndex({ status: 1, publishedAt: -1 }),
    cols.posts.createIndex({ categorySlug: 1, status: 1 }),
    cols.posts.createIndex({ tags: 1 }),
    cols.posts.createIndex({ publishDay: 1, source: 1 }),
    cols.categories.createIndex({ slug: 1 }, { unique: true }),
    cols.tags.createIndex({ slug: 1 }, { unique: true }),
    cols.topics.createIndex({ status: 1, createdAt: -1 }),
    cols.topics.createIndex({ slug: 1 }),
    cols.logs.createIndex({ createdAt: -1 }),
    cols.locks.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ]);

  const now = new Date().toISOString();
  for (const [index, category] of DEFAULT_CATEGORIES.entries()) {
    await cols.categories.updateOne(
      { slug: category.slug },
      {
        $setOnInsert: {
          ...category,
          image: "",
          status: "active",
          sortOrder: index,
          createdAt: now,
          updatedAt: now,
        },
      },
      { upsert: true },
    );
  }

  await cols.automation.updateOne(
    { _id: "main" },
    { $setOnInsert: { ...DEFAULT_AUTOMATION, updatedAt: now } },
    { upsert: true },
  );

  globalForBlog._flexshipBlogReady = true;
  return true;
}

export async function getAutomationSettings() {
  if (!(await ensureBlogReady())) return { ...DEFAULT_AUTOMATION };
  const cols = await blogCollections();
  const saved = await cols.automation.findOne({ _id: "main" });
  return { ...DEFAULT_AUTOMATION, ...saved };
}

export async function saveAutomationSettings(next) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const current = await getAutomationSettings();
  const merged = {
    ...current,
    ...next,
    _id: "main",
    postsPerDay: Math.min(5, Math.max(1, Number(next.postsPerDay ?? current.postsPerDay) || 1)),
    imageCount: Math.min(3, Math.max(2, Number(next.imageCount ?? current.imageCount) || 3)),
    minWords: Math.max(1200, Number(next.minWords ?? current.minWords) || 2000),
    maxWords: Math.max(Number(next.minWords ?? current.minWords) || 2000, Number(next.maxWords ?? current.maxWords) || 3000),
    maxDailyAttempts: Math.min(8, Math.max(1, Number(next.maxDailyAttempts ?? current.maxDailyAttempts) || 3)),
    updatedAt: new Date().toISOString(),
  };
  await cols.automation.updateOne({ _id: "main" }, { $set: merged }, { upsert: true });
  return merged;
}

export async function listCategories({ includeInactive = false } = {}) {
  if (!(await ensureBlogReady())) return [];
  const cols = await blogCollections();
  const query = includeInactive ? {} : { status: "active" };
  const rows = await cols.categories.find(query).sort({ sortOrder: 1, name: 1 }).toArray();
  return rows.map(serialize);
}

export async function getCategoryBySlug(slug) {
  if (!(await ensureBlogReady())) return null;
  const cols = await blogCollections();
  return serialize(await cols.categories.findOne({ slug }));
}

export async function saveCategory(input) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const now = new Date().toISOString();
  const slug = slugify(input.slug || input.name);
  if (!slug) throw new Error("Category slug is required.");
  const doc = {
    name: String(input.name || "").trim(),
    slug,
    description: String(input.description || "").trim(),
    seoTitle: String(input.seoTitle || input.name || "").trim(),
    seoDescription: String(input.seoDescription || input.description || "").trim(),
    image: String(input.image || "").trim(),
    status: input.status === "inactive" ? "inactive" : "active",
    sortOrder: Number(input.sortOrder) || 0,
    updatedAt: now,
  };
  if (!doc.name) throw new Error("Category name is required.");
  if (input.id && oid(input.id)) {
    await cols.categories.updateOne({ _id: oid(input.id) }, { $set: doc });
    return serialize(await cols.categories.findOne({ _id: oid(input.id) }));
  }
  const result = await cols.categories.insertOne({ ...doc, createdAt: now });
  return serialize(await cols.categories.findOne({ _id: result.insertedId }));
}

export async function deleteCategory(id) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const category = await cols.categories.findOne({ _id: oid(id) });
  if (!category) throw new Error("Category not found.");
  const used = await cols.posts.countDocuments({ categorySlug: category.slug, status: { $ne: "archived" } });
  if (used) {
    throw new Error("Move or archive articles in this category before deleting it.");
  }
  await cols.categories.deleteOne({ _id: category._id });
  return { ok: true };
}

export async function listTags() {
  if (!(await ensureBlogReady())) return [];
  const cols = await blogCollections();
  return (await cols.tags.find({}).sort({ name: 1 }).toArray()).map(serialize);
}

export async function getTagBySlug(slug) {
  if (!(await ensureBlogReady())) return null;
  const cols = await blogCollections();
  return serialize(await cols.tags.findOne({ slug }));
}

export async function saveTag(input) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const now = new Date().toISOString();
  const slug = slugify(input.slug || input.name);
  if (!slug || !String(input.name || "").trim()) throw new Error("Tag name is required.");
  const doc = {
    name: String(input.name).trim(),
    slug,
    description: String(input.description || "").trim(),
    updatedAt: now,
  };
  if (input.id && oid(input.id)) {
    await cols.tags.updateOne({ _id: oid(input.id) }, { $set: doc });
    return serialize(await cols.tags.findOne({ _id: oid(input.id) }));
  }
  const result = await cols.tags.insertOne({ ...doc, createdAt: now });
  return serialize(await cols.tags.findOne({ _id: result.insertedId }));
}

export async function deleteTag(id) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const tag = await cols.tags.findOne({ _id: oid(id) });
  if (!tag) return { ok: true };
  await cols.posts.updateMany({ tags: tag.slug }, { $pull: { tags: tag.slug } });
  await cols.tags.deleteOne({ _id: tag._id });
  return { ok: true };
}

export async function ensureTags(names = []) {
  const saved = [];
  for (const name of names) {
    const trimmed = String(name || "").trim();
    if (!trimmed) continue;
    const slug = slugify(trimmed);
    const existing = (await listTags()).find((tag) => tag.slug === slug);
    saved.push(existing || (await saveTag({ name: trimmed, slug })));
  }
  return saved;
}

function publicPostQuery(extra = {}) {
  return { status: "published", ...extra };
}

export async function listAdminPosts(filters = {}) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const query = {};
  if (filters.status) query.status = filters.status;
  if (filters.categorySlug) query.categorySlug = filters.categorySlug;
  if (filters.source) query.source = filters.source;
  if (filters.q) {
    query.$or = [
      { title: { $regex: filters.q, $options: "i" } },
      { slug: { $regex: filters.q, $options: "i" } },
    ];
  }
  if (filters.from || filters.to) {
    query.updatedAt = {};
    if (filters.from) query.updatedAt.$gte = filters.from;
    if (filters.to) query.updatedAt.$lte = filters.to;
  }
  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(50, Math.max(5, Number(filters.limit) || 20));
  const [rows, total] = await Promise.all([
    cols.posts
      .find(query)
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray(),
    cols.posts.countDocuments(query),
  ]);
  return { items: rows.map(serialize), total, page, limit };
}

export async function getPostById(id) {
  await ensureBlogReady();
  const cols = await blogCollections();
  return serialize(await cols.posts.findOne({ _id: oid(id) }));
}

export async function getPostBySlug(slug, { publishedOnly = false } = {}) {
  if (!(await ensureBlogReady())) return null;
  const cols = await blogCollections();
  const query = publishedOnly ? publicPostQuery({ slug }) : { slug };
  return serialize(await cols.posts.findOne(query));
}

export async function slugTaken(slug, ignoreId) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const existing = await cols.posts.findOne({ slug });
  if (!existing) return false;
  return String(existing._id) !== String(ignoreId || "");
}

export async function findSimilarPosts(title, slug) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const rows = await cols.posts.find({}, { projection: { title: 1, slug: 1, status: 1 } }).toArray();
  return rows
    .map(serialize)
    .filter((post) => post.slug === slug || post.title?.toLowerCase() === String(title || "").toLowerCase());
}

export async function savePost(input) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const now = new Date().toISOString();
  const slug = slugify(input.slug || input.title);
  if (!input.title || !slug) throw new Error("Title and slug are required.");
  if (await slugTaken(slug, input.id)) throw new Error("That slug is already used.");

  const doc = {
    title: String(input.title).trim(),
    slug,
    excerpt: String(input.excerpt || "").trim(),
    content: Array.isArray(input.content) ? input.content : [],
    toc: Array.isArray(input.toc) ? input.toc : [],
    featuredImage: input.featuredImage || null,
    inlineImages: Array.isArray(input.inlineImages) ? input.inlineImages : [],
    categorySlug: String(input.categorySlug || "").trim(),
    tags: Array.isArray(input.tags) ? input.tags.map(slugify).filter(Boolean) : [],
    author: String(input.author || "FlexShip IT LLC").trim(),
    seoTitle: String(input.seoTitle || input.title).trim(),
    seoDescription: String(input.seoDescription || input.excerpt || "").trim(),
    keywords: Array.isArray(input.keywords) ? input.keywords : [],
    canonicalUrl: String(input.canonicalUrl || "").trim(),
    status: input.status || "draft",
    source: input.source === "ai" ? "ai" : "manual",
    generation: input.generation || null,
    scheduledAt: input.scheduledAt || null,
    publishedAt: input.publishedAt || null,
    publishDay: input.publishDay || null,
    wordCount: Number(input.wordCount) || 0,
    readingTime: Number(input.readingTime) || 1,
    views: Number(input.views) || 0,
    faqs: Array.isArray(input.faqs) ? input.faqs : [],
    references: Array.isArray(input.references) ? input.references : [],
    relatedSlugs: Array.isArray(input.relatedSlugs) ? input.relatedSlugs : [],
    attentionReason: input.attentionReason || "",
    updatedAt: now,
  };

  if (input.id && oid(input.id)) {
    await cols.posts.updateOne({ _id: oid(input.id) }, { $set: doc });
    return serialize(await cols.posts.findOne({ _id: oid(input.id) }));
  }
  const result = await cols.posts.insertOne({ ...doc, createdAt: now, views: 0 });
  return serialize(await cols.posts.findOne({ _id: result.insertedId }));
}

export async function deletePosts(ids = []) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const objectIds = ids.map(oid).filter(Boolean);
  if (!objectIds.length) return { deleted: 0 };
  const result = await cols.posts.deleteMany({ _id: { $in: objectIds } });
  return { deleted: result.deletedCount };
}

export async function bulkUpdatePosts(ids, patch) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const objectIds = ids.map(oid).filter(Boolean);
  if (!objectIds.length) return { updated: 0 };
  const result = await cols.posts.updateMany(
    { _id: { $in: objectIds } },
    { $set: { ...patch, updatedAt: new Date().toISOString() } },
  );
  return { updated: result.modifiedCount };
}

export async function listAllPublishedSlugs() {
  if (!(await ensureBlogReady())) return [];
  const cols = await blogCollections();
  const rows = await cols.posts.find(publicPostQuery(), { projection: { slug: 1 } }).toArray();
  return rows.map((row) => row.slug).filter(Boolean);
}

export async function listPublishedPosts({ categorySlug, tag, q, page = 1, limit = 9 } = {}) {
  if (!(await ensureBlogReady())) return { items: [], total: 0, page: 1, limit };
  const cols = await blogCollections();
  const query = publicPostQuery();
  if (categorySlug) query.categorySlug = categorySlug;
  if (tag) query.tags = tag;
  if (q) {
    query.$or = [{ title: { $regex: q, $options: "i" } }, { excerpt: { $regex: q, $options: "i" } }];
  }
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(24, Math.max(1, Number(limit) || 9));
  const [rows, total] = await Promise.all([
    cols.posts
      .find(query)
      .sort({ publishedAt: -1 })
      .skip((safePage - 1) * safeLimit)
      .limit(safeLimit)
      .toArray(),
    cols.posts.countDocuments(query),
  ]);
  return { items: rows.map(serialize), total, page: safePage, limit: safeLimit };
}

export async function listPopularPosts(limit = 5) {
  if (!(await ensureBlogReady())) return [];
  const cols = await blogCollections();
  const rows = await cols.posts.find(publicPostQuery()).sort({ views: -1, publishedAt: -1 }).limit(limit).toArray();
  return rows.map(serialize);
}

export async function listRelatedPosts(post, limit = 3) {
  if (!post || !(await ensureBlogReady())) return [];
  const cols = await blogCollections();
  const rows = await cols.posts
    .find(
      publicPostQuery({
        slug: { $ne: post.slug },
        $or: [{ categorySlug: post.categorySlug }, { tags: { $in: post.tags || [] } }],
      }),
    )
    .sort({ publishedAt: -1 })
    .limit(limit)
    .toArray();
  return rows.map(serialize);
}

export async function incrementPostViews(slug) {
  if (!(await ensureBlogReady())) return;
  const cols = await blogCollections();
  await cols.posts.updateOne(publicPostQuery({ slug }), { $inc: { views: 1 } });
}

export async function listScheduledPosts() {
  await ensureBlogReady();
  const cols = await blogCollections();
  return (await cols.posts.find({ status: "scheduled" }).sort({ scheduledAt: 1 }).toArray()).map(serialize);
}

export async function publishDueScheduledPosts() {
  await ensureBlogReady();
  const cols = await blogCollections();
  const now = new Date().toISOString();
  const due = await cols.posts.find({ status: "scheduled", scheduledAt: { $lte: now } }).toArray();
  for (const post of due) {
    await cols.posts.updateOne(
      { _id: post._id },
      { $set: { status: "published", publishedAt: post.publishedAt || now, updatedAt: now } },
    );
  }
  return due.length;
}

export async function countPublishedOnDay(day, source) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const query = { status: "published", publishDay: day };
  if (source) query.source = source;
  return cols.posts.countDocuments(query);
}

export async function blogStats() {
  if (!(await ensureBlogReady())) {
    return {
      total: 0,
      published: 0,
      draft: 0,
      scheduled: 0,
      ai: 0,
      failed: 0,
      publishedThisMonth: 0,
      views: 0,
    };
  }
  const cols = await blogCollections();
  const monthStart = new Date();
  monthStart.setUTCDate(1);
  monthStart.setUTCHours(0, 0, 0, 0);
  const [total, published, draft, scheduled, ai, failed, publishedThisMonth, viewsAgg] = await Promise.all([
    cols.posts.countDocuments({}),
    cols.posts.countDocuments({ status: "published" }),
    cols.posts.countDocuments({ status: "draft" }),
    cols.posts.countDocuments({ status: "scheduled" }),
    cols.posts.countDocuments({ source: "ai" }),
    cols.logs.countDocuments({ status: "failed" }),
    cols.posts.countDocuments({ status: "published", publishedAt: { $gte: monthStart.toISOString() } }),
    cols.posts.aggregate([{ $group: { _id: null, views: { $sum: "$views" } } }]).toArray(),
  ]);
  return {
    total,
    published,
    draft,
    scheduled,
    ai,
    failed,
    publishedThisMonth,
    views: viewsAgg[0]?.views || 0,
  };
}

export async function listTopics(status) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const query = status ? { status } : {};
  return (await cols.topics.find(query).sort({ createdAt: -1 }).limit(200).toArray()).map(serialize);
}

export async function saveTopic(input) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const now = new Date().toISOString();
  const doc = {
    title: String(input.title || "").trim(),
    slug: slugify(input.slug || input.title),
    categorySlug: String(input.categorySlug || "").trim(),
    angle: String(input.angle || "").trim(),
    status: input.status || "suggested",
    notes: String(input.notes || "").trim(),
    updatedAt: now,
  };
  if (!doc.title) throw new Error("Topic title is required.");
  if (input.id && oid(input.id)) {
    await cols.topics.updateOne({ _id: oid(input.id) }, { $set: doc });
    return serialize(await cols.topics.findOne({ _id: oid(input.id) }));
  }
  const result = await cols.topics.insertOne({ ...doc, createdAt: now });
  return serialize(await cols.topics.findOne({ _id: result.insertedId }));
}

export async function getTopicById(id) {
  await ensureBlogReady();
  const cols = await blogCollections();
  return serialize(await cols.topics.findOne({ _id: oid(id) }));
}

export async function nextApprovedTopic(allowedSlugs = []) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const query = { status: "approved" };
  if (allowedSlugs.length) query.categorySlug = { $in: allowedSlugs };
  return serialize(await cols.topics.find(query).sort({ updatedAt: 1 }).limit(1).next());
}

export async function writeGenerationLog(entry) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const doc = {
    topic: entry.topic || "",
    categorySlug: entry.categorySlug || "",
    model: entry.model || "",
    status: entry.status || "started",
    error: entry.error || "",
    tokenUsage: entry.tokenUsage || null,
    durationMs: entry.durationMs || 0,
    imageStatus: entry.imageStatus || "",
    postId: entry.postId || "",
    createdAt: new Date().toISOString(),
  };
  const result = await cols.logs.insertOne(doc);
  return serialize({ _id: result.insertedId, ...doc });
}

export async function listGenerationLogs(limit = 50) {
  await ensureBlogReady();
  const cols = await blogCollections();
  return (await cols.logs.find({}).sort({ createdAt: -1 }).limit(limit).toArray()).map(serialize);
}

export async function countAttemptsOnDay(day) {
  await ensureBlogReady();
  const cols = await blogCollections();
  return cols.logs.countDocuments({ createdAt: { $regex: `^${day}` } });
}

export async function acquireLock(name, ttlMs = 10 * 60 * 1000) {
  await ensureBlogReady();
  const cols = await blogCollections();
  const now = new Date();
  try {
    await cols.locks.insertOne({
      _id: name,
      createdAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + ttlMs),
    });
    return true;
  } catch (error) {
    if (error?.code === 11000) return false;
    throw error;
  }
}

export async function releaseLock(name) {
  if (!(await ensureBlogReady())) return;
  const cols = await blogCollections();
  await cols.locks.deleteOne({ _id: name });
}

export async function getCachedPublishedIndex() {
  "use cache";
  cacheTag("blog");
  cacheLife("minutes");
  return listPublishedPosts({ page: 1, limit: 24 });
}

export async function getFreshAdminBlog() {
  await io();
  await publishDueScheduledPosts();
  return {
    stats: await blogStats(),
    settings: await getAutomationSettings(),
  };
}
