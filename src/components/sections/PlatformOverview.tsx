import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Code2, Compass, Plug, Rocket } from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import { HeroItem, HeroStagger } from "@/components/Motions";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollHighlightText } from "@/components/ui/ScrollHighlightText";
import {
  btnPrimary,
  btnSecondary,
  focusRing,
  h2,
  Label,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import { siteConfig } from "@/data/site-config";
import { services } from "@/data/services";

/* Main landing page for a platform (Zoho, Salesforce): intro, product
   cards linking to /<platform>/<slug>, why us, process, featured services. */

export type PlatformOverviewProps = {
  platform: "Zoho" | "Salesforce";
  logo: string;
  /** One or two sentences under the title. */
  tagline: string;
  /** Longer platform description, shown at the bottom of the hero. */
  intro: string;
  /** Optional external call to action next to "Talk to our team". */
  signup?: { label: string; href: string };
  featured: { title: string; text: string }[];
};

const featuredIcons: LucideIcon[] = [Compass, Code2, Plug, Rocket];

const whyUs =
  "We have expertise in implementing and customizing the platform to meet your specific business needs, along with our commitment to providing exceptional customer service and support.";

export function PlatformOverview({
  platform,
  logo,
  tagline,
  intro,
  signup,
  featured,
}: PlatformOverviewProps) {
  const key = platform.toLowerCase();
  const products = siteConfig.services.filter((s) => s.category === key);
  const process = services.find((s) => s.category === platform)?.process ?? [];

  return (
    <div>
      {/* 1. HERO */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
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
              <h1 className="mt-8 text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]">
                <Serif>{platform}</Serif>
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
              <div className="flex h-64 items-center justify-center rounded-3xl border border-line bg-sheet sm:h-80">
                <Image
                  src={logo}
                  alt={`${platform} logo`}
                  width={240}
                  height={120}
                  priority
                  className="h-20 w-auto object-contain sm:h-24"
                />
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

            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
              {products.map((p) => (
                <li key={p.id}>
                  <Link
                    href={p.link}
                    className={`group flex h-full flex-col rounded-3xl border border-line bg-sheet p-2 transition-colors duration-150 hover:border-fg/20 ${focusRing}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-canvas">
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-4 pb-4 pt-5 sm:px-5">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg">
                          {p.title}
                        </h3>
                        <ArrowUpRight
                          size={20}
                          strokeWidth={1.5}
                          className="mt-1 shrink-0 text-fg-3 transition-colors duration-150 group-hover:text-fg"
                        />
                      </div>
                      <p className="mt-2 text-[15px] leading-[24px] text-fg-2">
                        {p.desc}
                      </p>
                    </div>
                  </Link>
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
              <Label>Our process</Label>
              <h2 className={`mt-4 ${h2}`}>
                How we <Serif>work</Serif>
              </h2>
              <ol className="mt-12 border-t border-line lg:mt-16">
                {process.map((step, i) => (
                  <li
                    key={`${step.title}-${i}`}
                    className="grid gap-3 border-b border-line py-8 lg:grid-cols-[64px_1fr_2fr] lg:gap-8"
                  >
                    <span className="font-mono text-sm tabular-nums text-fg-3">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[24px] text-fg-2">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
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
              From first call to <Serif>go-live</Serif>
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6">
              {featured.map((f, i) => {
                const Icon = featuredIcons[i % featuredIcons.length];
                return (
                  <li
                    key={f.title}
                    className="rounded-3xl border border-line bg-sheet p-6 sm:p-8"
                  >
                    <Icon size={28} strokeWidth={1.5} className="text-fg-2" />
                    <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-fg">
                      {f.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[24px] text-fg-2">
                      {f.text}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* 6. FINAL CTA */}
      <FinalCta />
    </div>
  );
}
