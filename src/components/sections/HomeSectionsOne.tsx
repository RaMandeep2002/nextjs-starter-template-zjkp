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
  /** Platform colour, used for the soft glow and the tier icon. */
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

function PartnerCard({ brand }: { brand: Brand }) {
  const held = credentialsFor(brand);
  const badges = held.filter((c) => c.isBadge);
  /* The tier is already the card's subtitle, so don't list it twice. */
  // const chips = held.filter((c) => c.label !== brand.tier);

  return (
    <Item as="li" className="h-full">
      <div className="group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-fg/15 hover:shadow-[0_24px_48px_-24px_rgba(10,20,60,0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7">
        {/* Soft glow in the platform's colour, brighter on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 -z-10 size-56 rounded-full opacity-[0.12] blur-3xl transition-opacity duration-500 group-hover:opacity-25 dark:opacity-20 dark:group-hover:opacity-35"
          style={{ backgroundColor: brand.accent }}
        />

        {/* Logo tile + credential count */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-16 min-w-20 items-center justify-center">
            <Image
              src={brand.src}
              alt={`${brand.name} logo`}
              width={120}
              height={48}
              style={{ height: 40, width: "auto" }}
            />
          </div>
          {/* <div className="text-right">
            <p className="text-4xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
              {held.length}
            </p>
            <p className="mt-1 text-xs text-fg-3">credentials</p>
          </div> */}
        </div>

        <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-fg">
          {brand.name}
        </h3>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-fg-2">
          <BadgeCheck
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            style={{ color: brand.accent }}
          />
          {brand.tier}
        </p>

        {/* The real badges, overlapping like an avatar stack */}
        {badges.length > 0 && (
          <div className="mt-6 flex -space-x-3" aria-hidden="true">
            {badges.map((c, i) => (
              <span
                key={c.label}
                className="relative grid size-12 place-items-center rounded-full bg-white shadow-sm ring-2 ring-sheet transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[calc(var(--i)*4px)] motion-reduce:transition-none"
                style={{ ["--i" as string]: i, zIndex: badges.length - i }}
              >
                <span className="relative size-9">
                  <Image src={c.image} alt="" fill sizes="36px" className="object-contain" />
                </span>
              </span>
            ))}
          </div>
        )}

        {/* Credentials as chips */}
        {/* <ul className="mt-6 flex flex-wrap gap-2">
          {chips.map((c) => (
            <li
              key={c.label}
              className="rounded-full border border-line bg-canvas/60 px-3 py-1 text-[13px] text-fg-2"
            >
              {c.label}
            </li>
          ))}
        </ul>

        <a
          href="#certifications"
          className={`mt-auto inline-flex items-center gap-1.5 self-start rounded pt-6 text-sm font-medium text-fg transition-colors hover:text-brand ${focusRing}`}
        >
          View certifications
          <ArrowUpRight
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </a> */}
      </div>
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
   PAGE
===================================================================== */
export default function HomePage() {
  return (
    // clip, not hidden: overflow-hidden would make this a scroll container
    // and break the pinned work showcase (position: sticky)
    <div className="overflow-x-clip">
      {/* The hero plays its own load animation. Every section after it
          rides in on the scroll (SectionFlow), and its headline, cards and
          photos then animate inside it. ` ` sections catch the scroll;
          the thin marquees between them do not. */}
      {/* Order tells one story: who trusts us, what we do, why trust us
          with it, what it achieved, the person behind it, then contact. */}
      <div data-  className="scroll-mt-(--banner-h)">
        <Hero />
      </div>
      {/* <SectionFlow>
        <IntroSection />
      </SectionFlow> */}

      {/* 1. Proof up front: the businesses we work with. The top margin
          keeps its spotlight clear of the hero photos. */}
      <SectionFlow   watermark="Clients" className="mt-16 lg:mt-24">
        <ClientLogos />
      </SectionFlow>

      {/* 2. What we do */}
      <SectionFlow   watermark="About">
        <AboutSection />
      </SectionFlow>
      {/* <SectionFlow>
        <VisionSection />
      </SectionFlow> */}
      <SectionFlow>
        <TextMarquee ariaLabel="What we work on" />
      </SectionFlow>
      <SectionFlow   watermark="Services">
        <ServicesCarousel />
      </SectionFlow>

      {/* 3. Why trust us with it: platforms, credentials, approach */}
      <SectionFlow   watermark="Partners">
        <BrandCarousel />
      </SectionFlow>
      <SectionFlow   watermark="Certified">
        <CertificationSection />
      </SectionFlow>
      <SectionFlow   watermark="Why us">
        <WhySection />
      </SectionFlow>

      {/* 4. Results: the work, the numbers, the clients' own words */}
      {/* Pinned while its projects scroll sideways, so no SectionFlow
          transform and no   point inside it */}
      <CaseStudiesPreview />
      {/* Shown, but the figures in siteConfig.stats are still marked
          UNVERIFIED there: confirm them before launch */}
      <SectionFlow   watermark="Impact">
        <StatsSection />
      </SectionFlow>
      {/* <SectionFlow>
        <TextMarquee
          items={["Sales", "Support", "Finance", "One record"]}
          ariaLabel="Sales, support and finance in one record"
        />
      </SectionFlow> */}
      <SectionFlow   watermark="Kind words">
        <TestimonialsMarquee />
      </SectionFlow>

      {/* 5. The person behind the company, then the conversation */}
      <SectionFlow   watermark="Founder">
        <FounderSection />
      </SectionFlow>
      <SectionFlow   watermark="Contact" className="scroll-mt-24">
        <FinalCta />
      </SectionFlow>
    </div>
  );
}
