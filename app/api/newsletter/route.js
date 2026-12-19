import { addSubscriber } from "@/lib/inbox";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid JSON." }, { status: 400 });
  }

  const email = String(body.email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  await addSubscriber(email);
  return Response.json({ message: "Thanks! You're on the list." });
}
