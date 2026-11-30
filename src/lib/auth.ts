import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = process.env.NODE_ENV === "production" ? "__Host-sb_admin" : "sb_admin";
const SESSION_TTL_SEC = 8 * 60 * 60; // 8 hours

function secret(): Buffer {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET missing or too short (min 32 chars)");
  return Buffer.from(s);
}

function storedHash(): string {
  const stored = process.env.ADMIN_PASSWORD_HASH;
  if (!stored) throw new Error("ADMIN_PASSWORD_HASH missing");
  return stored;
}

/**
 * Fingerprint of the current password hash. It is embedded in every session token,
 * so changing ADMIN_PASSWORD_HASH immediately signs out every existing session.
 */
function passwordVersion(): string {
  return crypto.createHash("sha256").update(storedHash()).digest("base64url").slice(0, 16);
}

/** Verify the admin password against the scrypt hash stored in ADMIN_PASSWORD_HASH. */
export function verifyPassword(password: string): boolean {
  const [alg, N, r, p, saltB64, hashB64, ...rest] = storedHash().split(".");
  const n = Number(N), rr = Number(r), pp = Number(p);
  if (alg !== "scrypt" || !saltB64 || !hashB64 || rest.length) throw new Error("ADMIN_PASSWORD_HASH is malformed");
  // Bounds keep a bad env value from turning login into a CPU/memory DoS.
  if (!Number.isInteger(n) || n < 16384 || n > 1048576 || (n & (n - 1)) !== 0 || !(rr >= 1 && rr <= 16) || !(pp >= 1 && pp <= 4))
    throw new Error("ADMIN_PASSWORD_HASH has unsupported scrypt parameters");
  const expected = Buffer.from(hashB64, "base64url");
  if (expected.length < 32) throw new Error("ADMIN_PASSWORD_HASH is malformed");
  const actual = crypto.scryptSync(password.normalize("NFKC"), Buffer.from(saltB64, "base64url"), expected.length, {
    N: n,
    r: rr,
    p: pp,
    maxmem: 256 * 1024 * 1024,
  });
  return crypto.timingSafeEqual(actual, expected);
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: "admin",
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SEC,
      pv: passwordVersion(),
      jti: crypto.randomUUID(),
    }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token || token.length > 1024) return false;
  const [payload, sig, ...rest] = token.split(".");
  if (!payload || !sig || rest.length) return false;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return (
      data.sub === "admin" &&
      typeof data.exp === "number" &&
      data.exp > Date.now() / 1000 &&
      data.pv === passwordVersion()
    );
  } catch {
    return false;
  }
}

export async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  return verifySessionToken(jar.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: SESSION_TTL_SEC,
};
