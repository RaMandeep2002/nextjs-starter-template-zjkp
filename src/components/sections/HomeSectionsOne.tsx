"use client";

import { useState, type ReactNode } from "react";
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
import { DriftBlob, StaggerGroup, StaggerItem } from "../Motions";

const EASE = [0.22, 1, 0.36, 1] as const;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

/* =====================================================================
   SECTION REVEAL
   Every section on the page rises, un-scales and fades in once as it
   enters the viewport. Only transform + opacity are animated (no filter)
   so sticky / fixed descendants keep working after the reveal finishes.
===================================================================== */
function Reveal({
  children,
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  delay?: number;
  from?: "up" | "left" | "right" | "zoom";
}) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;

  const hidden =
    from === "left"
      ? { opacity: 0, x: -80 }
      : from === "right"
        ? { opacity: 0, x: 80 }
        : from === "zoom"
          ? { opacity: 0, scale: 0.92 }
          : { opacity: 0, y: 70, scale: 0.97 };

  return (
    <motion.div
      initial={hidden}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      // "some" + negative bottom margin works for very tall sections too
      viewport={{ once: true, amount: "some", margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      style={{ transformOrigin: "50% 0%" }}
    >
      {children}
    </motion.div>
  );
}

/* =====================================================================
   TRUST STRIP
===================================================================== */
export function TrustStrip() {
  return (
    <Container className="relative">
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-slate-200 py-7 text-sm dark:border-slate-800">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="font-semibold text-slate-500"
        >
          Trusted by teams building what’s next
        </motion.span>
        <StaggerGroup className="flex flex-wrap gap-x-8 gap-y-3 font-display text-lg font-bold tracking-tight text-slate-400">
          {["ZOHO", "salesforce", "Next.js", "HubSpot"].map((name) => (
            <StaggerItem
              key={name}
              className="transition-colors duration-300 hover:text-slate-700 dark:hover:text-white"
            >
              {name}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Container>
  );
}

/* =====================================================================
   BRAND CAROUSEL
   Hierarchy:
     1. Heading  — eyebrow pill → headline → supporting copy → proof stats
     2. Row 1    — large partner cards (primary, slow, left)
     3. Row 2    — certification chips (secondary, faster, right)
===================================================================== */

type Brand = {
  name: string;
  src: string;
  tier: string;
  accent: string;
};

const brands: Brand[] = [
  {
    name: "Zoho",
    src: "/assets/img/zoho.svg",
    tier: "Advanced Partner",
    accent: "#E42527",
  },
  {
    name: "Salesforce",
    src: "/assets/img/salesforce-original.svg",
    tier: "Certified Experts",
    accent: "#00A1E0",
  },
];

/* Mirrors the credentials shown in CertificationSection. */
const credentials: { brand: Brand["name"]; label: string }[] = [
  { brand: "Zoho", label: "Advanced Partner" },
  { brand: "Salesforce", label: "Platform Administrator" },
  { brand: "Zoho", label: "AI Enabled Partner" },
  { brand: "Salesforce", label: "Platform Developer I" },
  { brand: "Zoho", label: "CRM Certified Administrator" },
  { brand: "Salesforce", label: "Platform Developer II" },
  { brand: "Zoho", label: "Creator Certified Developer" },
  { brand: "Salesforce", label: "Advanced Administrator" },
];

const brandByName = Object.fromEntries(brands.map((b) => [b.name, b])) as Record<
  string,
  Brand
>;

const CARD_W = 300;
const GAP = 20;

const headingGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const headingItem: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.15, ease: EASE },
  }),
};

