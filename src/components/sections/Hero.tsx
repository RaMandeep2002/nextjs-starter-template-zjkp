"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, Asterisk } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { DriftBlob, HeroItem, HeroStagger, useSplashReady } from "../Motions";

const EASE = [0.22, 1, 0.36, 1] as const;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3ff12]";

/* ---------------- Headline line (masked slide-up) ---------------- */
const passthrough: Variants = { hidden: {}, show: {} };

function MaskLine({
  children,
  index,
  className = "",
}: {
  children: ReactNode;
  index: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const variants: Variants = reduce
    ? { hidden: { y: "0%" }, show: { y: "0%" } }
    : {
        hidden: { y: "110%" },
        show: {
          y: "0%",
          transition: { duration: 0.9, ease: EASE, delay: index * 0.12 },
        },
      };

  return (
    <span className="block overflow-hidden pb-2 sm:pb-4">
      <motion.span className={`block ${className}`} variants={variants}>
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ready = useSplashReady();

  return (
    <section className="p-3 sm:p-5">
      <div className="relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-[#0b1220] py-16 text-white sm:py-24">
        {/* ---------- Background ---------- */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 -z-30 bg-cover bg-center bg-no-repeat opacity-60"
          style={{
            backgroundImage:
              "url('https://html.rometheme.net/luminex/demos/bitelo/image/img-42.jpg')",
          }}
          initial={{ scale: reduce ? 1 : 1.15 }}
          animate={{ scale: ready || reduce ? 1 : 1.15 }}
          transition={{ duration: 2.4, ease: EASE }}
        />
        {/* Dark overlay to match the reference image's deep black */}
        {/* <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-gradient-to-b from-[#0b1220]/95 via-[#0b1220]/90 to-[#0b1220]"
        /> */}
        {/* <DriftBlob className="pointer-events-none absolute -left-40 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#3F56F1]/20 blur-[130px]" /> */}

        {/* ---------- Main Content Layout ---------- */}
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-6 pb-20 pt-32 sm:px-10 sm:pt-40 lg:px-16">
          {/* Top Row: Eyebrow & Stats */}
          <HeroStagger className="flex w-full flex-col justify-between gap-12 lg:flex-row lg:items-start">
            {/* Top Left Eyebrow — Creative Redesign */}
            <HeroItem>
              <div className="group flex flex-col">
                {/* Tiny brand mark & status */}
                <div className="mb-4 flex items-center gap-2">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#a3ff12] opacity-75 motion-reduce:hidden" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[#a3ff12]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                    SRG DiGi World • Available
                  </span>
                </div>

                {/* Main tagline with staggered text reveal */}
                <h3 className="flex flex-col text-xl font-bold leading-[1.2] tracking-tight text-white sm:text-2xl">
                  <span className="overflow-hidden">
                    <motion.span
                      className="block origin-left"
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
                    >
                      Strategy. Design.
                    </motion.span>
                  </span>
                  <span className="overflow-hidden">
                    <motion.span
                      className="block origin-left text-white/40"
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
                    >
                      Solution. Development.
                    </motion.span>
                  </span>
                </h3>

                {/* The "signature" underline */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.5 }}
                  className="mt-5 h-px w-full origin-left bg-gradient-to-r from-[#a3ff12] via-white/20 to-transparent"
                />
              </div>
            </HeroItem>
          </HeroStagger>

          {/* Middle: Massive Typography */}
          <div className="relative mb-12 mt-16 flex flex-1 flex-col justify-center sm:mt-24">
            <motion.div variants={passthrough}>
              <h1 className="text-[clamp(1.75rem,6vw,5.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] ">
                <MaskLine index={0}>Architecting your</MaskLine>

                <span className="flex items-center gap-4 lg:gap-8">
                  {/* Rotating asterisk */}
                  <motion.span
                    aria-hidden="true"
                    animate={reduce ? undefined : { rotate: 360 }}
                    transition={{
                      duration: 20,
                      ease: "linear",
                      repeat: Infinity,
                    }}
                    className="hidden sm:block"
                  >
                    <Asterisk
                      className="size-[clamp(2rem,5vw,5rem)] text-[#00e5ff]"
                      strokeWidth={3}
                    />
                  </motion.span>

                  {/* Gradient text */}
                  <MaskLine
                    index={1}
                    className="bg-gradient-to-b from-white via-white to-[#00e5ff] bg-clip-text text-transparent"
                  >
                    digital advantage.
                  </MaskLine>
                </span>
              </h1>
            </motion.div>
          </div>

          {/* Bottom Row: Description & Avatars */}
          <HeroStagger className="mt-auto flex w-full flex-col justify-between gap-12 md:flex-row md:items-end">
            {/* Description */}
            <HeroItem>
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                SRG Digi World sets up and customises Zoho and Salesforce, then
                builds the websites and integrations around them, so your sales,
                support and finance data live in one place.
              </p>
            </HeroItem>

            {/* Avatar Stack */}
          </HeroStagger>
        </div>

        {/* ---------- Absolute Scroll Arrow (Bottom Left) ---------- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: ready || reduce ? 1 : 0, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 right-6 sm:bottom-12 sm:right-10 lg:right-16"
        >
          <Link
            href="#services"
            aria-label="Scroll to services"
            className={`group relative flex size-20 flex-col items-center justify-center gap-1 rounded-full border border-white/20 text-white transition-all duration-300 hover:border-[#00e5ff] hover:bg-white/5 hover:shadow-[0_0_30px_-5px_rgba(0,229,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-28 sm:gap-2 lg:size-32 ${focusRing}`}
          >
            <motion.span
              animate={reduce ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-1"
            >
              <span className="text-xs font-medium uppercase tracking-widest sm:text-sm">
                Services
              </span>
              <ArrowDown
                aria-hidden="true"
                className="size-6 text-white/50 transition-colors duration-300 group-hover:text-[#00e5ff] sm:size-8 lg:size-9"
                strokeWidth={1.5}
              />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
