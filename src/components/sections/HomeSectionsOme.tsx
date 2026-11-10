"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { ServicesCarousel } from "../ui/ServicesCarousel";
import Hero from "./Hero";
import AboutSection from "./About";
import { CertificationSection } from "./CertificateSection";
import TestimonialsMarquee from "./testimonialsSection";
import { Container } from "../layout/layoutsection";
import FinalCta from "./FinalCTA";
import TextMarquee from "./TextMarquee";
import StatsSection from "./StatsSection";
import { ScrollProgress, StaggerGroup, StaggerItem } from "../Motions";

const EASE = [0.22, 1, 0.36, 1] as const;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

/* =====================================================================
   TRUST STRIP
===================================================================== */
export function TrustStrip() {
  return (
    <Container className="relative">
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-slate-200 py-7 text-sm dark:border-slate-800">
        <span className="font-semibold text-slate-500">
          Trusted by teams building what’s next
        </span>
        <div className="flex flex-wrap gap-x-8 gap-y-3 font-display text-lg font-bold tracking-tight text-slate-400">
          <span>ZOHO</span>
          <span>salesforce</span>
          <span>Next.js</span>
          <span>HubSpot</span>
        </div>
      </div>
    </Container>
  );
}

/* =====================================================================
   BRAND CAROUSEL (infinite marquee)
===================================================================== */
const brands = [
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
];

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const trackVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, delay: 0.2, ease: EASE } },
};

function LogoCard({ brand }: { brand: { name: string; src: string } }) {
  return (
    <li className="group/tile flex h-28 w-52 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3F56F1]/40 hover:shadow-xl hover:shadow-[#3F56F1]/10 dark:border-white/10 dark:bg-white/95 dark:hover:border-[#a3ff12]/50 dark:hover:shadow-[#a3ff12]/10">
      <div className="relative flex h-12 w-full items-center justify-center opacity-60 grayscale transition-[opacity,filter,transform] duration-300 group-hover/tile:scale-105 group-hover/tile:opacity-100 group-hover/tile:grayscale-0">
        <Image
          src={brand.src}
          alt={brand.name}
          width={140}
          height={60}
          className="max-h-full w-auto object-contain"
        />
      </div>
      <p className="text-xs font-semibold text-slate-500 transition-colors duration-300 group-hover/tile:text-[#3F56F1]">
        {brand.name}
      </p>
    </li>
  );
}

/**
 * Seamless loop: two identical groups side by side, track moves -50%.
 * (The old version used an odd number of copies, so the -50% jump landed
 *  mid-pattern and the loop visibly snapped.)
 */
