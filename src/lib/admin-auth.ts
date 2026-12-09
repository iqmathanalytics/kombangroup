import { createHmac, timingSafeEqual } from "crypto";

export const ADMIN_SESSION_COOKIE = "komban_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const SESSION_PAYLOAD = "admin";

function getPassword() {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET?.trim() ?? "";
}

export function isAdminConfigured() {
  return Boolean(getPassword() && getSessionSecret());
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) {
    timingSafeEqual(left, left);
    return false;
  }
  return timingSafeEqual(left, right);
}

export function verifyAdminPassword(password: string) {
  const expected = getPassword();
  if (!expected) return false;
  return safeEqual(password, expected);
}

function sign(value: string) {
  const secret = getSessionSecret();
  if (!secret) return "";
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function createAdminSessionToken(now = Date.now()) {
  const expiresAt = now + SESSION_TTL_MS;
  const payload = `${SESSION_PAYLOAD}.${expiresAt}`;
  const signature = sign(payload);
  if (!signature) return null;
  return `${payload}.${signature}`;
}

export function verifyAdminSessionToken(token: string | undefined | null) {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expiresRaw, signature] = parts;
  if (role !== SESSION_PAYLOAD) return false;
  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;
  const expected = sign(`${role}.${expiresRaw}`);
  if (!expected) return false;
  return safeEqual(signature, expected);
}

export function readAdminSessionCookie(request: Request) {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${ADMIN_SESSION_COOKIE}=`));
  if (!match) return null;
  return decodeURIComponent(match.slice(ADMIN_SESSION_COOKIE.length + 1));
}

export function isAdminRequest(request: Request) {
  return verifyAdminSessionToken(readAdminSessionCookie(request));
}

export function requireAdmin(request: Request) {
  if (!isAdminConfigured()) {
    return {
      ok: false as const,
      response: Response.json(
        { ok: false, error: "Admin is not configured." },
        { status: 503 },
      ),
    };
  }
  if (!isAdminRequest(request)) {
    return {
      ok: false as const,
      response: Response.json({ ok: false, error: "Unauthorized." }, { status: 401 }),
    };
  }
  return { ok: true as const };
}

export function adminSessionCookieHeader(token: string) {
  const maxAge = Math.floor(SESSION_TTL_MS / 1000);
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${ADMIN_SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

export function clearAdminSessionCookieHeader() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${ADMIN_SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}
