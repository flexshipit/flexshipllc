import "server-only";
import { generateJson, resolveTextModel } from "./gemini";
import { collectArticleImages } from "./images";
import {
  countAttemptsOnDay,
  countPublishedOnDay,
  ensureTags,
  findSimilarPosts,
  getAutomationSettings,
  getCategoryBySlug,
  getPostById,
  getTopicById,
  listCategories,
  nextApprovedTopic,
  saveAutomationSettings,
  savePost,
  saveTopic,
  slugTaken,
  writeGenerationLog,
} from "./store";
import { articleFromGemini, buildToc, sanitizeBlocks, sanitizeImage, validateArticle } from "./validate";
import { dhakaDate, similarTitle, slugify } from "./text";

const ARTICLE_SCHEMA = {
  type: "object",
  properties: {
    seoTitle: { type: "string" },
    headline: { type: "string" },
    slug: { type: "string" },
    excerpt: { type: "string" },
    seoDescription: { type: "string" },
    keywords: { type: "array", items: { type: "string" } },
    tags: { type: "array", items: { type: "string" } },
    imageQueries: { type: "array", items: { type: "string" } },
    content: {
      type: "array",
      items: {
        type: "object",
        properties: {
          type: { type: "string" },
          text: { type: "string" },
          items: { type: "array", items: { type: "string" } },
          headers: { type: "array", items: { type: "string" } },
          rows: { type: "array", items: { type: "array", items: { type: "string" } } },
        },
      },
    },
    faqs: {
      type: "array",
      items: {
        type: "object",
        properties: { q: { type: "string" }, a: { type: "string" } },
      },
    },
    references: {
      type: "array",
      items: {
        type: "object",
        properties: { title: { type: "string" }, url: { type: "string" } },
      },
    },
  },
  required: ["seoTitle", "headline", "slug", "excerpt", "content"],
};

function articlePrompt({ topic, category, audience, length, instructions }) {
  return `You are writing a professional ecommerce article for FlexShip IT LLC, a US dropshipping studio.
Return ONLY JSON that matches the schema.

Topic: ${topic}
Category: ${category.name} — ${category.description}
Audience: ${audience || "operators learning or running an online store"}
Target length: ${length || "2000-3000"} words of useful body copy.
Extra instructions: ${instructions || "None"}

Rules:
- Write original, specific, human-readable guidance. No keyword stuffing.
- Use H2/H3, paragraphs, lists, a comparison table when useful, FAQs, and a conclusion.
- Do not invent marketplace fees, policies, statistics, or supplier claims.
- If a platform rule may have changed, say it is time-sensitive and tell the reader to confirm the official documentation.
- Distinguish official marketplace rules from general business advice.
- Include practical examples, common mistakes, and expert tips.
- content blocks may use type h2, h3, p, ul, ol, table, or quote.
- Provide 3 imageQueries describing photographs, not screenshots or logos.
- Prefer official documentation URLs in references when you mention platform-specific claims.`;
}

async function uniqueSlug(base, ignoreId) {
  let slug = slugify(base) || `article-${Date.now()}`;
  let n = 2;
  while (await slugTaken(slug, ignoreId)) {
    slug = `${slugify(base)}-${n}`;
    n += 1;
  }
  return slug;
}

export async function generateTopics({ categorySlug, count = 8 } = {}) {
  const settings = await getAutomationSettings();
  const model = await resolveTextModel(settings.textModel);
  const categories = await listCategories();
  const category = categories.find((item) => item.slug === categorySlug) || categories[0];
  const { json, usage } = await generateJson({
    model,
    timeoutMs: 60000,
    schema: {
      type: "object",
      properties: {
        topics: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              angle: { type: "string" },
              categorySlug: { type: "string" },
            },
          },
        },
      },
    },
    prompt: `Suggest ${count} original article topics for a dropshipping and ecommerce blog.
Focus category: ${category?.name || "all categories"}.
Allowed categories: ${categories.map((item) => `${item.slug} (${item.name})`).join(", ")}.
Avoid repeating generic titles like "complete guide" unless the angle is specific.
Return JSON { topics: [{ title, angle, categorySlug }] }.`,
  });

  const saved = [];
  for (const topic of json.topics || []) {
    const title = String(topic.title || "").trim();
    if (!title) continue;
    const similar = await findSimilarPosts(title, slugify(title));
    if (similar.length) continue;
    saved.push(
      await saveTopic({
        title,
        slug: slugify(title),
        categorySlug: topic.categorySlug || category?.slug,
        angle: topic.angle || "",
        status: "suggested",
      }),
    );
  }
  await writeGenerationLog({
    topic: "topic-research",
    categorySlug: category?.slug,
    model,
    status: "topics",
    tokenUsage: usage,
  });
  return saved;
}

