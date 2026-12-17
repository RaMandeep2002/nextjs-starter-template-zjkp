import { z } from "zod";
import { websiteUrl } from "./website";

/**
 * Sends a contact form enquiry to the "webtolead" function in Zoho CRM, which
 * creates the lead. Only call this after the captcha check: see /api/contact.
 *
 * ZOHO_CRM_WEBTOLEAD_URL is the function's full REST API URL, API key
 * included. That key lets anyone run the function, so it stays on the
 * server: set it in .env.local and in the Catalyst function's environment,
 * never in code or a NEXT_PUBLIC_ variable.
 */

const TIMEOUT_MS = 10_000;

const tag = z.string().max(300).optional();
const leadSchema = z.object({
  name: z.string().trim().min(2).max(400),
  email: z.string().trim().max(100).pipe(z.email()),
  /** Already checked and normalised to +<digits> by /api/contact. */
  phone: z.string().trim().min(7).max(100),
  /** The visitor's website, already checked by /api/contact. */
  website: z.string().trim().min(1).max(200),
  service: z.string().trim().min(1).max(100),
  message: z.string().trim().min(10).max(2000),
  /** Checked by /api/contact: the visitor ticked the consent box. */
  consent: z.literal(true),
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
    .default({}),
});
type Lead = z.infer<typeof leadSchema>;

/** The JSON body the function reads with crmAPIRequest.get("body").
    (Form fields would land in crmAPIRequest's "params" instead.) */
function toBody(lead: Lead) {
  return JSON.stringify({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    website: websiteUrl(lead.website),
    service: lead.service,
    // A record of consent, kept with the enquiry text
    message: `${lead.message}\n\nConsent: agreed to be contacted about this enquiry (${new Date().toISOString()})`,
  });
}

/** Validates an enquiry and sends it to the webtolead function. Throws if it can't. */
export async function submitLead(enquiry: unknown) {
  const parsed = leadSchema.safeParse(enquiry);
  if (!parsed.success) throw new Error("Enquiry doesn't fit the lead format.");

  const url = process.env.ZOHO_CRM_WEBTOLEAD_URL;
  if (!url) throw new Error("Not configured: set ZOHO_CRM_WEBTOLEAD_URL.");

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: toBody(parsed.data),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  // Zoho answers {"code":"success", ...} once the function has run.
  const body = await response.json().catch(() => null);
  if (!response.ok || body?.code !== "success")
    // Codes only: never log the visitor's details or the URL (it holds the key).
    throw new Error(
      `webtolead function failed (${response.status}): ${body?.code ?? "unknown"}`,
    );
}
