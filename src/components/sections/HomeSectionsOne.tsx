"use client";

import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import Hero from "./Hero";
import AboutSection from "./About";
// import IntroSection from "./IntroSection";
import WhySection from "./WhySection";
import CaseStudiesPreview from "./CaseStudiesPreview";
import FounderSection from "./FounderSection";
import ClientLogos from "./ClientLogos";
// import VisionSection from "./VisionSection";
import {
  CertificationSection,
  featuredCerts,
  otherCerts,
  type CertBrand,
} from "./CertificateSection";
import TestimonialsMarquee from "./testimonialsSection";
import { ServicesCarousel } from "../ui/ServicesCarousel";
import FinalCta from "./FinalCTA";
import StatsSection from "./StatsSection";
import TextMarquee from "./TextMarquee";
import { h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Item, SectionFlow, Stagger } from "../ui/motion-kit";

/* =====================================================================
   PARTNERS
   The two platforms, each with the credentials the team holds on it.
===================================================================== */

type Brand = {
  id: CertBrand;
  name: string;
  src: string;
  tier: string;
  /** Platform colour, used for the tier icon. */
  accent: string;
};

const brands: Brand[] = [
  {
    id: "zoho",
    name: "Zoho",
    src: "/assets/img/zoho.svg",
    tier: "Authorized Partner",
    accent: "#E42527",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    src: "/assets/img/salesforce-original.svg",
    tier: "Certified experts",
    accent: "#00A1E0",
  },
];

/* Read from the same list as CertificationSection, so the two never drift.
   "Zoho CRM" + "Certified Administrator" reads as "CRM Certified Administrator". */
const allCerts = [...featuredCerts, ...otherCerts];

function credentialsFor(brand: Brand) {
  return allCerts
    .filter((c) => c.brand === brand.id)
    .map((c) => {
      const product = c.title.replace(brand.name, "").trim();
      return {
        label: product ? `${product} ${c.subtitle}` : c.subtitle,
        image: c.image,
        /* Wide product wordmarks (they carry a darkImage) don't fit a round
           badge plate, so only true badges go in the badge row. */
        isBadge: !c.darkImage,
      };
    });
}

/* Two tiles of different weight, like a bento row: Zoho, the main
   partnership, on a wide deep-navy tile; Salesforce on a narrower light
   one. Each reads top to bottom: logo plate and a mono index, then the
   badges, the name and the tier. On hover the badges fan out a little. */
function PartnerCard({
  brand,
  index,
  tone,
  className = "",
}: {
  brand: Brand;
  index: number;
  tone: "dark" | "light";
  className?: string;
}) {
  const badges = credentialsFor(brand).filter((c) => c.isBadge);
  const dark = tone === "dark";

  return (
    <Item as="li" className={`h-full ${className}`}>
      <div
        className={`group flex h-full min-h-[280px] flex-col rounded-[28px] p-7 transition-[border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-8 lg:min-h-[320px] ${
          dark
            ? "border border-transparent bg-[#0c1230] text-white hover:border-white/20 dark:border-white/10"
            : "border border-line bg-raised text-fg hover:border-fg/20 dark:bg-sheet"
        }`}
      >
        {/* Logo plate + index */}
        <div className="flex items-start justify-between gap-4">
          {/* bg-[#fff], not bg-white: globals.css turns bg-white navy in dark mode */}
          <span className="grid h-14 place-items-center rounded-2xl bg-[#fff] px-4">
            <Image
              src={brand.src}
              alt={`${brand.name} logo`}
              width={120}
              height={48}
              style={{ height: 30, width: "auto" }}
            />
          </span>
          <span
            className={`font-mono text-xs tabular-nums ${dark ? "text-white/50" : "text-fg-3"}`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-auto pt-10">
          {/* The real badges, overlapping like an avatar stack */}
          {badges.length > 0 && (
            <div className="flex -space-x-3" aria-hidden="true">
              {badges.map((c, i) => (
                <span
                  key={c.label}
                  className={`relative grid size-12 place-items-center rounded-full bg-[#fff] ring-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[calc(var(--i)*6px)] motion-reduce:transition-none ${
                    dark ? "ring-[#0c1230]" : "ring-raised dark:ring-sheet"
                  }`}
                  style={{ ["--i" as string]: i, zIndex: badges.length - i }}
                >
                  <span className="relative size-9">
                    <Image src={c.image} alt="" fill sizes="36px" className="object-contain" />
                  </span>
                </span>
              ))}
            </div>
          )}

          <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] md:text-[2rem]">
            {brand.name}
          </h3>
          <p
            className={`mt-2 inline-flex items-center gap-1.5 text-[15px] ${dark ? "text-white/70" : "text-fg-2"}`}
          >
            <BadgeCheck
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              style={{ color: brand.accent }}
            />
            {brand.tier}
          </p>
        </div>
      </div>
    </Item>
  );
}

