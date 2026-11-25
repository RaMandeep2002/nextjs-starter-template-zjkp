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
      value: "Message us on WhatsApp",
      external: true,
    },
  ];

  return (
    <div className="p-3 sm:p-5">
      <div className="mx-auto max-w-560">
        {/* =====================================================
            1. HERO: headline + quick contact channels
        ===================================================== */}
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#0b0d14] text-white">
          {/* Photo, dimmed */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-50"
            style={{
              backgroundImage:
                "url('https://html.rometheme.net/luminex/demos/bitelo/image/img-42.jpg')",
            }}
          />
          {/* One neutral tone shift: solid on the text side, lighter on the right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0d14] via-[#0b0d14]/85 to-[#0b0d14]/40"
          />

          {/* Bottom padding leaves room for the form card that overlaps the hero */}
          <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 pb-28 pt-16 sm:px-10 sm:pb-36 sm:pt-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20 lg:px-16 lg:pb-44 lg:pt-28">
            <div>
              <Reveal>
                <p className="inline-flex items-center gap-2 text-sm text-white/70">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4cc38a]" />
                  Replying within 24 hours on working days
                </p>
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="mt-6 max-w-[14ch] text-balance text-[40px] font-medium leading-[1.05] tracking-[-0.025em] sm:text-[56px] lg:text-[64px] lg:tracking-[-0.03em]">
                  Let&apos;s make something useful
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-[34rem] text-pretty text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                  Tell us what you&apos;re working towards and we&apos;ll help you
                  find the clearest next step.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
                  <MapPin size={16} strokeWidth={1.5} className="text-white/40" />
                  Chandigarh, India
                  <span aria-hidden="true" className="text-white/25">·</span>
                  Los Angeles, USA
                </p>
              </Reveal>
            </div>

            {/* Channels: one solid card, one row per way to reach us */}
            <Reveal delay={0.1}>
              <div className="rounded-[20px] border border-white/10 bg-[#11141c]/90 p-2">
                <p className="px-4 pb-2 pt-4 text-sm font-medium text-white/60">
                  Reach us directly
                </p>
                <ul className="divide-y divide-white/[0.06]">
                  {channels.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target={c.external ? "_blank" : undefined}
                        rel={c.external ? "noopener noreferrer" : undefined}
                        className={`group flex items-center gap-4 rounded-xl px-4 py-4 transition-colors duration-150 hover:bg-white/[0.05] ${focusRing}`}
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-white/10 text-white/70">
                          <c.icon size={18} strokeWidth={1.5} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13px] text-white/55">
                            {c.label}
                          </span>
                          <span className="mt-0.5 block truncate text-base font-medium text-white">
                            {c.value}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.5}
                          className="shrink-0 text-white/40 transition-[color,transform] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white motion-reduce:transition-none"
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
            2. FORM (overlaps hero) + OFFICES
        ===================================================== */}
        <section className="relative z-10 -mt-16 sm:-mt-24">
          <div className="mx-auto grid max-w-[1400px] gap-6 px-2 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-8 lg:px-10">
            {/* Form card */}
            <Reveal>
              <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#11111a] dark:shadow-none sm:p-10">
                <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-4xl">
                  Tell us about your project
                </h2>
                <p className="mt-3 max-w-md text-base leading-7 text-slate-600 dark:text-neutral-400">
                  Share a few details and we&apos;ll come back with questions or
                  a suggested next step.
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
        <section className="relative mt-6 overflow-hidden rounded-[2rem] bg-[#f7f5f0] py-16 dark:bg-[#090d1c] sm:py-20 lg:py-28">
          {/* subtle ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#3F56F1]/10 blur-3xl dark:bg-[#a3ff12]/10"
          />

          <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
            {/* eyebrow */}
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-950/10 bg-white/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-neutral-300">
              <span className="size-1.5 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]" />
              How it works
            </span>

            <h2 className="mt-6 max-w-2xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-slate-950 text-balance dark:text-white sm:text-4xl lg:text-5xl">
              From first message to a clear plan
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-neutral-400">
              Three simple steps — no calls, no jargon. Just clarity on what
              happens next.
            </p>

            <ol className="relative mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
              {/* connecting line (desktop) */}
              <span
                aria-hidden="true"
                className="absolute left-[22px] right-[22px] top-[22px] hidden h-px bg-gradient-to-r from-[#3F56F1] via-[#3F56F1]/40 to-transparent dark:from-[#a3ff12] dark:via-[#a3ff12]/40 md:block"
              />

              {nextSteps.map((s, i) => (
                <li key={s.title} className="group relative">
                  {/* step number */}
                  <span className="relative z-10 grid size-11 place-items-center rounded-full bg-[#3F56F1] text-sm font-bold text-white ring-8 ring-[#f7f5f0] transition-transform duration-300 group-hover:scale-105 dark:bg-[#a3ff12] dark:text-slate-950 dark:ring-[#090d1c]">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-6 text-lg font-bold text-slate-950 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600 dark:text-neutral-400">
                    {s.text}
                  </p>

                  {/* hover accent underline */}
                  <span
                    aria-hidden="true"
                    className="mt-4 block h-px w-10 bg-[#3F56F1] transition-all duration-300 group-hover:w-16 dark:bg-[#a3ff12]"
                  />
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =====================================================
            4. FAQ (native details/summary, no JS)
        ===================================================== */}
        <section className="py-16 sm:py-24 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_1.7fr] lg:gap-24 lg:px-14">
            {/* Left: heading */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-950/10 bg-white/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-neutral-300">
                <span className="size-1.5 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]" />
                FAQ
              </span>

              <h2 className="mt-6 text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-slate-950 text-balance dark:text-white sm:text-5xl lg:text-6xl">
                Before you write
              </h2>
              <p className="mt-5 max-w-sm text-lg leading-8 text-slate-600 dark:text-neutral-400">
                Quick answers to what people ask us most. Still curious?{" "}
                <a
                  href="#contact"
                  className="font-semibold text-[#3F56F1] underline-offset-4 hover:underline dark:text-[#a3ff12]"
                >
                  Get in touch
                </a>
                .
              </p>
            </div>

            {/* Right: accordion */}
            <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
              {faqs.map((f) => (
                <details key={f.q} className="group py-6 sm:py-7">
                  <summary
                    className={`flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg text-left text-xl font-semibold text-slate-950 marker:hidden transition-colors duration-200 hover:text-[#3F56F1] dark:text-white dark:hover:text-[#a3ff12] sm:text-2xl [&::-webkit-details-marker]:hidden ${focusRing}`}
                  >
                    <span className="text-balance">{f.q}</span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-black/10 text-[#3F56F1] transition-all duration-300 group-open:rotate-45 group-open:border-[#3F56F1] group-open:bg-[#3F56F1] group-open:text-white dark:border-white/15 dark:text-[#a3ff12] dark:group-open:border-[#a3ff12] dark:group-open:bg-[#a3ff12] dark:group-open:text-slate-950 motion-reduce:transition-none">
                      <Plus size={20} />
                    </span>
                  </summary>
                  <div className="overflow-hidden">
                    <p className="mt-5 max-w-2xl pr-14 text-lg leading-8 text-slate-600 dark:text-neutral-400">
                      {f.a}
                    </p>
                  </div>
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
          <h3 className="font-bold text-slate-950 dark:text-white">
            {office.name} office
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-neutral-400">
            {office.address}
          </p>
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
