import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { focusRing, h2, Label, sectionY, Serif, wrap } from "@/components/sections/home-ui";
import { telHref } from "@/lib/phone";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Tell us what you're looking to improve. Get help with Zoho, Salesforce, custom software, business automation or AI-powered solutions from SRG Digi World.",
  alternates: { canonical: "/contact" },
};

/* What happens after someone writes to us (placeholder wording, edit freely) */
const nextSteps = [
  {
    title: "We read your message",
    text: "A real person reviews every enquiry.",
  },
  {
    title: "We reply within 24 hours",
    text: "With questions or a suggested next step.",
  },
  {
    title: "We plan it together",
    text: "A short call to shape the right solution.",
  },
];

/* Placeholder FAQs, edit freely */
const faqs = [
  {
    q: "How soon will I hear back?",
    a: "Within 24 hours on working days. For anything urgent, WhatsApp or a call is fastest.",
  },
  {
    q: "Do I need a finished brief?",
    a: "No. A few lines about your goal is enough. We'll ask the right questions on our first call.",
  },
  {
    q: "Is the first call free?",
    a: "Yes. The first conversation is free and carries no obligation.",
  },
  {
    q: "Can you work with teams in other time zones?",
    a: "Yes. We have offices in the USA and India, so we can schedule calls that suit you.",
  },
];

