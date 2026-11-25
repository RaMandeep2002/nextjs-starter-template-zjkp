import type { Metadata } from "next";
import { ArrowUpRight, Mail, MessageCircle, Phone, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { focusRing, h2, Label, sectionY, Serif, wrap } from "@/components/sections/home-ui";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Start a conversation with SRG Digi World.",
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
      href: `tel:${siteConfig.phoneIndia}`,
      icon: Phone,
      label: "Call, India",
      value: siteConfig.phoneIndia,
    },
    {
      href: `tel:${siteConfig.phoneUsa}`,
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
      <section className={`${wrap} pt-12 lg:pt-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-sm text-fg-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />
              Replying within 24 hours on working days
            </p>
            <h1 className="mt-6 max-w-[14ch] text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]">
              Let&apos;s make something <Serif>useful</Serif>
            </h1>
            <p className="mt-6 max-w-[34rem] text-pretty text-lg leading-[30px] text-fg-2">
              Tell us what you&apos;re working towards and we&apos;ll help you
              find the clearest next step.
            </p>
            <p className="mt-8 text-sm text-fg-3">Chandigarh, India · Los Angeles, USA</p>
          </Reveal>

          {/* Channels: one card, one row per way to reach us */}
          <Reveal>
            <div className="rounded-3xl border border-line bg-canvas p-2">
              <p className="px-4 pb-2 pt-4 text-sm font-medium text-fg-2">Reach us directly</p>
              <ul className="divide-y divide-line">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className={`group flex items-center gap-4 rounded-2xl px-4 py-4 transition-colors duration-150 hover:bg-sheet ${focusRing}`}
                    >
                      <c.icon size={18} strokeWidth={1.5} className="shrink-0 text-fg-3" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] text-fg-3">{c.label}</span>
                        <span className="mt-1 block truncate text-[15px] font-medium text-fg">
                          {c.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="shrink-0 text-fg-3 transition-colors duration-150 group-hover:text-fg"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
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
                Tell us about your project
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-[24px] text-fg-2">
                Share a few details and we&apos;ll come back with questions or
                a suggested next step.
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
    </article>
  );
}