function PartnerCard({ brand }: { brand: Brand }) {
  return (
    <li
      style={{ width: CARD_W, ["--accent" as string]: brand.accent }}
      className="group/card flex shrink-0 flex-col items-center px-4 py-6 text-center"
    >
      {/* Logo: soft greyscale at rest, full colour + lift on hover */}
      <div className="flex h-28 items-center justify-center">
        <Image
          src={brand.src}
          alt={`${brand.name} logo`}
          width={220}
          height={120}
          // style={{ width: "auto", height: "auto" }}
          className="max-h-[84px] object-contain opacity-80 transition-all duration-500 ease-out group-hover/card:-translate-y-1 group-hover/card:scale-105 group-hover/card:opacity-100 group-hover/card:grayscale-0"
        />
      </div>

      {/* Name + tier */}
      <p className="mt-5 text-lg font-bold tracking-tight text-slate-950 dark:text-white">
        {brand.name}
      </p>
      {/* <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
        <span className="size-1.5 rounded-full bg-[color:var(--accent)]" />
        {brand.tier}
      </p> */}

      {/* Accent line that grows on hover */}
      <span
        aria-hidden="true"
        className="mt-4 h-0.5 w-8 rounded-full bg-[color:var(--accent)] opacity-40 transition-all duration-500 ease-out group-hover/card:w-16 group-hover/card:opacity-100"
      />
    </li>
  );
}

function CredentialChip({ brand, label }: { brand: Brand; label: string }) {
  return (
    <li
      style={{ ["--accent" as string]: brand.accent }}
      className="flex shrink-0 items-center gap-3 rounded-full border border-slate-200/80 bg-white/70 py-2 pl-2 pr-5 backdrop-blur-sm transition-colors duration-300 hover:border-[color:var(--accent)]/50 dark:border-white/10 dark:bg-white/[0.04]"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white ring-1 ring-slate-200/80 dark:ring-white/10">
        <Image
          src={brand.src}
          alt=""
          width={40}
          height={20}
          style={{ width: "auto", height: "auto" }}
          className="max-h-4 object-contain"
        />
      </span>
      <span className="whitespace-nowrap text-sm font-semibold text-slate-700 dark:text-slate-200">
        <span className="text-slate-400 dark:text-slate-500">{brand.name} · </span>
        {label}
      </span>
    </li>
  );
}

/**
 * Seamless loop: two identical groups side by side, track moves -50%.
 * `repeat` makes each group wider than the viewport.
 */