function MarqueeRow({
  items,
  reverse = false,
  duration = 45,
}: {
  items: typeof brands;
  reverse?: boolean;
  duration?: number;
}) {
  const group = Array.from({ length: 6 }).flatMap(() => items);

  return (
    <div
      className="relative flex overflow-hidden"
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div
        className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}
      >
        {[0, 1].map((g) => (
          <ul
            key={g}
            aria-hidden={g === 1}
            className="flex shrink-0 items-center gap-5 pr-5"
          >
            {group.map((b, i) => (
              <LogoCard key={`${g}-${b.name}-${i}`} brand={b} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function BrandCarousel() {
  const reduce = useReducedMotion();
  const safe = (v: Variants): Variants =>
    reduce ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : v;

  return (
    <section aria-labelledby="partners-heading" className="px-3 py-4 sm:px-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#f7f6f2] py-20 dark:bg-[#090d18] sm:py-24">
        <motion.div
          aria-hidden="true"
          animate={reduce ? undefined : { x: [0, 40, -30, 0] }}
          transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-[#3F56F1]/15 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-64 w-96 rounded-full bg-[#a3ff12]/10 blur-[120px] dark:bg-[#a3ff12]/5"
        />

        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={safe(headingVariants)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-14"
          >
            <SectionHeading
              eyebrow="Our partners"
              title="Trusted by the brands and platforms we build with."
              text="The teams we partner with, and the results we create together."
              align="center"
            />
          </motion.div>
        </div>

        <motion.div
          variants={safe(trackVariants)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="marquee-fade marquee-pause"
        >
          <MarqueeRow items={brands} duration={45} />
        </motion.div>

        <style jsx global>{`
          @keyframes marquee-left {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .marquee-track {
            animation: marquee-left var(--marquee-duration, 45s) linear infinite;
            will-change: transform;
          }
          .marquee-reverse {
            animation-direction: reverse;
          }
          .marquee-pause:hover .marquee-track {
            animation-play-state: paused;
          }
          .marquee-fade {
            -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
            mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
          }
          @media (prefers-reduced-motion: reduce) {
            .marquee-track { animation: none; }
          }
        `}</style>
      </div>

      <span id="partners-heading" className="sr-only">
        Our partners
      </span>
    </section>
  );
}

/* =====================================================================
   FAQ (animated accordion)
===================================================================== */
const faqs = [
  {
    q: "How quickly can SRG Digi World begin our implementation or custom build?",
    a: "Typically within 5 to 7 business days following our initial discovery call and scope alignment. We dedicate a senior architect and engineering pod from day one so there is no handoff lag.",
  },
  {
    q: "We have messy legacy data in spreadsheets or old CRMs. Can you clean and migrate it?",
    a: "Yes. Data hygiene and migration are core to our service. We build custom extraction, deduplication, and transformation scripts to ensure clean, structured imports into Zoho or Salesforce with zero data loss.",
  },
  {
    q: "Are your developers certified in Zoho and Salesforce?",
    a: "Yes, our team holds active certifications in Salesforce (Administrator, Platform Developer I & II, CPQ Specialist) and Zoho (Advanced Partner & Implementation Specialist), ensuring compliance with official best practices.",
  },
  {
    q: "What happens after our project launches? Do you provide ongoing maintenance?",
    a: "We offer tailored SLA support packages including 24/7 emergency error monitoring, ongoing feature additions, periodic schema optimizations, and quarterly workflow audits.",
  },
  {
    q: "Can you build custom web applications that integrate bi-directionally with our CRM?",
    a: "Absolutely. We specialize in building Next.js web applications, client portals, and e-commerce storefronts that communicate in real-time with your CRM and backend databases via secure REST APIs and webhooks.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section aria-label="Frequently asked questions" className="px-3 py-4 sm:px-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#f7f6f2] py-20 dark:bg-[#090d18] sm:py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#3F56F1]/10 blur-3xl dark:bg-[#3F56F1]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[24rem] w-[24rem] rounded-full bg-[#a3ff12]/10 blur-[120px] dark:bg-[#a3ff12]/5"
        />

        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            {/* Left: sticky heading */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="lg:sticky lg:top-28 lg:self-start"
            >
              <SectionHeading
                eyebrow="Frequently Asked Questions"
                title="Everything you need to know about partnering with us."
                text="Have a specific challenge? Here are answers to the most common questions leaders ask before kicking off an engagement."
              />

              <Link
                href="/contact"
                className={`group mt-8 inline-flex items-center gap-2 rounded-full text-sm font-bold text-[#3F56F1] dark:text-[#a3ff12] ${focusRing}`}
              >
                Still have questions? Talk to us
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            {/* Right: accordion */}
            <StaggerGroup className="space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                const buttonId = `faq-button-${idx}`;
                const panelId = `faq-panel-${idx}`;

                return (
                  <StaggerItem key={faq.q}>
                    <div
                      className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
                        isOpen
                          ? "border-[#3F56F1]/40 bg-white shadow-xl shadow-[#3F56F1]/5 dark:border-[#a3ff12]/40 dark:bg-[#0c1022] dark:shadow-none"
                          : "border-black/5 bg-white/70 hover:border-black/10 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20"
                      }`}
                    >
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          onClick={() => setOpenIdx(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className={`group flex w-full items-center gap-4 p-5 text-left sm:gap-6 sm:p-6 ${focusRing}`}
                        >
                          <span
                            className={`text-sm font-bold tabular-nums transition-colors duration-300 ${
                              isOpen
                                ? "text-[#3F56F1] dark:text-[#a3ff12]"
                                : "text-slate-400"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>

                          <span className="flex-1 text-base font-bold text-slate-950 transition-transform duration-300 group-hover:translate-x-1 dark:text-white sm:text-lg">
                            {faq.q}
                          </span>

                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={
                              reduce
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 300, damping: 20 }
                            }
                            className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                              isOpen
                                ? "border-transparent bg-[#3F56F1] text-white dark:bg-[#a3ff12] dark:text-slate-950"
                                : "border-slate-300 text-slate-500 dark:border-white/15 dark:text-slate-400"
                            }`}
                          >
                            <Plus size={18} />
                          </motion.span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: reduce ? 0 : 0.4,
                              ease: EASE,
                            }}
                            className="overflow-hidden"
                          >
                            <motion.p
                              initial={reduce ? false : { y: -8 }}
                              animate={{ y: 0 }}
                              transition={{ duration: 0.4, ease: EASE, delay: 0.05 }}
                              className="border-t border-black/5 px-5 pb-6 pt-4 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:text-neutral-400 sm:px-6 sm:pl-[4.5rem] sm:pr-20 sm:text-base"
                            >
                              {faq.a}
                            </motion.p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </Container>
      </div>
    </section>
  );
}

/* =====================================================================
   PAGE
===================================================================== */
export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-[#08101d]">
      <ScrollProgress />
      <Hero />
      <BrandCarousel />
      <AboutSection />
      <TextMarquee />
      <ServicesCarousel />
      <CertificationSection />
      <StatsSection />
      <TestimonialsMarquee />
      <FinalCta />
    </main>
  );
}