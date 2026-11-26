"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { ServicesCarousel } from "../ui/ServicesCarousel";
import Hero from "./Hero";
import AboutSection from "./About";
import { CertificationSection } from "./CertificateSection";
import TestimonialsMarquee from "./testimonialsSection";
import { Container } from "../layout/layoutsection";
import FinalCta from "./FinalCTA";
import StatsSection from "./StatsSection";
import TextMarquee from "./TextMarquee";
import { DriftBlob, StaggerGroup, StaggerItem } from "../Motions";
import { h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Item, SectionFlow, Stagger } from "../ui/motion-kit";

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
   PARTNERS
   The two platforms, each with the credentials the team holds on it.
===================================================================== */

type Brand = {
  name: string;
  src: string;
  tier: string;
};

const brands: Brand[] = [
  { name: "Zoho", src: "/assets/img/zoho.svg", tier: "Advanced Partner" },
  {
    name: "Salesforce",
    src: "/assets/img/salesforce-original.svg",
    tier: "Certified experts",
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

function PartnerCard({ brand }: { brand: Brand }) {
  const held = credentials.filter((c) => c.brand === brand.name);

  return (
    <Item as="li" className="flex h-full flex-col rounded-2xl border border-line bg-sheet p-6">
      <div className="flex h-12 items-center">
        <Image
          src={brand.src}
          alt={`${brand.name} logo`}
          width={120}
          height={48}
          style={{ height: 40, width: "auto" }}
        />
      </div>
      <p className="mt-6 text-lg font-medium text-fg">{brand.name}</p>
      <p className="mt-1 text-sm text-fg-2">{brand.tier}</p>

      <ul className="mt-6 space-y-2 border-t border-line pt-4">
        {held.map((c) => (
          <li key={c.label} className="flex items-center gap-2 text-sm text-fg-2">
            <Check size={16} strokeWidth={1.5} className="shrink-0 text-fg-3" />
            {c.label}
          </li>
        ))}
      </ul>
    </Item>
  );
}

export function BrandCarousel() {
  return (
    <section aria-labelledby="partners-heading" className={sectionY}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20`}>
        <div>
          <Label>Our partners</Label>
          <Heading id="partners-heading" className={`mt-4 ${h2}`}>
            Built on the platforms businesses <Serif>trust</Serif>
          </Heading>
          <p className="mt-6 max-w-md text-lg leading-[30px] text-fg-2">
            Certified across Zoho and Salesforce, so every build follows
            official best practice from day one.
          </p>
        </div>

        <Stagger as="ul" className="grid gap-4 sm:grid-cols-2">
          {brands.map((b) => (
            <PartnerCard key={b.name} brand={b} />
          ))}
        </Stagger>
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
      {/* The hero plays its own load animation. Every section after it
          rides in on the scroll (SectionFlow), and its headline, cards and
          photos then animate inside it. */}
      <Hero />
      <SectionFlow>
        <BrandCarousel />
      </SectionFlow>
      <SectionFlow>
        <AboutSection />
      </SectionFlow>
      <SectionFlow>
        <TextMarquee ariaLabel="What we work on" />
      </SectionFlow>
      <SectionFlow>
        <ServicesCarousel />
      </SectionFlow>
      <SectionFlow>
        <TextMarquee
          items={["Strategy", "Design", "Integrations", "Automation", "Analytics", "Support"]}
          direction="right"
          ariaLabel="Our capabilities"
        />
      </SectionFlow>
      <SectionFlow>
        <CertificationSection />
      </SectionFlow>
      <SectionFlow>
        <StatsSection />
      </SectionFlow>
      <SectionFlow>
        <TextMarquee
          items={["Sales", "Support", "Finance", "One record"]}
          ariaLabel="Sales, support and finance in one record"
        />
      </SectionFlow>
      <SectionFlow>
        <TestimonialsMarquee />
      </SectionFlow>
      <SectionFlow>
        <FinalCta />
      </SectionFlow>
    </div>
  );
}
