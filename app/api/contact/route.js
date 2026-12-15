import { site } from "@/lib/site";

const lanes = new Set(["llc", "dropshipping", "marketing"]);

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
  const lane = String(body.lane || "marketing");

  if (name.length < 2) {
    return Response.json({ message: "Please add your name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 8) {
    return Response.json({ message: "Tell us a little more about the offer and the market." }, { status: 400 });
  }
  if (!lanes.has(lane)) {
    return Response.json({ message: "Choose LLC, dropshipping, or digital marketing." }, { status: 400 });
  }

  console.info("[contact]", { name, email, lane, message, to: site.email });

  return Response.json({
    message: `${site.reply}. We logged your ${lane} brief for ${site.email}.`,
  });
}
