import type { Metadata } from "next";
import { Mail, MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Start a conversation with SRG Digi World.",
};

export default function ContactPage() {
  return (
    <>
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative isolate overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-20">
        {/* Soft ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#3F56F1]/10 blur-[120px] dark:bg-[#a3ff12]/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-20 -z-10 h-[380px] w-[380px] rounded-full bg-[#7c5cff]/10 blur-[120px] dark:bg-[#7c5cff]/10"
        />

        <div className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/60 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-[#a3ff12]">
                <span className="size-1.5 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]" />
                Start a conversation
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-slate-950 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Let&apos;s make something{" "}
                <span className="gradient-text">useful.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-neutral-400 sm:text-lg sm:leading-8">
                Tell us what you&apos;re working towards and we&apos;ll help you
                find the clearest next step.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          MAIN CONTENT
      ========================================================= */}
      <div className="px-2 py-2 sm:px-4">
        <section className="rounded-3xl bg-white py-12 dark:bg-[#0a0a0f] sm:py-16 lg:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
              {/* Form — now takes ~58% on lg */}
              <Reveal>
                <div>
                  <ContactForm />
                </div>
              </Reveal>

              {/* Sidebar — now ~42% on lg */}
              <div className="space-y-4 sm:space-y-5">
                <Reveal delay={0.08}>
                  <ContactDetails />
                </Reveal>

                <Reveal delay={0.16}>
                  <Office office={siteConfig.offices.usa} />
                </Reveal>

                <Reveal delay={0.24}>
                  <Office office={siteConfig.offices.india} />
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

/* =========================================================
   CONTACT DETAILS CARD
========================================================= */
function ContactDetails() {
  const items = [
    {
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      label: "Email us",
      value: siteConfig.email,
      accent:
        "bg-[#3F56F1]/10 text-[#3F56F1] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]",
    },
    {
      href: `tel:${siteConfig.phoneIndia}`,
      icon: Phone,
      label: "Call us",
      value: siteConfig.phoneIndia,
      accent:
        "bg-[#3F56F1]/10 text-[#3F56F1] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]",
    },
    {
      href: `https://wa.me/${siteConfig.whatsapp}`,
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with us now",
      accent:
        "bg-[#25D366]/15 text-[#1eb958] dark:bg-[#25D366]/20 dark:text-[#25D366]",
      external: true,
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-[#11111a]">
      <div className="divide-y divide-black/5 dark:divide-white/10">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-4 p-4 transition-colors hover:bg-[#f7f6f2] dark:hover:bg-white/5 sm:p-5"
            >
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-xl ${item.accent}`}
              >
                <Icon size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 dark:text-neutral-500">
                  {item.label}
                </p>
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {item.value}
                </p>
              </div>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-500 dark:text-neutral-600 dark:group-hover:text-neutral-400"
              />
            </a>
          );
        })}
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
    <div className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:shadow-md dark:border-white/10 dark:bg-[#11111a] dark:shadow-black/40">
      <div className="flex items-start gap-3 p-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#3F56F1]/10 text-[#3F56F1] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
          <MapPin size={18} />
        </span>
        <div className="min-w-0">
          <h3 className="font-bold text-slate-900 dark:text-white">
            {office.name} office
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-neutral-400">
            {office.address}
          </p>
        </div>
      </div>
      <div className="relative">
        <iframe
          src={office.map}
          title={`${office.name} office map`}
          loading="lazy"
          className="h-44 w-full border-0 grayscale transition-all duration-500 group-hover:grayscale-0 dark:opacity-80 dark:group-hover:opacity-100"
        />
        {/* Subtle top fade so map doesn't cut hard against the card */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-white to-transparent dark:from-[#11111a]"
        />
      </div>
    </div>
  );
}
