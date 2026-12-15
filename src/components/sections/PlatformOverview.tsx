import Image from "next/image";
import Link from "@/components/ui/Link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Headphones,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { ProcessStack } from "@/components/sections/ProcessStack";
import { HeroItem, HeroStagger } from "@/components/Motions";
import { ProductLogoCard } from "@/components/ui/ProductLogoCard";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollHighlightText } from "@/components/ui/ScrollHighlightText";
import {
  btnSecondary,
  focusRing,
  h2,
  Label,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import { siteConfig } from "@/data/site-config";
import { serviceBySlug, services } from "@/data/services";

/* Main landing page for a platform (Zoho, Salesforce): intro, product
   cards linking to /<platform>/<slug>, why us, process, featured services. */

export type Product = {
  id: string;
  title: string;
  desc: string;
  link: string;
  /** Falls back to the platform logo, paired with the product's icon. */
  logo?: string;
  darkLogo?: string;
};

export type PlatformOverviewProps = {
  platform: "Zoho" | "Salesforce";
  logo: string;
  /** Hero headline; wrap the key word in <Serif glow={false}>. */
  headline: ReactNode;
  /** Short credential shown next to the logo above the headline. */
  badge: string;
  /** Hero photo shown beside the copy. */
  heroImage: { src: string; alt: string };
  /** One or two sentences under the title. */
  tagline: string;
  /** Longer platform description, shown at the bottom of the hero. */
  intro: string;
  /** Optional external call to action next to "Talk to our team". */
  signup?: { label: string; href: string };
  featured: { title: string; text: string }[];
  /** Products shown after the ones from site-config. */
  moreProducts?: Product[];
};

/* Icons for products that have no logo of their own. Same ones as the
   services page. */
const productIcons: Record<string, LucideIcon> = {
  "sf-sales-cloud": TrendingUp,
  "sf-service-cloud": Headphones,
  "sf-marketing-cloud": Megaphone,
};

const whyUs =
  "We have expertise in implementing and customizing the platform to meet your specific business needs, along with our commitment to providing exceptional customer service and support.";

export function PlatformOverview({
  platform,
  logo,
  headline,
  heroImage,
  badge,
  tagline,
  intro,
  signup,
  featured,
  moreProducts = [],
}: PlatformOverviewProps) {
  const key = platform.toLowerCase();
  const products: Product[] = [
    ...siteConfig.services.filter((s) => s.category === key),
    ...moreProducts,
  ];
  const process = services.find((s) => s.category === platform)?.process ?? [];

  return (
    <div>
      {/* 1. HERO: copy on the left, one photo on the right */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <HeroStagger>
            <HeroItem>
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-sm text-fg-3"
              >
                <Link
                  href="/"
                  className={`rounded transition-colors duration-150 hover:text-fg ${focusRing}`}
                >
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link
                  href="/services"
                  className={`rounded transition-colors duration-150 hover:text-fg ${focusRing}`}
                >
                  Services
                </Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="text-fg-2">
                  {platform}
                </span>
              </nav>
            </HeroItem>

            <HeroItem>
              <p className="mt-10 flex items-center gap-3 text-sm font-medium text-fg-2">
                <Image
                  src={logo}
                  alt={`${platform} logo`}
                  width={72}
                  height={28}
                  className="h-6 w-auto object-contain"
                />
                <span aria-hidden="true" className="h-4 w-px bg-line" />
                {badge}
              </p>
            </HeroItem>

            <HeroItem>
              <h1 className="mt-5 text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4rem]">
                {headline}
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-[30px] text-fg-2">
                {tagline}
              </p>
            </HeroItem>

            <HeroItem>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.175rem] transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${focusRing}`}
                >
                  {/* Text pill */}
                  <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
                    Talk to our team
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-[calc(100%-3rem)] grid size-12 place-items-center overflow-hidden rounded-full bg-amber-300 text-neutral-900 transition-[left,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:left-0 group-hover/cta:bg-amber-400 group-focus-visible/cta:left-0 motion-reduce:transition-none"
                  >
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.75}
                      className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-6 group-hover/cta:-translate-y-6 motion-reduce:transition-none"
                    />
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.75}
                      className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0 group-hover/cta:translate-y-0 motion-reduce:transition-none"
                    />
                  </span>
                </Link>
                {signup ? (
                  <a
                    href={signup.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btnSecondary}
                  >
                    {signup.label}
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </a>
                ) : (
                  <a href="#products" className={btnSecondary}>
                    Browse products
                  </a>
                )}
              </div>
            </HeroItem>
          </HeroStagger>

          <HeroStagger>
            <HeroItem>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-raised sm:aspect-[5/4]">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 34rem, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0"
                />
                {/* The products this page covers, as quiet tags on the photo */}
                <ul className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 sm:inset-x-6 sm:bottom-6">
                  {products.map((p) => (
                    <li
                      key={p.id}
                      className="flex h-8 items-center rounded-full bg-white/15 px-3 text-sm font-medium text-white backdrop-blur-md"
                    >
                      {p.title}
                    </li>
                  ))}
                </ul>
              </div>
            </HeroItem>
          </HeroStagger>
        </div>
      </section>

      {/* 1b. ABOUT: full-width statement that lights up as it scrolls */}
      <section className={sectionY}>
        <div className={wrap}>
          <ScrollHighlightText
            text={intro}
            className="text-pretty text-xl font-medium leading-[1.45] tracking-[-0.01em] text-fg sm:text-2xl lg:text-[1.75rem] lg:leading-[1.45]"
          />
        </div>
      </section>

      {/* 2. PRODUCTS */}
      <Reveal>
        <section id="products" className={`scroll-mt-24 ${sectionY}`}>
          <div className={wrap}>
            <Label>{platform} products</Label>
            <h2 className={`mt-4 ${h2}`}>
              What we <Serif>implement</Serif>
            </h2>

            <ul
              className={`mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:gap-6 ${
                products.length % 3 === 0 ? "lg:grid-cols-3" : "xl:grid-cols-4"
              }`}
            >
              {products.map((p, i) => (
                <li key={p.id}>
                  <ProductLogoCard
                    delay={0.15 + (i % 4) * 0.12}
                    product={{
                      ...p,
                      logo: p.logo ?? logo,
                      icon: p.logo ? undefined : productIcons[p.id],
                      // The slug is the last part of the link
                      eyebrow: serviceBySlug[p.link.split("/").pop() ?? ""]?.eyebrow,
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* 3. WHY CHOOSE US */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div
            className={`${wrap} grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}
          >
            <div>
              <Label>Why choose us</Label>
              <h2 className={`mt-4 ${h2}`}>
                Built around <Serif>your</Serif> business
              </h2>
            </div>
            <p className="self-end text-xl leading-[32px] text-fg-2">{whyUs}</p>
          </div>
        </section>
      </Reveal>

      {/* 4. OUR PROCESS */}
      {process.length > 0 && (
        <Reveal>
          <section className={`border-t border-line ${sectionY}`}>
            <div className={wrap}>
              <ProcessStack
                heading={
                  <>
                    How we <Serif glow={false}>work</Serif>
                  </>
                }
                description={`Every ${platform} project follows the same path, from the first conversation to a system your team uses every day.`}
                steps={process}
              />
            </div>
          </section>
        </Reveal>
      )}

      {/* 5. FEATURED SERVICES */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <Label>Featured services</Label>
            <h2 className={`mt-4 ${h2}`}>
              From first call to <Serif glow={false}>go-live</Serif>
            </h2>
            <FeaturedServices items={featured} />
          </div>
        </section>
      </Reveal>

      {/* 6. FINAL CTA */}
      <FinalCta />
    </div>
  );
}
