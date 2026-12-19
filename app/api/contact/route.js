import { createHash } from "crypto";
import { getContentFresh } from "@/lib/content";
import { addContact } from "@/lib/inbox";
import { mailReady, sendMail } from "@/lib/mail";

const lanes = new Set(["dropshipping", "marketing", "web"]);

async function sendPixelLead(connect, email) {
  const pixelId = String(connect?.pixelId || "").trim();
  const token = String(connect?.pixelToken || "").trim();
  if (!pixelId || !token) return;
  try {
    await fetch(`https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: [
          {
            event_name: "Lead",
            event_time: Math.floor(Date.now() / 1000),
            action_source: "website",
            user_data: { em: createHash("sha256").update(email.trim().toLowerCase()).digest("hex") },
          },
        ],
      }),
    });
  } catch {
    // Inbox logging still succeeds if the pixel is unreachable.
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid JSON." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();
  const lane = String(body.lane || "dropshipping");
  const content = await getContentFresh();
  const { site, connect } = content;

  if (name.length < 2) {
    return Response.json({ message: "Please add your name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 8) {
    return Response.json({ message: "Tell us a little more about the product and the US market." }, { status: 400 });
  }
  if (!lanes.has(lane)) {
    return Response.json({ message: "Choose dropshipping, digital marketing, or web solutions." }, { status: 400 });
  }

  await addContact({ name, email, lane, message });
  await sendPixelLead(connect, email);
  if (mailReady(connect)) {
    try {
      await sendMail(connect, {
        subject: `New ${lane} brief from ${name}`,
        text: `${name} <${email}>\n\n${message}`,
        replyTo: email,
      });
    } catch {
      // The brief is already in the inbox.
    }
  }

  return Response.json({
    message: `${site.reply}. We logged your ${lane} brief for ${site.email}.`,
  });
}
