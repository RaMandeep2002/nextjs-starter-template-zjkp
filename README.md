# SRG Digi World

Premium marketing website for SRG Digi World, built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod, and Nodemailer.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

The contact route uses SMTP to send enquiries to `CONTACT_TO` (defaults to `sales@srgdigiworld.com`) and an acknowledgement to the email address submitted by the user. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASSWORD` in `.env.local`. During local development, the route returns success without sending when SMTP is not configured.

The contact form is protected by Cloudflare Turnstile. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in production; without them the form can't be submitted. Development falls back to Cloudflare's test keys.

## Project structure

- `src/data/site-config.ts` — company details, links, offices, and editable stats.
- `src/data/services.ts` — typed service content powering every Zoho, Salesforce, and capability page.
- `src/components/layout` — site shell, navigation, footer, and floating contact affordance.
- `src/components/sections` — page sections, service template, and contact form.
- `src/app/api/contact/route.ts` — captcha check, email enquiry and Zoho CRM lead.

## Deploy to Vercel

Import the repository into Vercel, keep the default Next.js build settings, and add the variables from `.env.example` in Project Settings → Environment Variables. Deploy with:

```bash
npm run build
```

The generated `sitemap.xml`, `robots.txt`, metadata, Open Graph fields, and Organization JSON-LD are included through the App Router metadata APIs.
