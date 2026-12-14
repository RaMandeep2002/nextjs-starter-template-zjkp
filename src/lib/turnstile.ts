import { siteConfig } from "@/data/site-config";

/**
 * Server-side check of a Cloudflare Turnstile token.
 * Tokens work once and expire after five minutes.
 */
const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TIMEOUT_MS = 10_000;
const MAX_TOKEN = 2048;

/** Cloudflare's public "always passes" key. Development only. */
const TEST_SECRET = "1x0000000000000000000000000000000AA";

export type CaptchaResult = "ok" | "rejected" | "unavailable";

/**
 * Hostnames a token may be issued on. TURNSTILE_HOSTNAMES (comma-separated)
 * wins. Without it: the site's own domain (with and without www) plus the
 * host the request arrived on, so a deploy on a platform domain (Slate,
 * previews) works without extra config. Cloudflare's domain list on the
 * widget is still the gate for where tokens can be issued at all.
 */
/* `next dev` runs on localhost, which TURNSTILE_HOSTNAMES (the live domains)
   doesn't list. Without these, every local test of the form is rejected at
   the captcha. Never added in production. */
const DEV_HOSTNAMES =
  process.env.NODE_ENV === "development" ? ["localhost", "127.0.0.1"] : [];

function allowedHostnames(requestHost?: string | null): string[] {
  const fromEnv = (process.env.TURNSTILE_HOSTNAMES ?? "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  if (fromEnv.length) return [...fromEnv, ...DEV_HOSTNAMES];
  const site = new URL(siteConfig.url).hostname.replace(/^www\./, "");
  const own = requestHost?.split(":")[0].trim().toLowerCase();
  return [site, `www.${site}`, ...(own ? [own] : [])];
}

export async function verifyCaptcha(
  token: string,
  {
    action,
    remoteIp,
    host,
  }: {
    /** The `action` the widget was rendered with; the token must match it. */
    action: string;
    remoteIp?: string | null;
    /** Host the request arrived on (used when TURNSTILE_HOSTNAMES is unset). */
    host?: string | null;
  },
): Promise<CaptchaResult> {
  if (typeof token !== "string" || !token || token.length > MAX_TOKEN)
    return "rejected";

  // In development, pair with the test site key when no real site key is set.
  const usingTestKey =
    !process.env.TURNSTILE_SECRET_KEY && process.env.NODE_ENV === "development";
  const secret = process.env.TURNSTILE_SECRET_KEY || (usingTestKey ? TEST_SECRET : "");
  if (!secret) {
    console.error("[turnstile] Not configured: set TURNSTILE_SECRET_KEY.");
    return "unavailable";
  }

  const hostnames = allowedHostnames(host);
  if (!hostnames.length) {
    console.error("[turnstile] No allowed hostnames: set TURNSTILE_HOSTNAMES.");
    return "unavailable";
  }

  try {
    const params = new URLSearchParams({ secret, response: token });
    if (remoteIp) params.set("remoteip", remoteIp);

    const response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error("[turnstile] siteverify HTTP", response.status);
      return "unavailable";
    }
    const body = await response.json();

    if (body?.success !== true) {
      const codes: string[] = body?.["error-codes"] ?? [];
      const visitorError = codes.some(
        (c) =>
          c === "invalid-input-response" ||
          c === "timeout-or-duplicate" ||
          c === "missing-input-response",
      );
      if (visitorError) return "rejected";
      console.error("[turnstile] Verification failed:", codes.join(", "));
      return "unavailable";
    }

    // A valid token from another form or another site is still a rejection.
    // Cloudflare's test keys answer with placeholder values, so these two
    // checks only apply to real keys.
    if (!usingTestKey) {
      if (body.action !== action) {
        console.error("[turnstile] Action mismatch:", body.action);
        return "rejected";
      }
      const host = String(body.hostname ?? "").toLowerCase();
      if (!hostnames.includes(host)) {
        console.error("[turnstile] Hostname not allowed:", host);
        return "rejected";
      }
    }
    return "ok";
  } catch (error) {
    console.error("[turnstile]", error instanceof Error ? error.message : error);
    return "unavailable";
  }
}
