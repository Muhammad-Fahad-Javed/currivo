import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import type { AdminRole } from "@/lib/cms/types";

export const SESSION_COOKIE_NAME = "currivo_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export interface AdminSession {
  email: string;
  name: string;
  role: AdminRole;
  exp: number;
}

/** Sliding-window per-IP rate limiter for admin login attempts. */
const loginAttempts = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const recent = (loginAttempts.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  loginAttempts.set(ip, recent);
  if (recent.length >= MAX_ATTEMPTS) {
    const oldest = recent[0];
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000)),
    };
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const recent = (loginAttempts.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  recent.push(now);
  loginAttempts.set(ip, recent);
}

export function clearLoginRateLimit(ip: string): void {
  loginAttempts.delete(ip);
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 8);
}

function getSigningSecret(): string | null {
  const secret = process.env.AUTH_SECRET || process.env.ADMIN_PASSWORD;
  if (!secret || secret.length < 8) return null;
  return secret;
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(email: string, password: string): AdminSession | null {
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedPassword || expectedPassword.length < 8) return null;

  const expectedEmail = (process.env.ADMIN_EMAIL || "admin@currivo.local").trim().toLowerCase();
  const editorEmail = (process.env.EDITOR_EMAIL || "").trim().toLowerCase();
  const editorPassword = process.env.EDITOR_PASSWORD || "";

  const normalizedEmail = email.trim().toLowerCase();

  if (
    timingSafeEqualStr(normalizedEmail, expectedEmail) &&
    timingSafeEqualStr(password, expectedPassword)
  ) {
    return {
      email: expectedEmail,
      name: "Administrator",
      role: "admin",
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    };
  }

  if (
    editorEmail &&
    editorPassword.length >= 8 &&
    timingSafeEqualStr(normalizedEmail, editorEmail) &&
    timingSafeEqualStr(password, editorPassword)
  ) {
    return {
      email: editorEmail,
      name: "Editor",
      role: "editor",
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    };
  }

  return null;
}

export function signSessionToken(session: AdminSession): string | null {
  const secret = getSigningSecret();
  if (!secret) return null;
  const payload = Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const secret = getSigningSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;

  const expectedSig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  if (!timingSafeEqualStr(sig, expectedSig)) return null;

  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AdminSession;
    if (!decoded.email || !decoded.role || !decoded.exp) return null;
    if (decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

/**
 * Verifies same-origin for mutating requests to protect against CSRF.
 */
export function verifySameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin) return true; // Same-origin non-fetch or server calls without Origin header
  if (!host) return false;
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "127.0.0.1";
}
