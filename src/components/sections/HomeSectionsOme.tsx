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
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
];
const EASE = [0.22, 1, 0.36, 1] as const;
 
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
    <li className="group/tile flex h-28 w-52 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#3F56F1]/40 hover:shadow-xl hover:shadow-[#3F56F1]/10 dark:border-white/10 dark:hover:border-[#a3ff12]/50 dark:hover:shadow-[#a3ff12]/10">
      <div className="relative flex h-12 w-full items-center justify-center opacity-60 grayscale transition-[opacity,filter] duration-300 group-hover/tile:opacity-100 group-hover/tile:grayscale-0">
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
 
function MarqueeRow({
  items,
  reverse = false,
  duration = 45,
}: {
  items: typeof brands;
  reverse?: boolean;
  duration?: number;
}) {
  return (
    <div
      className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div
        className={`marquee-track flex w-max items-center gap-5 pr-5 group-hover:[animation-play-state:paused] ${
          reverse ? "marquee-reverse" : ""
        }`}
      >
        <ul className="flex items-center gap-5">
          {items.map((b) => (
            <LogoCard key={b.name} brand={b} />
          ))}
        </ul>
      </div>
    </div>
  );
}
 
export function BrandCarousel() {
  const reduce = useReducedMotion();
  const safe = (v: Variants): Variants =>
    reduce ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : v;
 
  // Two rows moving in opposite directions; split the list so they differ.
  const half = Math.ceil(brands.length / 2);
  const rowOne = brands.length > 6 ? brands.slice(0, half) : brands;
 
  return (
    <section
      aria-labelledby="partners-heading"
      className="relative isolate mt-8 w-full overflow-hidden bg-slate-50 py-16 dark:bg-[#070a14] sm:py-24"
    >
      {/* Soft background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-[#3F56F1]/10 blur-3xl dark:bg-[#3F56F1]/15"
      />
 
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={safe(headingVariants)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-14 flex max-w-2xl flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-[#a3ff12]">
            <span className="size-1.5 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]" />
            {brands.length > 0 ? `${brands.length}+ partners` : "Our partners"}
          </span>
 
          <h2
            id="partners-heading"
            className="mt-6 text-3xl font-bold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-4xl lg:text-5xl"
          >
            Trusted by the brands and platforms we build with.
          </h2>
 
          <p className="mt-5 text-base leading-7 text-slate-600 dark:text-neutral-400 sm:text-lg">
            The teams we partner with, and the results we create together.
          </p>
        </motion.div>
      </div>
 
      <motion.div
        variants={safe(trackVariants)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-5"
      >
        <MarqueeRow items={rowOne} duration={45} />
        {/* <MarqueeRow items={rowTwo} reverse duration={55} /> */}
      </motion.div>
 
      <style jsx global>{`
        @keyframes marquee-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .marquee-track {
          animation: marquee-left var(--marquee-duration, 45s) linear infinite;
          will-change: transform;
        }
        .marquee-reverse {
          animation-direction: reverse;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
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