export async function generateArticleDraft({
  topic,
  categorySlug,
  audience,
  length,
  instructions,
  topicId,
  source = "ai",
} = {}) {
  const started = Date.now();
  const settings = await getAutomationSettings();
  const category = (await getCategoryBySlug(categorySlug)) || (await listCategories())[0];
  if (!category) throw new Error("Create a blog category first.");
  const title = String(topic || "").trim();
  if (!title) throw new Error("Choose a topic.");

  const similar = await findSimilarPosts(title, slugify(title));
  if (similar.some((post) => similarTitle(post.title, title) || post.slug === slugify(title))) {
    throw new Error("A similar article already exists. Edit that article or choose a different topic.");
  }

  const model = await resolveTextModel(settings.textModel);
  let usage = null;
  try {
    const generated = await generateJson({
      model,
      schema: ARTICLE_SCHEMA,
      timeoutMs: 150000,
      prompt: articlePrompt({
        topic: title,
        category,
        audience,
        length: length || `${settings.minWords}-${settings.maxWords}`,
        instructions,
      }),
    });
    usage = generated.usage;
    const draft = articleFromGemini(generated.json, {
      categorySlug: category.slug,
      tags: generated.json.tags || [],
      author: "FlexShip IT LLC",
      status: "generating",
      source,
      generation: { model, topic: title, topicId: topicId || "", audience, instructions },
    });
    draft.slug = await uniqueSlug(draft.slug || title);
    await ensureTags(draft.tags);

    const imageResult = await collectArticleImages({
      title: draft.title,
      categoryName: category.name,
      queries: generated.json.imageQueries || [],
      count: settings.imageCount,
      preferredSource: settings.preferredImageSource,
      imageModel: settings.imageModel,
    });

    const featured = sanitizeImage(imageResult.images[0], "featured");
    const inline = imageResult.images.slice(1).map((image) => sanitizeImage(image, "inline")).filter(Boolean);
    const content = sanitizeBlocks(draft.content);
    for (const image of inline) {
      content.push({
        type: "image",
        url: image.url,
        alt: image.alt,
        caption: image.caption,
        attribution: image.attribution,
      });
    }

    const article = {
      ...draft,
      content,
      toc: buildToc(content),
      featuredImage: featured,
      inlineImages: inline,
      tags: (draft.tags || []).map(slugify),
    };
    const check = validateArticle(
      { ...article, status: "draft" },
      { minWords: Math.min(settings.minWords, 1600), requireImages: false },
    );
    article.wordCount = check.wordCount;
    article.readingTime = check.readingTime;
    if (!imageResult.ok) {
      article.status = "needs_attention";
      article.attentionReason = imageResult.notes[0] || "Could not collect 2–3 relevant images.";
    } else if (check.wordCount < settings.minWords) {
      article.status = "needs_attention";
      article.attentionReason = `Article is ${check.wordCount} words; target is ${settings.minWords}–${settings.maxWords}.`;
    } else {
      article.status = "draft";
      article.attentionReason = "";
    }

    const saved = await savePost(article);
    if (topicId) {
      const existing = await getTopicById(topicId);
      if (existing) await saveTopic({ ...existing, status: "used" });
    }
    await writeGenerationLog({
      topic: title,
      categorySlug: category.slug,
      model,
      status: saved.status === "needs_attention" ? "needs_attention" : "generated",
      tokenUsage: usage,
      durationMs: Date.now() - started,
      imageStatus: imageResult.ok ? "ok" : "failed",
      postId: saved.id,
      error: saved.attentionReason,
    });
    return saved;
  } catch (error) {
    await writeGenerationLog({
      topic: title,
      categorySlug: category.slug,
      model,
      status: "failed",
      error: error.message,
      tokenUsage: usage,
      durationMs: Date.now() - started,
    });
    throw error;
  }
}