function MarqueeRow({
  children,
  reverse = false,
  duration = 40,
  gap = GAP,
  label,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  gap?: number;
  label: string;
}) {
  return (
    <div
      aria-label={label}
      className="marquee-fade marquee-pause relative flex overflow-hidden py-3"
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        {[0, 1].map((g) => (
          <ul
            key={g}
            aria-hidden={g === 1}
            style={{ gap, paddingRight: gap }}
            className="flex shrink-0 items-center"
          >
            {children}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function BrandCarousel() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : "hidden";

  const partnerCards = Array.from({ length: 4 }).flatMap((_, r) =>
    brands.map((b) => <PartnerCard key={`${r}-${b.name}`} brand={b} />),
  );
  const chips = Array.from({ length: 2 }).flatMap((_, r) =>
    credentials.map((c, i) => (
      <CredentialChip key={`${r}-${i}`} brand={brandByName[c.brand]} label={c.label} />
    )),
  );

  return (
    <section aria-labelledby="partners-heading" className="px-3 sm:px-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#f7f6f2] py-20 dark:bg-[#090d18] sm:py-24 lg:py-28">
        {/* Background */}
        <motion.div
          aria-hidden="true"
          animate={reduce ? undefined : { x: [0, 40, -30, 0] }}
          transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-[#3F56F1]/15 blur-[120px]"
        />
        <DriftBlob className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-64 w-96 rounded-full bg-[#a3ff12]/10 blur-[120px] dark:bg-[#a3ff12]/5" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(15_23_42/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_23_42/0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)] dark:bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)]"
        />

        {/* 1. Heading */}
        <motion.div
          variants={headingGroup}
          initial={initial}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-14 max-w-3xl px-6 text-center lg:mb-16"
        >
          <motion.div variants={headingItem} className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#3F56F1] backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-[#a3ff12]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-current" />
              </span>
              Our partners
            </span>
          </motion.div>

          <motion.h2
            id="partners-heading"
            variants={headingItem}
            className="mt-6 font-display text-3xl font-black leading-[1.05] tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl lg:text-[3.5rem]"
          >
            Built on the platforms{" "}
            <span className="relative whitespace-nowrap text-[#3F56F1] dark:text-[#a3ff12]">
              businesses trust.
            </span>
          </motion.h2>

          <motion.p
            variants={headingItem}
            className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-500 dark:text-slate-400 sm:text-lg sm:leading-8"
          >
            Certified across Zoho and Salesforce, so every build follows official best
            practice from day one.
          </motion.p>

       
        </motion.div>

        {/* 2. Partner cards */}
        <motion.div
          custom={0}
          variants={rowVariants}
          initial={initial}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-[1280px]"
        >
          <MarqueeRow label="Platform partners" duration={45}>
            {partnerCards}
          </MarqueeRow>
        </motion.div>

        {/* 3. Certification chips */}
        {/* <motion.div
          custom={1}
          variants={rowVariants}
          initial={initial}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mt-4 max-w-[1280px]"
        >
          <MarqueeRow label="Certifications" duration={38} gap={12} reverse>
            {chips}
          </MarqueeRow>
        </motion.div> */}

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
            animation: marquee-left var(--marquee-duration, 40s) linear infinite;
            will-change: transform;
          }
          .marquee-reverse {
            animation-direction: reverse;
          }
          .marquee-pause:hover .marquee-track {
            animation-play-state: paused;
          }
          .marquee-fade {
            -webkit-mask-image: linear-gradient(
              to right,
              transparent,
              black 8%,
              black 92%,
              transparent
            );
            mask-image: linear-gradient(
              to right,
              transparent,
              black 8%,
              black 92%,
              transparent
            );
          }
          @media (prefers-reduced-motion: reduce) {
            .marquee-track {
              animation: none;
            }
          }
        `}</style>
      </div>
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
    <section
      aria-label="Frequently asked questions"
      className="px-3 py-4 sm:px-5"
    >
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#f7f6f2] py-20 dark:bg-[#090d18] sm:py-24 lg:py-32">
        <DriftBlob className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#3F56F1]/10 blur-3xl dark:bg-[#3F56F1]/20" />
        <DriftBlob className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[24rem] w-[24rem] rounded-full bg-[#a3ff12]/10 blur-[120px] dark:bg-[#a3ff12]/5" />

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
                                : {
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 20,
                                  }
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
                              transition={{
                                duration: 0.4,
                                ease: EASE,
                                delay: 0.05,
                              }}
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
    <div className="overflow-hidden">
      {/* Hero already runs its own splash-gated entrance */}
      <Hero />
      <Reveal>
        <BrandCarousel />
      </Reveal>
      <Reveal>
        <AboutSection />
      </Reveal>
      <Reveal from="left">
        <TextMarquee />
      </Reveal>
      <Reveal>
        <ServicesCarousel />
      </Reveal>
      <Reveal from="right">
        <TextMarquee
          items={[
            "Strategy",
            "Design",
            "Integrations",
            "Automation",
            "Analytics",
          ]}
          direction="left"
          variant="outline"
          speed={65}
          showStar={true}
          ariaLabel="Our capabilities"
        />
      </Reveal>
      <Reveal>
        <CertificationSection />
      </Reveal>
      <Reveal from="zoom">
        <StatsSection />
      </Reveal>
      {/* <Reveal from="left">
        <TextMarquee
          items={["Zoho", "Salesforce", "Web Development", "Custom Apps"]}
          direction="right"
          variant="outline"
          speed={65}
          showStar={true}
          ariaLabel="Our capabilities"
        />
      </Reveal> */}
      <Reveal>
        <TestimonialsMarquee />
      </Reveal>
      <Reveal from="zoom">
        <FinalCta />
      </Reveal>
    </div>
  );
}
