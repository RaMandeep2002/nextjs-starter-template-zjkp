/* The contact form's server logic, with no Next.js dependency, so it runs in
   two places:
   - src/app/api/contact/route.api.ts, on the Next.js server (the default build)
   - catalyst/functions/contact, a Catalyst function used by the static build
     (npm run build:static), where the site itself runs no server code
   Imports stay relative so the function build can compile this file alone. */
import { createHash } from "node:crypto";
import { z } from "zod";
import { isInternationalPhone, toE164 } from "./phone";
import { verifyCaptcha } from "./turnstile";
import { isWebsite } from "./website";
import { submitLead } from "./zoho-lead";

const tag = z.string().trim().max(300).optional();
const contactSchema = z.object({
  name: z.string().trim().min(2).max(400),
  email: z.string().trim().max(100).email(),
  // Same rule as the form (src/lib/phone.ts), stored as +<digits>
  phone: z.string().trim().refine(isInternationalPhone).transform(toE164),
  website: z.string().trim().min(1).max(200).refine(isWebsite),
  service: z.string().trim().min(1).max(100),
  message: z.string().trim().min(10).max(2000),
  /** The form's required consent box. Without it the enquiry is refused. */
  consent: z.literal(true),
  /* Campaign tags and pages from the visit (src/lib/attribution.ts).
     Optional: a visitor with storage blocked still gets through. */
  attribution: z
    .object({
      utm_source: tag,
      utm_medium: tag,  
      utm_campaign: tag,
      utm_term: tag,
      utm_content: tag,
      landingPage: tag,
      referrer: tag,
      formPage: tag,
    })
    .catch({})
    .default({}),
});
type Enquiry = z.infer<typeof contactSchema>;

/* The same enquiry sent twice (double click, back-and-resend, a retry after a
   slow response) is accepted once. Kept per server instance, which covers the
   common cases; Zoho CRM's own duplicate check covers the rest. */
const DUPLICATE_WINDOW_MS = 10 * 60_000;
const recent = new Map<string, number>();

function fingerprint(e: Enquiry) {
  return createHash("sha256")
    .update([e.email.toLowerCase(), e.service, e.message].join("\n"))
    .digest("hex");
}

function seenRecently(key: string) {
  const now = Date.now();
  for (const [k, at] of recent) if (now - at > DUPLICATE_WINDOW_MS) recent.delete(k);
  return recent.has(key);
}
/** One-time Turnstile token. Cloudflare caps these at 2048 characters. */
const captchaSchema = z.object({
  captchaToken: z.string().min(1).max(2048),
});

export type ContactResult = { status: number; body: Record<string, unknown> };

/**
 * Handles one contact form submission. Checks the captcha once, then emails
 * the enquiry and adds it to Zoho CRM. Both happen behind this one call
 * because a captcha token only works once.
 */
export async function handleContact(
  input: unknown,
  meta: {
    /** The visitor's IP, passed on to Cloudflare's check. */
    remoteIp?: string | null;
    /** Host of the page the form was on; the captcha token must come from it. */
    host?: string | null;
  },
): Promise<ContactResult> {
  const enquiry = contactSchema.safeParse(input);
  if (!enquiry.success)
    return { status: 400, body: { error: "Please check the form fields." } };

  const captcha = captchaSchema.safeParse(input);
  const verdict = captcha.success
    ? await verifyCaptcha(captcha.data.captchaToken, {
        // Must match the action the form's widget renders with
        action: "contact",
        remoteIp: meta.remoteIp,
        host: meta.host,
      })
    : "rejected";
  if (verdict === "rejected")
    return {
      status: 403,
      body: { error: "Please complete the security check.", code: "captcha" },
    };
  if (verdict === "unavailable")
    return { status: 503, body: { error: "Unable to run the security check." } };

  // Already handled: answer as before so the visitor sees success, but don't
  // create a second lead.
  const key = fingerprint(enquiry.data);
  if (seenRecently(key)) return { status: 200, body: { ok: true, duplicate: true } };
  recent.set(key, Date.now());

  // Enquiries go to the Zoho CRM webtolead function only. (Email sending was removed: SMTP could
  // not connect from the Catalyst function.)
  try {
    await submitLead(enquiry.data);
  } catch (error) {
    logFailure("zoho-crm", error);
    // Nothing was delivered, so let a retry through.
    recent.delete(key);
    return { status: 502, body: { error: "Unable to send your enquiry." } };
  }
  return { status: 200, body: { ok: true } };
}

function logFailure(scope: string, reason: unknown) {
  // Log only a code or our own message, never the visitor's details.
  const code = (reason as { code?: unknown } | null)?.code;
  console.error(
    `[${scope}]`,
    typeof code === "string"
      ? code
      : reason instanceof Error
        ? reason.message
        : "Unknown error",
  );
}
