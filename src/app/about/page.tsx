import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Anchor,
  ArrowUpRight,
  Lightbulb,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import {
  CountUp,
  HeroItem,
  HeroStagger,
  ImageReveal,
  ScrollZoom,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motions";
import FinalCta from "@/components/sections/FinalCTA";
import { AboutServiceCards } from "@/components/sections/AboutServiceCards";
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
import { initials, testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  // The root layout's template appends the site name.
  title: "About us",
  description:
    "Meet SRG Digi World, a digital systems partner for ambitious businesses.",
};

/* ---------------- Data ---------------- */

/* Config labels are title case; the page uses sentence case. */
const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

const facts = [
  {
    label: "Offices",
    value: `${siteConfig.offices.usa.name} and ${siteConfig.offices.india.name}`,
  },
  { label: "Partners", value: "Zoho Authorized Partner, Salesforce certified" },
  { label: "Team", value: "Strategists, designers and developers" },
];

const services = [
  {
    title: "Zoho",
    text: "Zoho One, CRM, Creator, Books and Analytics set up, automated and connected so your whole business runs on one platform.",
    href: "/zoho",
  },
  {
    title: "Salesforce",
    text: "Sales, Service and Marketing Cloud implementation, tailored to how your team actually sells and supports customers.",
    href: "/salesforce",
  },
  {
    title: "Web design and development",
    text: "Fast, accessible websites and web apps designed to convert, from marketing sites to custom dashboards.",
    href: "/website-development",
  },
  {
    title: "Custom development",
    text: "Bespoke applications and integrations built around your workflows: APIs, internal tools and automation that scale with you.",
    href: "/custom-development",
  },
];

const pillars: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Inventive",
    text: "We stay curious and look for the smarter route.",
    icon: Lightbulb,
  },
  {
    title: "Purposeful",
    text: "We keep the work anchored to outcomes that matter.",
    icon: Target,
  },
  {
    title: "Human",
    text: "We build with your people, not around them.",
    icon: Users,
  },
  {
    title: "Committed",
    text: "We stay close enough to make progress stick.",
    icon: Anchor,
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* =====================================================
          1. HERO: breadcrumb, title, one photo
      ===================================================== */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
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
                <span aria-current="page" className="text-fg-2">
                  About us
                </span>
              </nav>
            </HeroItem>

            <HeroItem>
              <h1 className="mt-8 max-w-[14ch] text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]">
                Technology is better when it feels <Serif>human</Serif>
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="mt-6 max-w-[34rem] text-pretty text-lg leading-[30px] text-fg-2">
                We are a team of strategists, makers and technologists helping
                businesses turn complexity into productive momentum.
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
                    Work with us
                  </span>
                  {/* Separate arrow circle. On hover it slides from the right end to the
                                               left end while the padding carries the text pill right, so the
                                               two swap places; the arrow inside swaps too. Width stays the
                                               same (3.375rem = 48px circle + 6px gap). */}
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
                <a href="#story" className={btnSecondary}>
                  Our story
                </a>
              </div>
            </HeroItem>
          </HeroStagger>

          {/* Photo wipes up after the headline, then drifts gently on scroll */}
          <ImageReveal delay={0.2} parallax={24}>
            {/* Replace with a photo of the real team */}
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-raised">
              <Image
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1400"
                alt="A bright open office with a long meeting table"
                fill
                priority
                sizes="(min-width: 1024px) 40rem, 92vw"
                className="object-cover"
              />
            </div>
          </ImageReveal>
        </div>

        {/* =====================================================
            2. NUMBERS
        ===================================================== */}
        <StaggerGroup
          as="dl"
          className="mt-16 grid grid-cols-2 border-y border-line lg:mt-24 lg:grid-cols-4"
        >
          {siteConfig.stats.map((s, i) => (
            <StaggerItem
              key={s.label}
              className={`flex flex-col gap-3 py-8 ${
                i % 2 === 1 ? "border-l border-line pl-6" : "pr-6"
              } ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l lg:pl-6" : ""
              }`}
            >
              <dt className="order-2 text-[15px] text-fg-2">
                {sentence(s.label)}
              </dt>
              <dd className="order-1 text-5xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums lg:text-6xl">
                <CountUp value={`${s.value}${s.suffix}`} />
              </dd>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* =====================================================
          3. WHO WE ARE
      ===================================================== */}
      <Reveal>
        <section id="story" className={`scroll-mt-28 ${sectionY}`}>
          <div
            className={`${wrap} grid items-center gap-16 lg:grid-cols-2 lg:gap-24`}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-raised">
              <ScrollZoom>
                <Image
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=900"
                  alt="Two developers reviewing code on a laptop"
                  fill
                  sizes="(min-width: 1024px) 36rem, 90vw"
                  className="object-cover"
                />
              </ScrollZoom>
            </div>

            <div>
              <Label>Who we are</Label>
              <h2 className={`mt-4 ${h2}`}>
                We get close to the work before we touch the{" "}
                <Serif>tools</Serif>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-[30px] text-fg-2">
                Our experts help businesses reach their goals with personalised
                solutions, then stay on for the support that keeps them working.
              </p>

              <dl className="mt-12 border-t border-line">
                {facts.map((f) => (
                  <div
                    key={f.label}
                    className="grid gap-1 border-b border-line py-5 sm:grid-cols-[160px_1fr] sm:gap-4"
                  >
                    <dt className="text-[15px] text-fg-3">{f.label}</dt>
                    <dd className="text-[15px] text-fg">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          4. WHAT WE DO
      ===================================================== */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <div className="max-w-3xl">
              <Label>What we do</Label>
              <h2 className={`mt-4 ${h2}`}>
                Four ways we help a business grow <Serif>online</Serif>
              </h2>
            </div>

            <AboutServiceCards services={services} />
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          5. VALUES
      ===================================================== */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <Label>What guides us</Label>
                <h2 className={`mt-4 ${h2}`}>
                  The right technology changes more than your{" "}
                  <Serif>tools</Serif>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
                SRG Digi World started with a simple belief: businesses deserve
                better advice than a list of features. We understand what is
                holding a team back, then build a thoughtful path forward.
              </p>
            </div>

            {/* Each value is one wide row: number, big word, the line that
                explains it, and its mark. Hovering a row slides the word in,
                fills the rule beneath it and turns the mark brand blue. */}
            <StaggerGroup
              as="ol"
              className="mt-12 border-t border-line lg:mt-16"
            >
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <StaggerItem
                    as="li"
                    key={p.title}
                    className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-6 gap-y-3 border-b border-line py-8 sm:gap-x-10 lg:grid-cols-[4rem_1.1fr_1fr_auto] lg:py-10"
                  >
                    {/* Rule that fills brand blue on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-brand transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                    <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-hover:text-brand dark:group-hover:text-brand-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[2.25rem] font-medium leading-none tracking-[-0.03em] text-fg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 motion-reduce:transition-none sm:text-5xl lg:text-[3.5rem]">
                      {p.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="grid size-12 place-items-center rounded-full border border-line text-fg-2 transition-[background-color,border-color,color] duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white lg:order-last sm:size-14"
                    >
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                    <p className="col-span-3 max-w-md text-pretty text-lg leading-[28px] text-fg-2 transition-colors duration-300 group-hover:text-fg lg:col-span-1">
                      {p.text}
                    </p>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          6. VISION: the one inverted card on the page
      ===================================================== */}
      <Reveal>
        <section className="px-4 sm:px-6">
          <div className="relative isolate mx-auto grid max-w-[1600px] gap-12 overflow-hidden rounded-3xl bg-brand px-6 py-20 text-white sm:px-12 dark:border dark:border-white/10 dark:bg-[#10183a] lg:grid-cols-2 lg:gap-24 lg:px-16 lg:py-28">
            {/* Same treatment as the featured testimonial: brand blue with the
                fluid photo blended in, darkened bottom-left behind the text.
                Dark mode drops to a deep navy so it doesn't glare on the page. */}
            <Image
              src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&q=75"
              alt=""
              fill
              sizes="(min-width: 1600px) 1600px, 100vw"
              className="-z-20 object-cover opacity-40 mix-blend-soft-light dark:opacity-30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_100%_0%,rgba(255,255,255,0.14)_0%,transparent_55%),linear-gradient(160deg,transparent_40%,rgba(20,30,120,0.45)_100%)]"
            />
            <div>
              <p className="text-sm font-medium text-white/75">Our vision</p>
              <h2 className="mt-4 text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.75rem]">
                Make meaningful progress feel{" "}
                <Serif glow={false} tone="text-inherit">
                  possible
                </Serif>
              </h2>
              <p className="mt-8 text-[15px] text-white/75">
                Simpler · Relevant · Transformative
              </p>
            </div>
            <blockquote className="self-end border-t border-white/25 pt-8 text-xl leading-[1.5] lg:text-2xl">
              In the ever-changing digital landscape, we envision and deliver
              solutions that simplify challenges for the user and remain
              relevant, building digital capabilities that change how a business
              works.
            </blockquote>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          7. TESTIMONIALS: bento grid. The featured quote fills the left
          column on a soft brand tint (the Vision card above is the page's
          one solid-blue block); the longest supporting quote spans the
          top right, the other two sit beneath it.
      ===================================================== */}
      <Reveal>
        <section className={sectionY}>
          <div className={wrap}>
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <Label>Kind words</Label>
                <h2 className={`mt-4 ${h2}`}>
                  What our clients <Serif>say</Serif>
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <p className="max-w-md text-lg leading-[30px] text-fg-2">
                  Long-term partners across logistics, operations and retail, in
                  their own words.
                </p>
                <Link
                  href="/case-studies"
                  className={`group mt-4 inline-flex items-center gap-1.5 rounded text-sm font-medium text-fg transition-colors hover:text-brand ${focusRing}`}
                >
                  Read our case studies
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
              </div>
            </div>

            <StaggerGroup className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[1.25fr_1fr_1fr] lg:gap-6">
              {testimonials.map((t, i) => {
                const featured = i === 0;
                return (
                  <StaggerItem
                    key={t.id}
                    className={`${featured ? "lg:row-span-2" : ""} ${
                      i === 1 ? "lg:col-span-2" : ""
                    }`}
                  >
                    <figure
                      className={`group relative isolate flex h-full flex-col justify-between gap-10 overflow-hidden rounded-3xl border p-8 transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(10,20,60,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-10 ${
                        featured
                          ? "border-brand/15 bg-brand/[0.05] hover:border-brand/35 dark:border-white/10 dark:bg-white/[0.04]"
                          : "border-line bg-sheet hover:border-brand/30"
                      }`}
                    >
                      {/* Featured: a large serif quote mark watermarks the card */}
                      {featured && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-4 -top-16 -z-10 select-none font-serif text-[20rem] leading-none text-brand/[0.07] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:rotate-3 motion-reduce:transition-none dark:text-white/[0.04]"
                        >
                          &ldquo;
                        </span>
                      )}

                      <div>
                        <span
                          aria-hidden="true"
                          className="block h-7 origin-bottom-left font-serif text-[4.5rem] leading-[0.9] text-brand transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 motion-reduce:transition-none dark:text-brand-ink"
                        >
                          &ldquo;
                        </span>
                        <blockquote
                          className={`mt-5 text-pretty text-fg ${
                            featured
                              ? "text-xl leading-[1.55] tracking-[-0.01em] xl:text-2xl xl:leading-[1.5]"
                              : "text-[17px] leading-[28px]"
                          }`}
                        >
                          {t.quote}
                        </blockquote>
                      </div>

                      <figcaption className="flex items-center gap-3 border-t border-line pt-6">
                        <span
                          aria-hidden="true"
                          className={`grid shrink-0 place-items-center rounded-full text-sm font-medium transition-colors duration-300 ${
                            featured
                              ? "size-12 bg-brand text-white"
                              : "size-10 bg-raised text-fg group-hover:bg-brand group-hover:text-white"
                          }`}
                        >
                          {initials(t.author)}
                        </span>
                        <span className="flex flex-col">
                          <span className="text-[15px] font-medium text-fg">
                            {t.author}
                          </span>
                          <span className="text-[13px] text-fg-3">Client</span>
                        </span>
                      </figcaption>
                    </figure>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          8. FINAL CTA (shared with home and services)
      ===================================================== */}
      <FinalCta />
    </div>
  );
}