export default function ContactPage() {
  const channels = [
    {
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      label: "Email",
      value: siteConfig.email,
    },
    {
      href: telHref(siteConfig.phoneIndia),
      icon: Phone,
      label: "Call, India",
      value: siteConfig.phoneIndia,
    },
    {
      href: telHref(siteConfig.phoneUsa),
      icon: Phone,
      label: "Call, USA",
      value: siteConfig.phoneUsa,
    },
    {
      href: `https://wa.me/${siteConfig.whatsapp}`,
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Message us on WhatsApp",
      external: true,
    },
  ];

  return (
    <div>
      {/* =====================================================
          1. HERO: headline + quick contact channels
      ===================================================== */}
      <section className={`${wrap} pt-6 lg:pt-10`}>
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#1a2a9e] px-6 py-14 text-white sm:px-10 sm:py-16 lg:rounded-[36px] lg:px-16 lg:py-24">
          {/* Background photo */}
          <Image
            src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&q=75"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1600px) 1600px, 100vw"
            className="-z-30 object-cover object-[70%_center]"
          />
          {/* Legibility wash: top-down on phones, left-to-right once the text sits beside the card */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(8,14,60,0.88)_0%,rgba(16,28,120,0.7)_55%,rgba(30,48,190,0.45)_100%)] lg:bg-[linear-gradient(100deg,rgba(8,14,60,0.9)_0%,rgba(16,28,120,0.65)_45%,rgba(40,60,220,0.15)_100%)]"
          />
          {/* Fine grid, fading out from the top-left */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_15%_10%,black,transparent_65%)]"
          />
          {/* Hairline highlight along the top edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />

          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm text-white/90 backdrop-blur-md">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Replying within 24 hours on working days
              </p>
              <h1 className="mt-6 max-w-[16ch] text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]">
                Tell us what you&apos;re looking to{" "}
                <Serif tone="text-inherit">improve</Serif>
              </h1>
              <p className="mt-6 max-w-[34rem] text-pretty text-lg leading-[30px] text-white/75">
                Whether you need help with Zoho, Salesforce, custom software,
                business automation or AI-powered solutions, tell us about your
                requirements. Our team will review your enquiry and get in
                touch to understand how we can help.
              </p>
              <ul className="mt-8 flex flex-wrap gap-2 text-sm text-white/85">
                {["Chandigarh, India", "Los Angeles, USA"].map((city) => (
                  <li
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur-md"
                  >
                    <MapPin size={14} strokeWidth={1.75} aria-hidden="true" className="text-white/60" />
                    {city}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Channels: frosted glass card over the photo */}
            <Reveal>
              <div className="rounded-3xl border border-white/20 bg-white/10 p-2 shadow-[0_30px_80px_-30px_rgba(5,10,40,0.7)] backdrop-blur-2xl">
                <p className="px-4 pb-2 pt-4 text-sm font-medium text-white/70">Reach us directly</p>
                <ul className="grid gap-1">
                  {channels.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target={c.external ? "_blank" : undefined}
                        rel={c.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors duration-200 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4"
                      >
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors duration-200 group-hover:border-transparent group-hover:bg-white group-hover:text-brand">
                          <c.icon size={18} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13px] text-white/60">{c.label}</span>
                          <span className="mt-0.5 block truncate text-[15px] font-medium text-white">
                            {c.value}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="shrink-0 text-white/40 transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white motion-reduce:transition-none"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================
          2. FORM + OFFICES
      ===================================================== */}
      <section id="contact" className={`scroll-mt-24 ${sectionY}`}>
        <div className={`${wrap} grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-8`}>
          <Reveal>
            <div className="rounded-3xl border border-line bg-sheet p-6 sm:p-10">
              <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg sm:text-4xl">
                Tell us about your requirements
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-[24px] text-fg-2">
                All fields are required. It takes about two minutes.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <Office office={siteConfig.offices.usa} />
            <Office office={siteConfig.offices.india} />
            <p className="rounded-2xl border border-line px-6 py-4 text-[15px] leading-[24px] text-fg-2">
              Urgent? WhatsApp is the fastest way to reach us.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          3. WHAT HAPPENS NEXT: a real sequence, so numbered
      ===================================================== */}
      <section className={`border-t border-line ${sectionY}`}>
        <div className={wrap}>
          <Label>How it works</Label>
          <h2 className={`mt-4 max-w-3xl ${h2}`}>
            From first message to a clear <Serif>plan</Serif>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-[30px] text-fg-2">
            Three steps, no jargon. Just clarity on what happens next.
          </p>

          <ol className="mt-12 grid border-t border-line md:grid-cols-3 lg:mt-16">
            {nextSteps.map((s, i) => (
              <li
                key={s.title}
                className={`border-b border-line py-8 md:border-b-0 md:pr-8 ${
                  i > 0 ? "md:border-l md:pl-8" : ""
                }`}
              >
                <span className="font-mono text-sm tabular-nums text-fg-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-medium text-fg">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-fg-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =====================================================
          4. FAQ (native details/summary, no JS)
      ===================================================== */}
      <section className={`border-t border-line ${sectionY}`}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-24`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Label>FAQ</Label>
            <h2 className={`mt-4 ${h2}`}>
              Before you <Serif>write</Serif>
            </h2>
            <p className="mt-6 max-w-sm text-lg leading-[30px] text-fg-2">
              Quick answers to what people ask us most. Still curious?{" "}
              <a
                href="#contact"
                className={`rounded text-fg underline decoration-fg/20 underline-offset-4 transition-colors duration-150 hover:decoration-fg ${focusRing}`}
              >
                Get in touch
              </a>
              .
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg text-left text-xl font-medium text-fg marker:hidden [&::-webkit-details-marker]:hidden ${focusRing}`}
                >
                  <span className="text-balance">{f.q}</span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-[transform,background-color] duration-150 group-open:rotate-45 group-open:bg-raised motion-reduce:transition-none">
                    <Plus size={16} strokeWidth={1.5} />
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl pr-14 text-[17px] leading-[28px] text-fg-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   OFFICE CARD
========================================================= */
function Office({
  office,
}: {
  office: { name: string; address: string; map: string };
}) {
  return (
    <article className="overflow-hidden rounded-3xl border border-line bg-sheet">
      <div className="p-6">
        <h3 className="text-[15px] font-medium text-fg">{office.name} office</h3>
        <p className="mt-1 text-sm leading-[20px] text-fg-2">{office.address}</p>
      </div>
      <iframe
        src={office.map}
        title={`${office.name} office map`}
        loading="lazy"
        className="h-40 w-full border-0 grayscale dark:opacity-80"
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex items-center justify-between gap-4 border-t border-line px-6 py-4 text-[15px] font-medium text-fg transition-colors duration-150 hover:bg-raised ${focusRing}`}
      >
        Open in Google Maps
        <span className="sr-only"> (opens in a new tab)</span>
        <ArrowUpRight
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className="text-fg-3 transition-[color,transform] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg motion-reduce:transition-none"
        />
      </a>
    </article>
  );
}
