import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { siteConfig } from "@/data/site-config";
import { isInternationalPhone, toE164 } from "@/lib/phone";
import { verifyCaptcha } from "@/lib/turnstile";
import { submitLead } from "@/lib/zoho-lead";

const tag = z.string().trim().max(300).optional();
const contactSchema = z.object({
  name: z.string().trim().min(2).max(400),
  email: z.string().trim().max(100).email(),
  // Same rule as the form (src/lib/phone.ts), stored as +<digits>
  phone: z.string().trim().refine(isInternationalPhone).transform(toE164),
  company: z.string().trim().min(2).max(100),
  service: z.string().trim().min(1).max(100),
  message: z.string().trim().min(10).max(2000),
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

/**
 * Contact form endpoint. Checks the captcha once, then emails the enquiry and
 * adds it to Zoho CRM. Both live behind this one route because a captcha token
 * only works once.
 */
export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const enquiry = contactSchema.safeParse(input);
  if (!enquiry.success)
    return NextResponse.json(
      { error: "Please check the form fields." },
      { status: 400 },
    );

  const captcha = captchaSchema.safeParse(input);
  const verdict = captcha.success
    ? await verifyCaptcha(captcha.data.captchaToken, {
        // Must match the action the form's widget renders with
        action: "contact",
        remoteIp:
          request.headers.get("cf-connecting-ip") ??
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim(),
        host:
          request.headers.get("x-forwarded-host")?.split(",")[0] ??
          request.headers.get("host"),
      })
    : "rejected";
  if (verdict === "rejected")
    return NextResponse.json(
      { error: "Please complete the security check.", code: "captcha" },
      { status: 403 },
    );
  if (verdict === "unavailable")
    return NextResponse.json(
      { error: "Unable to run the security check." },
      { status: 503 },
    );

  // Already handled: answer as before so the visitor sees success, but don't
  // email the team or create a second lead.
  const key = fingerprint(enquiry.data);
  if (seenRecently(key)) return NextResponse.json({ ok: true, duplicate: true });
  recent.set(key, Date.now());

  // Email and CRM are independent. If either one has the enquiry we've
  // received it; asking the visitor to resend would only create duplicates.
  const [email, lead] = await Promise.allSettled([
    sendEmails(enquiry.data),
    submitLead(enquiry.data),
  ]);
  if (email.status === "rejected") logFailure("contact", email.reason);
  if (lead.status === "rejected") logFailure("zoho-crm", lead.reason);

  if (email.status === "rejected" && lead.status === "rejected") {
    // Nothing was delivered, so let a retry through.
    recent.delete(key);
    return NextResponse.json(
      { error: "Unable to send your enquiry." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}

function logFailure(scope: string, reason: unknown) {
  // SMTP errors can quote the visitor's address, so log only their code.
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

/** Campaign and page details as label/value pairs, for the team's email. */
function trackingLines(a: Enquiry["attribution"]) {
  const rows: [string, string | undefined][] = [
    ["Source", a.utm_source],
    ["Medium", a.utm_medium],
    ["Campaign", a.utm_campaign],
    ["Term", a.utm_term],
    ["Content", a.utm_content],
    ["Landing page", a.landingPage],
    ["Referrer", a.referrer],
    ["Form page", a.formPage],
  ];
  return rows.filter((r): r is [string, string] => !!r[1]);
}

async function sendEmails(payload: Enquiry) {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASSWORD,
    // The team inbox. Set CONTACT_TO to send enquiries somewhere else.
    CONTACT_TO = siteConfig.email,
  } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) {
    // Development mode: email transport is optional.
    if (process.env.NODE_ENV === "development") return;
    throw new Error("Email service is not configured.");
  }
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });
  const tracking = trackingLines(payload.attribution);
  const enquiryText = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Company: ${payload.company}`,
    `Service: ${payload.service}`,
    "",
    payload.message,
    ...(tracking.length
      ? ["", "Tracking", ...tracking.map(([k, v]) => `${k}: ${v}`)]
      : []),
  ].join("\n");
  const enquiryHtml = `
<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;color:#111827;">
  <h2 style="margin:0 0 20px 0;font-size:18px;font-weight:600;padding-bottom:12px;border-bottom:1px solid #e5e7eb;">New Website Enquiry</h2>

  <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:15px;line-height:1.5;">
    <tr><td style="padding:6px 0;color:#6b7280;width:90px;">Name</td><td style="padding:6px 0;">${escapeHtml(payload.name)}</td></tr>
    <tr><td style="padding:6px 0;color:#6b7280;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(payload.email)}</a></td></tr>
    <tr><td style="padding:6px 0;color:#6b7280;">Phone</td><td style="padding:6px 0;"><a href="tel:${escapeHtml(payload.phone)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(payload.phone)}</a></td></tr>
    <tr><td style="padding:6px 0;color:#6b7280;">Company</td><td style="padding:6px 0;">${escapeHtml(payload.company)}</td></tr>
    <tr><td style="padding:6px 0;color:#6b7280;">Service</td><td style="padding:6px 0;">${escapeHtml(payload.service)}</td></tr>
  </table>

  <div style="margin-top:20px;padding-top:16px;border-top:1px solid #e5e7eb;">
    <p style="margin:0 0 6px 0;color:#6b7280;font-size:13px;">Message</p>
    <div style="font-size:15px;line-height:1.6;">${escapeHtml(payload.message).replace(/\n/g, "<br />")}</div>
  </div>
  ${
    tracking.length
      ? `<div style="margin-top:20px;padding-top:16px;border-top:1px solid #e5e7eb;">
    <p style="margin:0 0 6px 0;color:#6b7280;font-size:13px;">Tracking</p>
    <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:13px;line-height:1.5;color:#374151;">
      ${tracking.map(([k, v]) => `<tr><td style="padding:2px 0;color:#6b7280;width:110px;">${k}</td><td style="padding:2px 0;">${escapeHtml(v)}</td></tr>`).join("")}
    </table>
  </div>`
      : ""
  }
</div>
`;
  const confirmationText = [
    `Hi ${payload.name},`,
    "",
    "Thanks for contacting SRG Digi World. Our team will review your enquiry and get in touch to understand how we can help.",
    "",
    `Service: ${payload.service}`,
    `Message: ${payload.message}`,
    "",
    "Regards,",
    "SRG Digi World",
  ].join("\n");
  const confirmationHtml = `
<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;color:#111827;">
  <h2 style="margin:0 0 20px 0;font-size:18px;font-weight:600;padding-bottom:12px;border-bottom:1px solid #e5e7eb;">Thanks for getting in touch</h2>
  <p style="font-size:15px;line-height:1.6;">Hi ${escapeHtml(payload.name)},</p>
  <p style="font-size:15px;line-height:1.6;">Our team will review your enquiry and get in touch to understand how we can help.</p>
  <div style="margin-top:20px;padding:16px;background:#f8fafc;border-radius:10px;font-size:15px;line-height:1.6;">
    <strong>Service:</strong> ${escapeHtml(payload.service)}<br />
    <strong>Message:</strong> ${escapeHtml(payload.message).replace(/\n/g, "<br />")}
  </div>
  <p style="margin-top:24px;font-size:15px;line-height:1.6;">Regards,<br />SRG Digi World</p>
</div>
`;

  await Promise.all([
    transporter.sendMail({
      from: SMTP_USER,
      to: CONTACT_TO,
      replyTo: payload.email,
      subject: `New enquiry from ${payload.name} (${payload.company}): ${payload.service}`,
      text: enquiryText,
      html: enquiryHtml,
    }),
    transporter.sendMail({
      from: SMTP_USER,
      to: payload.email,
      subject: "We received your enquiry — SRG Digi World",
      text: confirmationText,
      html: confirmationHtml,
    }),
  ]);
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
        character
      ] ?? character,
  );
}
