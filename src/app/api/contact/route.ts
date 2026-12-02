import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { verifyCaptcha } from "@/lib/turnstile";
import { submitLead } from "@/lib/zoho-lead";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(400),
  email: z.string().email(),
  phone: z.string().min(7),
  website: z
    .string()
    .trim()
    .max(400)
    .regex(/^$|^\S+\.\S{2,}$/)
    .default(""),
  service: z.string().min(1),
  message: z.string().trim().min(10).max(2000),
});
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

  // Email and CRM are independent. If either one has the enquiry we've
  // received it; asking the visitor to resend would only create duplicates.
  const [email, lead] = await Promise.allSettled([
    sendEmails(enquiry.data),
    submitLead(enquiry.data),
  ]);
  if (email.status === "rejected") logFailure("contact", email.reason);
  if (lead.status === "rejected") logFailure("zoho-crm", lead.reason);

  if (email.status === "rejected" && lead.status === "rejected")
    return NextResponse.json(
      { error: "Unable to send your enquiry." },
      { status: 502 },
    );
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

async function sendEmails(payload: z.infer<typeof contactSchema>) {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASSWORD,
    CONTACT_TO = "ramandeepsingh1511@gmail.com",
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
  const enquiryText = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    ...(payload.website ? [`Website: ${payload.website}`] : []),
    `Service: ${payload.service}`,
    "",
    payload.message,
  ].join("\n");
  const enquiryHtml = `
<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;color:#111827;">
  <h2 style="margin:0 0 20px 0;font-size:18px;font-weight:600;padding-bottom:12px;border-bottom:1px solid #e5e7eb;">New Website Enquiry</h2>

  <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:15px;line-height:1.5;">
    <tr><td style="padding:6px 0;color:#6b7280;width:90px;">Name</td><td style="padding:6px 0;">${escapeHtml(payload.name)}</td></tr>
    <tr><td style="padding:6px 0;color:#6b7280;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(payload.email)}</a></td></tr>
    <tr><td style="padding:6px 0;color:#6b7280;">Phone</td><td style="padding:6px 0;"><a href="tel:${escapeHtml(payload.phone)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(payload.phone)}</a></td></tr>
    ${payload.website ? `<tr><td style="padding:6px 0;color:#6b7280;">Website</td><td style="padding:6px 0;">${escapeHtml(payload.website)}</td></tr>` : ""}
    <tr><td style="padding:6px 0;color:#6b7280;">Service</td><td style="padding:6px 0;">${escapeHtml(payload.service)}</td></tr>
  </table>

  <div style="margin-top:20px;padding-top:16px;border-top:1px solid #e5e7eb;">
    <p style="margin:0 0 6px 0;color:#6b7280;font-size:13px;">Message</p>
    <div style="font-size:15px;line-height:1.6;">${escapeHtml(payload.message).replace(/\n/g, "<br />")}</div>
  </div>
</div>
`;
  const confirmationText = [
    `Hi ${payload.name},`,
    "",
    "Thanks for contacting SRG Digi World. We have received your enquiry and a member of our team will be in touch shortly.",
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
  <p style="font-size:15px;line-height:1.6;">We have received your enquiry and a member of our team will be in touch shortly.</p>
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
      subject: `New enquiry from ${payload.name} — ${payload.service}`,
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