export function BrandCarousel({ index }: { index?: string } = {}) {
  return (
    <section aria-labelledby="partners-heading" className={sectionY}>
      <div className={wrap}>
        {/* Heading left, intro right, on one baseline */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Label index={index}>Our partners</Label>
            <Heading id="partners-heading" className={`mt-6 max-w-4xl ${h2}`}>
              Built on the platforms businesses <Serif>trust</Serif>
            </Heading>
          </div>
          <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:col-span-4">
            Certified across Zoho and Salesforce, so every build follows
            official best practice from day one.
          </p>
        </div>

        <Stagger as="ul" className="mt-14 grid gap-3 md:grid-cols-12 md:gap-4 lg:mt-20">
          {brands.map((b, i) => (
            <PartnerCard
              key={b.name}
              brand={b}
              index={i}
              tone={i === 0 ? "dark" : "light"}
              className={i === 0 ? "md:col-span-7" : "md:col-span-5"}
            />
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* =====================================================================
   PAGE
===================================================================== */
export default function HomePage() {
  return (
    // clip, not hidden: overflow-hidden would make this a scroll container
    // and break the pinned work showcase (position: sticky)
    <div className="overflow-x-clip">
      {/* The hero plays its own load animation. Every section after it
          rides in on the scroll (SectionFlow), and its headline, cards and
          photos then animate inside it. */}
      {/* Order tells one story: who trusts us, what we do, why trust us
          with it, what it achieved, the person behind it, then contact.
          Each section's label carries its number in this order (01-10). */}
      <div className="scroll-mt-(--banner-h)">
        <Hero />
      </div>
      {/* <SectionFlow>
        <IntroSection />
      </SectionFlow> */}

      {/* 1. Proof up front: the businesses we work with. The top margin
          keeps its spotlight clear of the hero photos. */}
      <SectionFlow watermark="Clients" className="mt-16 lg:mt-24">
        <ClientLogos index="01" />
      </SectionFlow>

      {/* 2. What we do */}
      <SectionFlow watermark="About">
        <AboutSection index="02" />
      </SectionFlow>
      {/* <SectionFlow>
        <VisionSection />
      </SectionFlow> */}
      <SectionFlow>
        <TextMarquee ariaLabel="What we work on" />
      </SectionFlow>
      <SectionFlow watermark="Services">
        <ServicesCarousel index="03" />
      </SectionFlow>

      {/* 3. Why trust us with it: platforms, credentials, approach */}
      <SectionFlow watermark="Partners">
        <BrandCarousel index="04" />
      </SectionFlow>
      <SectionFlow watermark="Certified">
        <CertificationSection index="05" />
      </SectionFlow>
      <SectionFlow watermark="Why us">
        <WhySection index="06" />
      </SectionFlow>

      {/* 4. Results: the work, the numbers, the clients' own words */}
      {/* Pinned while its projects scroll sideways, so no SectionFlow
          transform inside it */}
      <CaseStudiesPreview index="07" />
      {/* Shown, but the figures in siteConfig.stats are still marked
          UNVERIFIED there: confirm them before launch */}
      <SectionFlow watermark="Impact">
        <StatsSection index="08" />
      </SectionFlow>
      {/* <SectionFlow>
        <TextMarquee
          items={["Sales", "Support", "Finance", "One record"]}
          ariaLabel="Sales, support and finance in one record"
        />
      </SectionFlow> */}
      <SectionFlow watermark="Kind words">
        <TestimonialsMarquee index="09" />
      </SectionFlow>

      {/* 5. The person behind the company, then the conversation */}
      <SectionFlow watermark="Founder">
        <FounderSection index="10" />
      </SectionFlow>
      <SectionFlow watermark="Contact" className="scroll-mt-24">
        <FinalCta />
      </SectionFlow>
    </div>
  );
}
