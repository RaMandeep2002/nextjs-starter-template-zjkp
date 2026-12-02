"use client";

import Image from "next/image";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock3, Globe2, Sparkles, type LucideIcon } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3ff12]";

export type Channel = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
};

/* Small local reveal helper (swap for your own <Reveal> if you prefer) */
function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const chips = [
  { icon: Clock3, text: "Reply within 24h" },
  { icon: Sparkles, text: "Free consultation" },
  { icon: Globe2, text: "Clients in 35+ countries" },
];

export default function ContactHero({
  channels,
  ctaLabel = "Start a conversation",
  ctaHref = "#contact-form",
}: {
  channels: Channel[];
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  /* Soft light that follows the cursor across the hero */
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative isolate overflow-hidden rounded-[2.5rem] bg-[#3F56F1] pb-40 pt-36 text-white sm:pb-48 sm:pt-44"
    >
      {/* Depth: gradient wash + photo blended in */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-[radial-gradient(120%_90%_at_0%_0%,#6277ff_0%,#3F56F1_42%,#2634b0_100%)]"
      />
      <Image
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=75"
        alt=""
        fill
        preload
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center opacity-20 mix-blend-luminosity"
      />

      {/* Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#a3ff12]/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#0b1220]/55 blur-[120px]"
      />

      {/* Cursor light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 lg:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 70%) var(--my, 30%), rgba(163,255,18,0.14), transparent 60%)",
        }}
      />

      {/* Fine grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at 20% 20%, black 10%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 20% 20%, black 10%, transparent 70%)",
        }}
      />

      {/* Orbit rings (decor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 -z-10 hidden size-[40rem] lg:block"
      >
        {[1, 0.72, 0.46].map((s) => (
          <span
            key={s}
            className="absolute inset-0 m-auto rounded-full border border-white/10"
            style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-[1400px] items-end gap-14 px-6 sm:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:px-14">
        {/* LEFT */}
        <div>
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
            <h1 className="mt-8 text-5xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[6.5rem]">
              Let&apos;s make something{" "}
              <span className="relative inline-block text-[#a3ff12]">
                useful.
                {/* hand-drawn underline that draws itself */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-3 w-full sm:h-4 lg:h-5"
                  fill="none"
                >
                  <motion.path
                    d="M3 14 C 60 4, 120 4, 180 10 S 270 16, 297 6"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}
                  />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80">
              Tell us what you&apos;re working towards and we&apos;ll help you
              find the clearest next step.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a
                href={ctaHref}
                className={`group inline-flex h-14 items-center gap-3 rounded-full bg-[#a3ff12] py-1 pl-7 pr-1.5 text-[15px] font-bold text-slate-950 transition-colors hover:bg-[#b7ff45] ${focusRing}`}
              >
                {ctaLabel}
                <span className="grid size-11 place-items-center rounded-full bg-slate-950 text-white transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none">
                  <ArrowUpRight size={19} />
                </span>
              </a>

              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/75">
                {chips.map((c) => (
                  <li key={c.text} className="inline-flex items-center gap-2">
                    <c.icon size={16} className="text-[#a3ff12]" />
                    {c.text}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* RIGHT: glass panel with channels */}
        <Reveal delay={0.3}>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/[0.08] p-3 shadow-[0_30px_80px_-30px_rgba(5,10,40,0.6)] backdrop-blur-2xl sm:p-4">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />
            <p className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-[0.18em] text-white/60">
              Reach us directly
            </p>

            <ul className="grid gap-2">
              {channels.map((c, i) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className={`group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-3.5 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.16] sm:p-4 ${focusRing}`}
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#a3ff12] text-slate-950 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6 motion-reduce:transition-none">
                      <c.icon size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-white/60">
                        {c.label}
                      </span>
                      <span className="block truncate text-base font-semibold">
                        {c.value}
                      </span>
                    </span>
                    <span className="hidden text-xs font-bold tabular-nums text-white/30 sm:block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a3ff12] motion-reduce:transition-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}