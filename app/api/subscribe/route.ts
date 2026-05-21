import { promises as fs } from "node:fs";
import path from "node:path";

type Subscribe = { email?: string; name?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && EMAIL_RE.test(value) && value.length < 320;
}

export async function POST(request: Request) {
  let body: Subscribe;
  try {
    body = (await request.json()) as Subscribe;
  } catch {
    return Response.json({ error: "Send JSON, please." }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();
  const name = body.name?.trim().slice(0, 120) ?? "";

  if (!isValidEmail(email)) {
    return Response.json(
      { error: "That email doesn't look like an email." },
      { status: 400 }
    );
  }

  // If a forwarding webhook is configured (Buttondown, ConvertKit, Loops, etc),
  // forward to it. Otherwise log locally and pretend the world is fine.
  const webhook = process.env.SUBSCRIBE_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, source: "make-linkedin-weird" }),
      });
      if (!res.ok) {
        return Response.json(
          { error: "Our list software hiccuped. Try again in a minute?" },
          { status: 502 }
        );
      }
    } catch {
      return Response.json(
        { error: "Couldn't reach our list software. Try again in a minute?" },
        { status: 502 }
      );
    }
  } else if (process.env.NODE_ENV !== "production") {
    // dev mode — append to a local file so the form is actually testable
    try {
      const file = path.join(process.cwd(), ".subscribers.local.jsonl");
      await fs.appendFile(
        file,
        JSON.stringify({ email, name, ts: new Date().toISOString() }) + "\n",
        "utf8"
      );
    } catch {
      // non-fatal in dev
    }
  }

  return Response.json({
    ok: true,
    message:
      "You're on the list. We'll email you exactly once when the next cohort opens, and zero times otherwise.",
  });
}
