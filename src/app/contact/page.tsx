import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Start a conversation with SRG Digi World.",
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

/* What happens after someone writes to us (placeholder wording, edit freely) */
const nextSteps = [
  { title: "We read your message", text: "A real person reviews every enquiry." },
  { title: "We reply within 24 hours", text: "With questions or a suggested next step." },
  { title: "We plan it together", text: "A short call to shape the right solution." },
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
      label: "Email us",
      value: siteConfig.email,
    },
    {
      href: `tel:${siteConfig.phoneIndia}`,
      icon: Phone,
      label: "Call us",
      value: siteConfig.phoneIndia,
    },
    {
      href: `https://wa.me/${siteConfig.whatsapp}`,
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with us now",
      external: true,
    },
  ];

  return (
    <div className="p-3 sm:p-5">
      <div className="mx-auto max-w-560">
        {/* =====================================================
            1. HERO: headline + quick contact channels
        ===================================================== */}
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#3F56F1] pb-40 pt-36 text-white sm:pb-48 sm:pt-44">
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center opacity-25"
            style={{ backgroundImage: "url('/images/hero-1.jpg')" }}
            aria-hidden="true"
          />
          {/* Soft glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#a3ff12]/25 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#0b1220]/50 blur-[120px]"
          />
          {/* Fine grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-[0.1]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse at 20% 20%, black 10%, transparent 70%)",
              WebkitMaskImage: "radial-gradient(ellipse at 20% 20%, black 10%, transparent 70%)",
            }}
          />

          <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#a3ff12] opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#a3ff12]" />
                </span>
                Replying within 24 hours
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-8 max-w-4xl text-5xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
                Let&apos;s make something useful.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">
                Tell us what you&apos;re working towards and we&apos;ll help you
                find the clearest next step.
              </p>
            </Reveal>

            {/* Channels */}
            <Reveal delay={0.24}>
              <ul className="mt-12 grid gap-3 md:grid-cols-3">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className={`group flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-xl transition-colors hover:bg-white/20 sm:p-5 focus-visible:outline-[#a3ff12] ${focusRing}`}
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#a3ff12] text-slate-950">
                        <c.icon size={20} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-white/70">{c.label}</span>
                        <span className="block truncate text-base font-semibold">{c.value}</span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-white/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a3ff12] motion-reduce:transition-none"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* =====================================================
            2. FORM (overlaps hero) + OFFICES
        ===================================================== */}
        <section className="relative z-10 -mt-24 sm:-mt-32">
          <div className="mx-auto grid max-w-[1400px] gap-6 px-2 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-8 lg:px-10">
            {/* Form card */}
            <Reveal>
              <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#11111a] dark:shadow-none sm:p-10">
                <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-4xl">
                  Tell us about your project
                </h2>
                <p className="mt-3 max-w-md text-base leading-7 text-slate-600 dark:text-neutral-400">
                  Share a few details and we&apos;ll come back with questions or a
                  suggested next step.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            {/* Offices */}
            <div className="space-y-6 lg:sticky lg:top-6 lg:self-start">
              <Reveal delay={0.08}>
                <Office office={siteConfig.offices.usa} />
              </Reveal>
              <Reveal delay={0.12}>
                <Office office={siteConfig.offices.india} />
              </Reveal>
              <Reveal delay={0.16}>
                <div className="flex items-center gap-4 rounded-3xl bg-[#a3ff12] p-5 dark:text-slate-950 sm:p-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-950 text-[#a3ff12]">
                    <Clock3 size={20} />
                  </span>
                  <p className="text-sm font-semibold leading-6">
                    Urgent? WhatsApp is the fastest way to reach us.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* =====================================================
            3. WHAT HAPPENS NEXT: a real sequence, so numbered
        ===================================================== */}
        <section className="mt-6 rounded-[2rem] bg-[#f7f5f0] py-14 dark:bg-[#090d1c] sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
            <h2 className="max-w-2xl text-3xl font-bold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-4xl">
              From first message to a clear plan
            </h2>

            <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {/* connecting line (desktop) */}
              <span
                aria-hidden="true"
                className="absolute left-[22px] right-[22px] top-[22px] hidden h-px bg-gradient-to-r from-[#3F56F1] via-[#3F56F1]/40 to-transparent dark:from-[#a3ff12] dark:via-[#a3ff12]/40 md:block"
              />
              {nextSteps.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className="relative grid size-11 place-items-center rounded-full bg-[#3F56F1] text-sm font-bold text-white ring-8 ring-[#f7f5f0] dark:bg-[#a3ff12] dark:text-slate-950 dark:ring-[#090d1c]">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-lg font-bold text-slate-950 dark:text-white">{s.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600 dark:text-neutral-400">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =====================================================
            4. FAQ (native details/summary, no JS)
        ===================================================== */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1400px] gap-10 px-6 sm:px-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:px-14">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-4xl">
                Before you write
              </h2>
              <p className="mt-3 max-w-sm text-base leading-7 text-slate-600 dark:text-neutral-400">
                Quick answers to what people ask us most.
              </p>
            </div>

            <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary
                    className={`flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg text-left text-lg font-semibold text-slate-950 marker:hidden dark:text-white [&::-webkit-details-marker]:hidden ${focusRing}`}
                  >
                    {f.q}
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-black/10 text-[#3F56F1] transition-transform duration-300 group-open:rotate-45 dark:border-white/15 dark:text-[#a3ff12] motion-reduce:transition-none">
                      <Plus size={18} />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl pr-12 text-base leading-7 text-slate-600 dark:text-neutral-400">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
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
    <article className="group overflow-hidden rounded-3xl border border-black/10 bg-white shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-[#11111a] dark:shadow-none">
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#3F56F1]/10 text-[#3F56F1] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
          <MapPin size={20} />
        </span>
        <div className="min-w-0">
          <h3 className="font-bold text-slate-950 dark:text-white">{office.name} office</h3>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-neutral-400">{office.address}</p>
        </div>
      </div>
      <iframe
        src={office.map}
        title={`${office.name} office map`}
        loading="lazy"
        className="h-40 w-full border-0 grayscale transition-[filter] duration-500 group-hover:grayscale-0 dark:opacity-80 dark:group-hover:opacity-100 motion-reduce:transition-none"
      />
    </article>
  );
}