export async function regenerateSection(postId, heading) {
  const post = await getPostById(postId);
  if (!post) throw new Error("Article not found.");
  const settings = await getAutomationSettings();
  const model = await resolveTextModel(settings.textModel);
  const { json } = await generateJson({
    model,
    timeoutMs: 90000,
    schema: {
      type: "object",
      properties: {
        blocks: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: { type: "string" },
              text: { type: "string" },
              items: { type: "array", items: { type: "string" } },
            },
          },
        },
      },
    },
    prompt: `Rewrite only the section "${heading}" from the article "${post.title}".
Keep facts cautious. Do not invent fees or policies. Return JSON { blocks: [...] } using h2, h3, p, ul, ol, quote.`,
  });
  const replacement = sanitizeBlocks(json.blocks || []);
  const content = [...(post.content || [])];
  const start = content.findIndex((block) => block.type === "h2" && block.text === heading);
  if (start === -1) throw new Error("That section heading was not found.");
  let end = content.length;
  for (let i = start + 1; i < content.length; i += 1) {
    if (content[i].type === "h2") {
      end = i;
      break;
    }
  }
  content.splice(start, end - start, ...replacement);
  return savePost({ ...post, content, toc: buildToc(content) });
}

export async function publishPost(post, { scheduledAt } = {}) {
  const settings = await getAutomationSettings();
  const check = validateArticle(post, { minWords: post.source === "ai" ? settings.minWords : 200, requireImages: true });
  if (!check.ok) {
    const saved = await savePost({
      ...post,
      status: "needs_attention",
      attentionReason: check.errors.join(" "),
      wordCount: check.wordCount,
      readingTime: check.readingTime,
    });
    throw new Error(saved.attentionReason);
  }
  const now = new Date().toISOString();
  if (scheduledAt) {
    return savePost({
      ...post,
      status: "scheduled",
      scheduledAt,
      wordCount: check.wordCount,
      readingTime: check.readingTime,
    });
  }
  return savePost({
    ...post,
    status: "published",
    publishedAt: post.publishedAt || now,
    publishDay: dhakaDate(),
    scheduledAt: null,
    wordCount: check.wordCount,
    readingTime: check.readingTime,
    attentionReason: "",
  });
}

export async function runDailyAutomation() {
  const settings = await getAutomationSettings();
  const day = dhakaDate();
  if (!settings.enabled) {
    return { skipped: true, reason: "Automation is disabled." };
  }
  const publishedToday = await countPublishedOnDay(day, "ai");
  if (publishedToday >= settings.postsPerDay) {
    return { skipped: true, reason: "Daily publication limit reached." };
  }
  const attempts = await countAttemptsOnDay(day);
  if (attempts >= settings.maxDailyAttempts) {
    return { skipped: true, reason: "Daily generation attempt limit reached." };
  }

  let topic = await nextApprovedTopic(settings.allowedCategorySlugs || []);
  if (!topic) {
    const generated = await generateTopics({
      categorySlug: settings.allowedCategorySlugs?.[0],
      count: 6,
    });
    if (generated[0]) {
      topic = await saveTopic({ ...generated[0], status: "approved" });
    }
  }
  if (!topic) throw new Error("No approved topic is available.");

  const draft = await generateArticleDraft({
    topic: topic.title,
    categorySlug: topic.categorySlug,
    topicId: topic.id,
    instructions: topic.angle,
  });

  if (draft.status === "needs_attention") {
    return { ok: false, post: draft, reason: draft.attentionReason };
  }

  const post = settings.autoPublish ? await publishPost(draft) : draft;
  await saveAutomationSettings({
    ...settings,
    lastSuccessAt: new Date().toISOString(),
  });
  return { ok: true, post };
}
