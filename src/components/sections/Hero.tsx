"use client";

import Link from "next/link";
import { ChevronRight, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Headline line variant: slides up from behind a mask */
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
    transition: { duration: 0.7, ease: EASE, delay: 0.5 + i * 0.12 },
  }),
};

export default function Hero() {
  const reduce = useReducedMotion();

  // Return a no-op variant when reduced motion is preferred
  const safe = (v: Variants): Variants =>
    reduce ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : v;

  return (
    <section className="relative isolate flex min-h-[85vh] w-full items-center overflow-hidden bg-[#08101d] py-20 lg:py-28">
      {/* ---------- Background ---------- */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-1.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08101d]/95 via-[#08101d]/80 to-[#08101d]/40"
        aria-hidden="true"
      />

       <div className="pointer-events-none absolute -top-10 right-0 -z-10 select-none text-[12rem] font-black leading-none tracking-tight text-black/[0.03] dark:text-white/[0.03] sm:text-[18rem] md:text-[24rem]">
        SRG
      </div>

      {/* Slow-drifting aurora glow (behind content) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[120px]"
        animate={
          reduce
            ? {}
            : {
                x: [0, 40, -20, 0],
                y: [0, 30, -10, 0],
                scale: [1, 1.1, 0.95, 1],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[120px]"
        animate={
          reduce
            ? {}
            : {
                x: [0, -30, 20, 0],
                y: [0, -20, 10, 0],
                scale: [1, 0.95, 1.1, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative lg:col-span-9 xl:col-span-8">
            {/* ---------- Trust Pill ---------- */}
            <motion.div
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: -12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md transition-all hover:bg-white/10"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-500" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-white">
                SRG Digi World
              </span>
              <span className="h-4 w-px bg-white/20" />
              <span className="flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                <ShieldCheck size={14} className="text-blue-400" />
                Enterprise Certified
              </span>
            </motion.div>

            {/* ---------- Headline — masked line reveal ---------- */}
            <h1 className="max-w-4xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              {/* Line 1 */}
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

              {/* Line 2 — gradient text, slight extra delay */}
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent"
                  variants={safe(lineMask)}
                  initial="hidden"
                  animate="show"
                  custom={1}
                >
                  digital advantage.
                </motion.span>
              </span>
            </h1>

            {/* ---------- Paragraph ---------- */}
            <motion.p
              variants={safe(fadeUp)}
              initial="hidden"
              animate="show"
              custom={0}
              className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl"
            >
              We don&apos;t just build software. We engineer the Zoho, Salesforce, and modern
              web architectures that eliminate bottlenecks, scale with your growth, and turn
              complex data into decisive business momentum.
            </motion.p>

            {/* ---------- CTA Buttons ---------- */}
            <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Primary — shimmer + magnetic lift */}
              <motion.div
                variants={safe(fadeUp)}
                initial="hidden"
                animate="show"
                custom={1}
                whileHover={reduce ? {} : { y: -3, scale: 1.03 }}
                whileTap={reduce ? {} : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
              >
                <Link
                  href="#services"
                  className="group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-blue-600 px-8 text-sm font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-colors duration-300 hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Our Services
                    <ChevronRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                  <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                    <div className="relative h-full w-8 bg-white/20" />
                  </div>
                </Link>
              </motion.div>

              {/* Secondary — ghost button */}
              <motion.div
                variants={safe(fadeUp)}
                initial="hidden"
                animate="show"
                custom={2}
                whileHover={reduce ? {} : { y: -3, scale: 1.03 }}
                whileTap={reduce ? {} : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
              >
                <Link
                  href="/contact"
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10"
                >
                  <Sparkles
                    size={16}
                    className="text-blue-300 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                  />
                  Book a Consultation
                </Link>
              </motion.div>
            </div>

            {/* ---------- Micro-trust row ---------- */}
            <motion.div
              variants={safe(fadeUp)}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-10 flex items-center gap-6 text-xs font-medium text-slate-400"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <motion.div
                    initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15, delay: 1.0 }}
                    className="h-6 w-6 rounded-full border-2 border-[#08101d] bg-slate-700"
                  />
                  <motion.div
                    initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15, delay: 1.1 }}
                    className="h-6 w-6 rounded-full border-2 border-[#08101d] bg-slate-600"
                  />
                  <motion.div
                    initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15, delay: 1.2 }}
                    className="h-6 w-6 rounded-full border-2 border-[#08101d] bg-slate-500"
                  />
                </div>
                <span>Trusted by 120+ teams</span>
              </div>
              <div className="hidden h-4 w-px bg-white/20 sm:block" />
              <span className="hidden items-center gap-1.5 sm:flex">
                <ArrowRight size={14} className="text-emerald-400" />
                Zero setup friction
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}