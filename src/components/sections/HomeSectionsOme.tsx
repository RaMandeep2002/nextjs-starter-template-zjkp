"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Cloud,
  Code2,
  Globe2,
  Layers3,
  Settings,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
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
  // { name: "Brand 3", src: "/assets/img/brand/03.png" },
  // { name: "Brand 4", src: "/assets/img/brand/04.png" },
  // { name: "Brand 5", src: "/assets/img/brand/05.png" },
  // { name: "Brand 6", src: "/assets/img/brand/06.png" },
  // { name: "Brand 7", src: "/assets/img/brand/07.png" },
  // { name: "Brand 8", src: "/assets/img/brand/08.png" },
];

export function BrandCarousel() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-14 dark:bg-[#070a14] sm:py-16">
      {/* Soft edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-white to-transparent dark:from-[#070a14]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-white to-transparent dark:from-[#070a14]" />
      <Container>
        {" "}
        <div className="mx-auto max-w-7xl px-6">
          <h6
            // className="mb-10 text-center text-xs font-bold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400"
            className=" mb-10  text-2xl text-center  font-medium leading-9 tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            Partner
          </h6>
        </div>
        {/* Marquee track */}
        <div className="group relative flex overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-16 pr-16 group-hover:[animation-play-state:paused]">
            {[...brands, ...brands].map((brand, i) => (
              <div
                key={`${brand.name}-${i}`}
                className="group flex h-24 w-36 shrink-0 flex-col items-center justify-center gap-3"
              >
                {/* Logo Image - Greyscale that colors on hover */}
                <div className="relative flex h-12 w-full items-center justify-center opacity-50 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 dark:opacity-40 dark:group-hover:opacity-100">
                  <Image
                    src={brand.src}
                    alt={brand.name}
                    width={140}
                    height={60}
                    className="max-h-full w-auto object-contain"
                  />
                </div>

                {/* Brand Name - Positioned at the bottom */}
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 transition-colors group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white">
                  {brand.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Marquee animation — add to globals.css if not using Tailwind config */}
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

  return (
    <section className="relative overflow-hidden bg-slate-50/70 py-24 dark:bg-[#080b16]">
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
    </section>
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
