import { authorizeCron } from "@/lib/blog/cron";
import { runDailyAutomation } from "@/lib/blog/pipeline";
import { acquireLock, publishDueScheduledPosts, releaseLock } from "@/lib/blog/store";

export const maxDuration = 300;

export async function POST(request) {
  if (!authorizeCron(request)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  await publishDueScheduledPosts();
  const locked = await acquireLock("daily-generation", 12 * 60 * 1000);
  if (!locked) {
    return Response.json({ skipped: true, reason: "Generation already running." });
  }
  try {
    const result = await runDailyAutomation();
    return Response.json(result);
  } catch (error) {
    return Response.json({ error: error.message || "Automation failed." }, { status: 500 });
  } finally {
    await releaseLock("daily-generation");
  }
}
