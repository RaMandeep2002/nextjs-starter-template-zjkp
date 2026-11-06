"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import Image from "next/image";
import { ServicesCarousel } from "../ui/ServicesCarousel";
import Hero from "./Hero";
import AboutSection from "./About";
import { CertificationSection } from "./CertificateSection";
import TestimonialsMarquee from "./testimonialsSection";
import { Container } from "../layout/layoutsection";
import FinalCta from "./FinalCTA";
import TextMarquee from "./TextMarquee";
import StatsSection from "./StatsSection";

export function TrustStrip() {
  return (
    <Container className="relative">
      {" "}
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
import { useReducedMotion, type Variants } from "framer-motion";

const brands = [
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
};

const trackVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE, delay: 0.15 },
  },
};

export function BrandCarousel() {
  const reduce = useReducedMotion();

  const safe = (v: Variants): Variants =>
    reduce ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : v;

  return (
    <section className="relative w-full overflow-hidden bg-white py-14 dark:bg-[#070a14] sm:py-16 mt-8">
      {/* Animated soft edge fades (scale in horizontally on enter) */}
      {/* <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: EASE }}
        style={{ transformOrigin: "left" }}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-white to-transparent dark:from-[#070a14]"
      />
      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: EASE }}
        style={{ transformOrigin: "right" }}
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-white to-transparent dark:from-[#070a14]"
      /> */}

      <Container>
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={safe(headingVariants)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-12 flex flex-col items-center text-center"
          >
            {/* Eyebrow pill */}
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/60 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-[#a3ff12]">
              <span className="size-1.5 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]" />
              Trusted by teams
            </span> */}

            {/* Main heading */}
            <h2 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
              Our{" "}
              <span className="bg-gradient-to-r from-[#3F56F1] to-[#7c5cff] bg-clip-text text-transparent dark:from-[#a3ff12] dark:to-[#7c5cff]">
                Partners
              </span>
            </h2>

            {/* Supporting line */}
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-neutral-400 sm:text-lg">
              The brands and platforms we build with — and the results we create
              together.
            </p>

            {/* Animated accent underline */}
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 h-[2px] w-16 origin-left rounded-full bg-gradient-to-r from-[#3F56F1] to-transparent dark:from-[#a3ff12]"
            />
          </motion.div>
        </div>

        {/* Marquee track — fade+rise on enter */}
        <motion.div
          variants={safe(trackVariants)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="group relative flex overflow-hidden"
        >
          <div className="flex w-max animate-marquee items-center gap-16 pr-16 group-hover:[animation-play-state:paused]">
            {[...brands, ...brands].map((brand, i) => (
              <motion.div
                key={`${brand.name}-${i}`}
                whileHover={
                  reduce
                    ? {}
                    : {
                        y: -6,
                        scale: 1.06,
                        rotateX: 6,
                        rotateY: -6,
                        transition: {
                          type: "spring",
                          stiffness: 300,
                          damping: 18,
                        },
                      }
                }
                style={{ transformPerspective: 700 }}
                className="group/tile relative flex h-24 w-46 shrink-0 flex-col items-center justify-center gap-3"
              >
                {/* Logo — greyscale → color, plus subtle spring scale on hover */}
                <motion.div
                  className="relative flex h-12 w-full items-center justify-center opacity-50 grayscale transition-[opacity,filter] duration-300 group-hover/tile:opacity-100 group-hover/tile:grayscale-0 dark:opacity-40 dark:group-hover/tile:opacity-100"
                  whileHover={reduce ? {} : { scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  <Image
                    src={brand.src}
                    alt={brand.name}
                    width={140}
                    height={60}
                    className="max-h-full w-auto object-contain"
                  />

                  {/* Shine sweep — only visible on hover */}
                  {!reduce && (
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <motion.span
                        className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/30"
                        initial={{ x: "-150%" }}
                        whileHover={{ x: "250%" }}
                        transition={{ duration: 0.8, ease: EASE }}
                      />
                    </motion.span>
                  )}
                </motion.div>

                {/* Brand name — darkens + turns blue on hover */}
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 transition-colors duration-300 group-hover/tile:text-blue-700 dark:text-slate-400 dark:group-hover/tile:text-[#a3ff12]">
                  {brand.name}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        :global(.animate-marquee) {
          animation: marquee 40s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  );
}
export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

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

  const sectionRef = useRef<HTMLDivElement>(null);

  // Track whether we're on a mobile viewport.
  // Starts as `null` so we can distinguish "not yet measured"
  // from "measured and it's mobile".
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");

    const update = () => setIsMobile(mq.matches);
    update(); // set on first render

    // Re-evaluate on breakpoint cross (e.g. rotating device, resizing)
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Hooks must run unconditionally, so always call them.
  // But we neutralize the values when on mobile.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  // On mobile → constant 1 (no scaling). Otherwise → the animated values.
  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? [1, 1, 1] : [0.85, 1, 0.85],
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    isMobile ? [1, 1, 1, 1] : [0.6, 1, 1, 0.6],
  );

  const borderRadius = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? ["2.5rem", "2.5rem", "2.5rem"] : ["3.5rem", "2.5rem", "3.5rem"],
  );

  // While we don't yet know the viewport (SSR / first paint),
  // render with no animation to avoid a flash on mobile.
  const shouldAnimate = isMobile === false;
  return (
    <div ref={sectionRef} className="relative">
      <motion.section
        style={
          shouldAnimate
            ? { scale, opacity, borderRadius }
            : { borderRadius: "2.5rem" }
        }
        className="relative overflow-hidden bg-slate-50/70 py-24 dark:bg-[#080b16]"
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              // centered
              eyebrow="Frequently Asked Questions"
              title="Everything you need to know about partnering with us."
              text="Have a specific challenge? Here are answers to the most common questions leaders ask before kicking off an engagement."
            />

            <div className="mt-12 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-sm transition-all dark:border-white/[0.08] dark:bg-[#0c1022]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-neutral-900 transition hover:text-[#16068f] dark:text-neutral-100 dark:hover:text-[#a3ff12] sm:text-base"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className={`ml-4 shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "rotate-180 text-[#16068f] dark:text-[#a3ff12]"
                            : "text-neutral-400"
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="border-t border-black/[0.05] p-5 pt-3 text-xs leading-relaxed text-neutral-600 dark:border-white/[0.06] dark:text-neutral-400 sm:text-sm">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </motion.section>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-[#08101d]">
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
