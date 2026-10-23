import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
const contactSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(7),
    service: z.string().min(1),
    message: z.string().min(10),
});
export async function POST(request: Request) {
    try {
        const payload = contactSchema.parse(await request.json());
        const {
            SMTP_HOST,
            SMTP_PORT,
            SMTP_USER,
            SMTP_PASSWORD,
            CONTACT_TO = "ramandeepsingh1511@gmail.com",
        } = process.env;
        if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) {
            if (process.env.NODE_ENV === "development")
                return NextResponse.json({
                    ok: true,
                    message: "Development mode: email transport is not configured.",
                });
            return NextResponse.json(
                { error: "Email service is not configured." },
                { status: 503 },
            );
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

        return NextResponse.json({ ok: true });
    } catch (error) {
        if (error instanceof z.ZodError)
            return NextResponse.json(
                { error: "Please check the form fields." },
                { status: 400 },
            );
        return NextResponse.json(
            { error: "Unable to send your enquiry." },
            { status: 500 },
        );
    }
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
