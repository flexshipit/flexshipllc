"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { generateArticleDraft, generateTopics, publishPost, regenerateSection, runDailyAutomation } from "@/lib/blog/pipeline";
import {
  acquireLock,
  bulkUpdatePosts,
  deleteCategory,
  deletePosts,
  deleteTag,
  getPostById,
  listAdminPosts,
  releaseLock,
  saveAutomationSettings,
  saveCategory,
  savePost,
  saveTag,
  saveTopic,
} from "@/lib/blog/store";
import { sanitizeBlocks, sanitizeImage, validateArticle } from "@/lib/blog/validate";
import { readingTimeMinutes, slugify, wordCountFromBlocks } from "@/lib/blog/text";

function refreshBlog() {
  updateTag("blog");
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}

export async function saveBlogCategoryAction(input) {
  await requireAdmin();
  const saved = await saveCategory(input);
  refreshBlog();
  return saved;
}

export async function deleteBlogCategoryAction(id) {
  await requireAdmin();
  await deleteCategory(id);
  refreshBlog();
  return { ok: true };
}

export async function saveBlogTagAction(input) {
  await requireAdmin();
  const saved = await saveTag(input);
  refreshBlog();
  return saved;
}

export async function deleteBlogTagAction(id) {
  await requireAdmin();
  await deleteTag(id);
  refreshBlog();
  return { ok: true };
}

export async function saveBlogTopicAction(input) {
  await requireAdmin();
  const saved = await saveTopic(input);
  revalidatePath("/admin/blog/topics");
  return saved;
}

export async function generateBlogTopicsAction(input) {
  await requireAdmin();
  const topics = await generateTopics(input || {});
  revalidatePath("/admin/blog/topics");
  return topics;
}

export async function generateBlogArticleAction(input) {
  await requireAdmin();
  const locked = await acquireLock("manual-generation", 8 * 60 * 1000);
  if (!locked) return { error: "Another generation is already running." };
  try {
    const post = await generateArticleDraft(input || {});
    refreshBlog();
    return { post };
  } catch (error) {
    return { error: error.message || "Generation failed." };
  } finally {
    await releaseLock("manual-generation");
  }
}

export async function regenerateBlogSectionAction(postId, heading) {
  await requireAdmin();
  try {
    const post = await regenerateSection(postId, heading);
    refreshBlog();
    return { post };
  } catch (error) {
    return { error: error.message || "Could not regenerate that section." };
  }
}

export async function saveBlogPostAction(input) {
  await requireAdmin();
  const content = sanitizeBlocks(input.content);
  const featuredImage = sanitizeImage(input.featuredImage, "featured");
  const inlineImages = (input.inlineImages || []).map((image) => sanitizeImage(image, "inline")).filter(Boolean);
  const words = wordCountFromBlocks(content);
  const saved = await savePost({
    ...input,
    slug: slugify(input.slug || input.title),
    content,
    featuredImage,
    inlineImages,
    wordCount: words,
    readingTime: readingTimeMinutes(words),
  });
  refreshBlog();
  return saved;
}

export async function publishBlogPostAction(id, scheduledAt) {
  await requireAdmin();
  const post = await getPostById(id);
  if (!post) return { error: "Article not found." };
  try {
    const saved = await publishPost(post, { scheduledAt });
    refreshBlog();
    return { post: saved };
  } catch (error) {
    return { error: error.message };
  }
}

export async function bulkBlogPostsAction(ids, action) {
  await requireAdmin();
  if (action === "delete") {
    const result = await deletePosts(ids);
    refreshBlog();
    return result;
  }
  if (action === "publish") {
    const listed = await listAdminPosts({ limit: 50 });
    const selected = listed.items.filter((item) => ids.includes(item.id));
    for (const post of selected) {
      const check = validateArticle(post, { minWords: post.source === "ai" ? 2000 : 200, requireImages: true });
      if (!check.ok) {
        return { error: `${post.title}: ${check.errors.join(" ")}` };
      }
      await publishPost(post);
    }
    refreshBlog();
    return { ok: true };
  }
  if (action === "draft") {
    const result = await bulkUpdatePosts(ids, { status: "draft" });
    refreshBlog();
    return result;
  }
  return { error: "Unknown bulk action." };
}

export async function saveBlogAutomationAction(input) {
  await requireAdmin();
  const saved = await saveAutomationSettings(input);
  revalidatePath("/admin/blog/automation");
  return saved;
}

export async function runBlogAutomationNowAction() {
  await requireAdmin();
  const locked = await acquireLock("daily-generation", 12 * 60 * 1000);
  if (!locked) return { error: "Automation is already running." };
  try {
    const result = await runDailyAutomation();
    refreshBlog();
    return result;
  } catch (error) {
    return { error: error.message || "Automation failed." };
  } finally {
    await releaseLock("daily-generation");
  }
}
