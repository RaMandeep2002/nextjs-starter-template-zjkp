"use strict";

/* Catalyst Advanced I/O function: the contact form endpoint for the static
   build of the site (npm run build:static), which has no server of its own.

   The logic is src/lib/contact.ts, the same code the normal build's
   /api/contact route runs, compiled into ./dist by `npm run build:contact-function`
   (run from the project root). Enquiries go to the Zoho CRM "webtolead"
   function only. Secrets (ZOHO_CRM_WEBTOLEAD_URL, TURNSTILE_*) are this function's environment variables,
   never committed in this folder.

   CORS: this function answers the browser's CORS checks itself, for the
   addresses listed in CORS_ORIGINS (catalyst-config.json). Do NOT also add
   those addresses under Authorized Domains with CORS on in the console:
   both together send the header twice, and browsers reject that. */
// Catalyst runs plain Node.js (CommonJS), so this file uses require.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { handleContact } = require("./dist/lib/contact.js");

const MAX_BODY = 64 * 1024;
/* readJson's answer for a body over MAX_BODY: answered with 413. */
const TOO_LARGE = Symbol("too-large");

/* Sites allowed to post the form, e.g.
   "https://srgdigiworld.com,https://www.srgdigiworld.com". */
const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((o) => o.trim().replace(/\/+$/, ""))
  .filter(Boolean);

/* CORS headers for an allowed site; none for any other origin, so the
   browser blocks the call there. */
function corsHeaders(req) {
  const origin = req.headers.origin;
  if (!origin || !ALLOWED_ORIGINS.includes(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function send(req, res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json", ...corsHeaders(req) });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  // The form posts JSON as text/plain (see ContactForm.tsx); Catalyst may
  // hand over the body already read, as an object or a string.
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body))
    return Promise.resolve(req.body);
  if (typeof req.body === "string" || Buffer.isBuffer(req.body)) {
    if (Buffer.byteLength(req.body) > MAX_BODY) return Promise.resolve(TOO_LARGE);
    try {
      return Promise.resolve(JSON.parse(req.body.toString()));
    } catch {
      return Promise.resolve(null);
    }
  }
  return new Promise((resolve) => {
    // Settles once: whichever of the events below comes first.
    let settled = false;
    const done = (value) => {
      if (settled) return;
      settled = true;
      resolve(value);
    };
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length; // bytes, not characters
      if (size > MAX_BODY) {
        // Stop collecting and drain the rest, keeping the connection open
        // so the 413 can still be sent.
        req.removeAllListeners("data");
        req.resume();
        done(TOO_LARGE);
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        done(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        done(null);
      }
    });
    req.on("error", () => done(null));
    // The visitor went away mid-upload: stop waiting.
    req.on("close", () => done(null));
  });
}

/* The page the form was on. The captcha token is issued for that page's
   hostname, so it is checked against it (unless TURNSTILE_HOSTNAMES is set). */
function pageHost(req) {
  const from = req.headers.origin || req.headers.referer;
  try {
    return from ? new URL(from).host : null;
  } catch {
    return null;
  }
}

module.exports = async (req, res) => {
  try {
    // The browser's preflight check before the JSON POST
    if (req.method === "OPTIONS") {
      res.writeHead(204, corsHeaders(req));
      return res.end();
    }
    if (req.method !== "POST") return send(req, res, 405, { error: "Method not allowed" });
    // Refuse early when the declared size is already over the limit.
    if (Number(req.headers["content-length"]) > MAX_BODY)
      return send(req, res, 413, { error: "Request too large." });
    const input = await readJson(req);
    if (input === TOO_LARGE) return send(req, res, 413, { error: "Request too large." });
    const forwarded = req.headers["x-forwarded-for"];
    const { status, body } = await handleContact(input, {
      remoteIp: (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim(),
      host: pageHost(req),
    });
    send(req, res, status, body);
  } catch (error) {
    console.error("[contact-function]", error instanceof Error ? error.message : "Unknown error");
    send(req, res, 500, { error: "Unable to send your enquiry." });
  }
};
