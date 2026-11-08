"use client";

import Link from "next/link";
import { ArrowUpRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Headline line: slides up from behind a mask */
const lineMask: Variants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, ease: EASE, delay: 0.15 + i * 0.12 },
  }),
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: 0.5 + i * 0.1 },
  }),
};

const visual: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: EASE, delay: 0.6 },
  },
};

const rows = [
  { team: "Sales", tool: "Zoho CRM", width: "82%" },
  { team: "Support", tool: "Salesforce Service Cloud", width: "64%" },
  { team: "Finance", tool: "Zoho Books", width: "91%" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3ff12]";

export default function Hero() {
  const reduce = useReducedMotion();
  const safe = (v: Variants): Variants =>
    reduce ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : v;

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#08101d] pb-20 pt-36 lg:pb-28 lg:pt-44">
      {/* ---------- Background ---------- */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-1.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08101d]/95 via-[#08101d]/85 to-[#08101d]/60"
        aria-hidden="true"
      />
      {/* Fine dot grid, faded toward the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-[560px] w-[560px] rounded-full bg-[#3F56F1]/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[460px] w-[460px] rounded-full bg-[#a3ff12]/10 blur-[130px]"
      />

      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-12">
        {/* ================= LEFT: TEXT ================= */}
        <div>
          {/* Trust pill */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#a3ff12] opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#a3ff12]" />
            </span>
            <span className="text-sm font-semibold text-white">SRG Digi World</span>
            <span className="h-4 w-px bg-white/20" />
            <span className="flex items-center gap-1.5 text-sm font-medium text-blue-200">
              <ShieldCheck size={14} />
              Enterprise certified
            </span>
          </motion.div>

          {/* Headline — masked line reveal */}
          <h1 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.75rem]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                variants={safe(lineMask)}
                initial="hidden"
                animate="show"
                custom={0}
              >
                Architecting your
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block bg-gradient-to-r from-[#7f93ff] to-[#a3ff12] bg-clip-text text-transparent"
                variants={safe(lineMask)}
                initial="hidden"
                animate="show"
                custom={1}
              >
                digital advantage.
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={safe(fadeUp)}
            initial="hidden"
            animate="show"
            custom={0}
            className="mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            SRG Digi World sets up and customises Zoho and Salesforce, then
            builds the websites and integrations around them, so your sales,
            support and finance data live in one place.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={safe(fadeUp)}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="#services"
              className={`group inline-flex h-14 items-center gap-3 rounded-full bg-[#a3ff12] py-1 pl-8 pr-1 text-sm font-bold dark:text-slate-950 transition-colors hover:bg-[#b7ff45] ${focusRing}`}
            >
              Explore our services
              <span className="flex size-12 items-center justify-center rounded-full bg-slate-950 text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </Link>

            <Link
              href="/contact"
              className={`group inline-flex h-14 items-center gap-2 rounded-full border border-white/25 px-8 text-sm font-bold text-white transition-colors hover:bg-white/10 ${focusRing}`}
            >
              <Sparkles
                size={16}
                className="text-[#a3ff12] transition-transform duration-300 group-hover:rotate-12"
              />
              Book a consultation
            </Link>
          </motion.div>

          <motion.p
            variants={safe(fadeUp)}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-8 text-sm font-medium text-slate-400"
          >
            Trusted by teams
          </motion.p>
        </div>

        {/* ================= RIGHT: PRODUCT VISUAL ================= */}
        {/* Decorative illustration of "all your data in one place" */}

      </div>
    </section>
  );
}