import "server-only";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Client IP for rate limiting.
 * - On Vercel, `x-vercel-forwarded-for` is set by the edge and cannot be spoofed by the client.
 * - Elsewhere, forwarding headers are only trusted when TRUST_PROXY=1 (i.e. you run behind your
 *   own reverse proxy that overwrites them); otherwise a client could rotate fake IPs to bypass limits.
 */
export function clientIp(req: NextRequest): string {
  if (process.env.VERCEL) {
    const ip = req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim();
    if (ip) return ip;
  }
  if (process.env.TRUST_PROXY === "1") {
    const ip = req.headers.get("x-real-ip")?.trim() || req.headers.get("x-forwarded-for")?.split(",")[0].trim();
    if (ip) return ip;
  }
  return "direct";
}

/** CSRF defence: state-changing requests must come from our own origin. */
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = (process.env.VERCEL && req.headers.get("x-forwarded-host")) || req.headers.get("host");
    return !!host && new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

/** Read a JSON body with a hard size cap (in bytes). */
export async function readJson(req: NextRequest, maxBytes = 16_384): Promise<unknown> {
  const ct = req.headers.get("content-type") ?? "";
  if (!ct.toLowerCase().startsWith("application/json")) throw new Error("bad content-type");
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) throw new Error("body too large");
  const text = await req.text();
  if (Buffer.byteLength(text, "utf8") > maxBytes) throw new Error("body too large");
  return JSON.parse(text);
}

/** Wrap a route handler so unexpected errors (e.g. database outage) return a JSON 500, not a bare error page. */
export function safe<A extends unknown[]>(handler: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await handler(...args);
    } catch (e) {
      console.error("route error:", e instanceof Error ? e.message : e);
      return json({ error: "Something went wrong. Please try again or call us." }, 500);
    }
  };
}
