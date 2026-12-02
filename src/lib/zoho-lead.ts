import { z } from "zod";

/**
 * Creates a Lead in Zoho CRM from a contact form enquiry.
 * Only call this after the captcha check: see /api/contact.
 *
 * Setup is described in .env.example. The refresh token only needs the
 * ZohoCRM.modules.leads.CREATE scope.
 */

const TIMEOUT_MS = 10_000;
/** Renew the token a little before Zoho expires it. */
const TOKEN_MARGIN_MS = 60_000;

const leadSchema = z.object({
  name: z.string().trim().min(2).max(400),
  email: z.string().trim().max(100).pipe(z.email()),
  phone: z.string().trim().min(7).max(100),
  website: z
    .string()
    .trim()
    .max(400)
    .regex(/^$|^\S+\.\S{2,}$/)
    .default(""),
  service: z.string().trim().min(1).max(100),
  message: z.string().trim().min(10).max(2000),
});
type Lead = z.infer<typeof leadSchema>;

type Config = {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  accountsUrl: string;
  apiUrl: string;
  leadSource: string;
};

function getConfig(): Config | null {
  const {
    ZOHO_CRM_CLIENT_ID: clientId,
    ZOHO_CRM_CLIENT_SECRET: clientSecret,
    ZOHO_CRM_REFRESH_TOKEN: refreshToken,
    ZOHO_CRM_ACCOUNTS_URL: accountsUrl,
    ZOHO_CRM_API_URL: apiUrl,
    ZOHO_CRM_LEAD_SOURCE: leadSource,
  } = process.env;
  if (!clientId || !clientSecret || !refreshToken) return null;
  return {
    clientId,
    clientSecret,
    refreshToken,
    accountsUrl: accountsUrl || "https://accounts.zoho.com",
    apiUrl: apiUrl || "https://www.zohoapis.com",
    leadSource: leadSource || "Website",
  };
}

/* Tokens last an hour and Zoho limits how often they can be created, so one is
   kept per server instance. Holding the promise lets simultaneous requests
   share a single refresh. */
let cached: Promise<{ token: string; expiresAt: number }> | null = null;

async function requestToken(config: Config) {
  const response = await fetch(`${config.accountsUrl}/oauth/v2/token`, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: config.clientId,
      client_secret: config.clientSecret,
      refresh_token: config.refreshToken,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  // Zoho can answer 200 with an `error` field, so check the body, not the status.
  const body = await response.json().catch(() => null);
  if (typeof body?.access_token !== "string")
    throw new Error(
      `Zoho token refresh failed (${response.status}): ${body?.error ?? "no access token"}`,
    );
  return {
    token: body.access_token as string,
    expiresAt: Date.now() + (Number(body.expires_in) || 3600) * 1000,
  };
}

async function getToken(config: Config): Promise<string> {
  const seen = cached;
  const current = seen ? await seen.catch(() => null) : null;
  if (current && current.expiresAt - TOKEN_MARGIN_MS > Date.now())
    return current.token;

  // Share a refresh another request started while we were waiting.
  const pending =
    cached && cached !== seen ? cached : (cached = requestToken(config));
  try {
    return (await pending).token;
  } catch (error) {
    if (cached === pending) cached = null;
    throw error;
  }
}

function toRecord(lead: Lead, leadSource: string) {
  // Zoho requires a last name. With a single word, that word is the last name.
  const words = lead.name.split(/\s+/);
  const lastName = words.pop() ?? lead.name;
  const firstName = words.join(" ");

  const website = lead.website
    ? /^https?:\/\//i.test(lead.website)
      ? lead.website
      : `https://${lead.website}`
    : "";

  // Zoho rejects the whole record over an unusual phone number. Those go in
  // the description instead, so the lead still arrives.
  const phoneOk = /^\+?[\d\s().-]{7,29}$/.test(lead.phone);

  const description = [
    `Service: ${lead.service}`,
    ...(phoneOk ? [] : [`Phone: ${lead.phone}`]),
    // Full name, in case the CRM fields below had to be shortened
    ...(lastName.length > 80 || firstName.length > 40
      ? [`Full name: ${lead.name}`]
      : []),
    "",
    lead.message,
  ].join("\n");

  return {
    ...(firstName ? { First_Name: firstName.slice(0, 40) } : {}),
    Last_Name: lastName.slice(0, 80),
    // Required by the default Leads layout, but the form doesn't ask for it.
    Company: companyFrom(website),
    Email: lead.email,
    ...(phoneOk ? { Phone: lead.phone } : {}),
    ...(website ? { Website: website } : {}),
    Lead_Source: leadSource,
    Description: description,
  };
}

function companyFrom(website: string) {
  try {
    return new URL(website).hostname.replace(/^www\./, "").slice(0, 100);
  } catch {
    return "Not provided";
  }
}

async function createLead(config: Config, record: object) {
  const send = async () =>
    fetch(`${config.apiUrl}/crm/v8/Leads`, {
      method: "POST",
      headers: {
        Authorization: `Zoho-oauthtoken ${await getToken(config)}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data: [record] }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

  let response = await send();
  if (response.status === 401) {
    // Token revoked or expired early: refresh once and retry.
    cached = null;
    response = await send();
  }

  const body = await response.json().catch(() => null);
  const result = body?.data?.[0] ?? body;
  if (result?.code !== "SUCCESS")
    // Codes and field names only: never log the visitor's details.
    throw new Error(
      `Zoho CRM rejected the lead (${response.status}): ${result?.code ?? "unknown"} ${result?.details?.api_name ?? ""}`.trim(),
    );
}

/** Validates an enquiry and creates the Lead. Throws if it can't. */
export async function submitLead(enquiry: unknown) {
  const parsed = leadSchema.safeParse(enquiry);
  if (!parsed.success) throw new Error("Enquiry doesn't fit the lead format.");

  const config = getConfig();
  if (!config) throw new Error("Not configured: set the ZOHO_CRM_* variables.");

  await createLead(config, toRecord(parsed.data, config.leadSource));
}
