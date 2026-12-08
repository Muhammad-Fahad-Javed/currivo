import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  checkLoginRateLimit,
  clearLoginRateLimit,
  getAdminSession,
  getClientIp,
  isAdminConfigured,
  recordFailedLogin,
  signSessionToken,
  verifyAdminCredentials,
  verifySameOrigin,
} from "@/lib/auth/session";
import { mutateCmsStore } from "@/lib/cms/store";

export const runtime = "nodejs";

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({
    ok: true,
    configured: isAdminConfigured(),
    authenticated: Boolean(session),
    session,
  });
}

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Admin authentication is not configured. Set ADMIN_PASSWORD (min 8 chars) in .env.local or your deployment environment.",
      },
      { status: 503 }
    );
  }

  const ip = getClientIp(req);
  const limit = checkLoginRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: `Too many login attempts. Try again in ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email : "";
  const password = typeof body.password === "string" ? body.password : "";

  const session = verifyAdminCredentials(email, password);
  if (!session) {
    recordFailedLogin(ip);
    return NextResponse.json({ ok: false, error: "Invalid email or password." }, { status: 401 });
  }

  clearLoginRateLimit(ip);
  const token = signSessionToken(session);
  if (!token) {
    return NextResponse.json({ ok: false, error: "Signing secret unavailable." }, { status: 500 });
  }

  try {
    mutateCmsStore(() => {}, {
      actorEmail: session.email,
      actorRole: session.role,
      action: "auth.login",
      target: "admin",
      detail: `Signed in as ${session.role}.`,
    });
  } catch {
    // Allow login even if audit file path is read-only
  }

  const isHttps =
    req.headers.get("x-forwarded-proto") === "https" || req.nextUrl.protocol === "https:";

  const res = NextResponse.json({ ok: true, session });
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}

export async function DELETE(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  const session = await getAdminSession();
  if (session) {
    try {
      mutateCmsStore(() => {}, {
        actorEmail: session.email,
        actorRole: session.role,
        action: "auth.logout",
        target: "admin",
        detail: "Signed out.",
      });
    } catch {
      // ignore
    }
  }

  const isHttps =
    req.headers.get("x-forwarded-proto") === "https" || req.nextUrl.protocol === "https:";

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 0,
  });
  return res;
}
