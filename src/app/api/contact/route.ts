import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};
  if (!name || name.length < 2) errors.name = "Enter your name.";
  if (!email || !EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (!message || message.length < 10) errors.message = "Message should be at least 10 characters.";
  if (name.length > 200 || email.length > 320 || message.length > 5000) {
    errors.general = "One of the fields is too long.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // No email or database provider is configured in this open-source build,
  // so messages are not persisted anywhere. To wire this up in production,
  // send `{ name, email, message }` to your email provider (e.g. Resend,
  // Postmark) or database from here, using server-only environment
  // variables — never expose that provider's API key to the client.
  const hasEmailProvider = Boolean(process.env.CONTACT_EMAIL_WEBHOOK_URL);

  if (hasEmailProvider) {
    try {
      await fetch(process.env.CONTACT_EMAIL_WEBHOOK_URL as string, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
    } catch {
      return NextResponse.json(
        { ok: false, error: "We couldn't deliver your message right now. Please try again shortly." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    delivered: hasEmailProvider,
    message: hasEmailProvider
      ? "Thanks — your message has been sent."
      : "Thanks for the message. (This deployment doesn't have an email provider configured yet, so nothing was sent — see CONTACT_EMAIL_WEBHOOK_URL in the README.)",
  });
}
