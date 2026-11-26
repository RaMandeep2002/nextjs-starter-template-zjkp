import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp, HeroItem, HeroStagger } from "@/components/Motions";
import FinalCta from "@/components/sections/FinalCTA";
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
  { label: "Partners", value: "Zoho Advanced Partner, Salesforce certified" },
  { label: "Team", value: "Strategists, designers and developers" },
];

const services = [
  {
    title: "Zoho and Salesforce",
    text: "CRM implementation, workflow automation and integrations tailored to how your team actually sells and supports customers.",
    href: "/services",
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

const pillars = [
  {
    title: "Inventive",
    text: "We stay curious and look for the smarter route.",
  },
  {
    title: "Purposeful",
    text: "We keep the work anchored to outcomes that matter.",
  },
  { title: "Human", text: "We build with your people, not around them." },
  { title: "Committed", text: "We stay close enough to make progress stick." },
];

/* Replace with real, attributable quotes. */
const testimonials = [
  {
    quote:
      "They understood our business before touching a single tool. Our sales process finally feels connected.",
    name: "Amit Verma",
    role: "Operations Head, Northwind Retail",
  },
  {
    quote:
      "Clear communication, steady delivery and real support after launch. We have worked with them for three years now.",
    name: "Sana Khan",
    role: "Founder, Brightpath Learning",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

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

          <HeroStagger>
            <HeroItem>
              {/* Replace with a photo of the real team */}
              <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-raised">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1400"
                  alt="The team working together around a table"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40rem, 92vw"
                  className="object-cover"
                />
              </div>
            </HeroItem>
          </HeroStagger>
        </div>

        {/* =====================================================
            2. NUMBERS
        ===================================================== */}
        <dl className="mt-16 grid grid-cols-2 border-y border-line lg:mt-24 lg:grid-cols-4">
          {siteConfig.stats.map((s, i) => (
            <div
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
            </div>
          ))}
        </dl>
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
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=900"
                alt="Our team at work"
                fill
                sizes="(min-width: 1024px) 36rem, 90vw"
                className="object-cover"
              />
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
                Three ways we help a business grow <Serif>online</Serif>
              </h2>
            </div>

            <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-6">
              {services.map((s, i) => (
                <li key={s.title}>
                  <Link
                    href={s.href}
                    className={`group flex h-full flex-col rounded-3xl border border-line bg-sheet p-8 transition-colors duration-150 hover:border-fg/20 ${focusRing}`}
                  >
                    <span className="font-mono text-sm tabular-nums text-fg-3">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-12 text-2xl font-medium tracking-[-0.02em] text-fg">
                      {s.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-[24px] text-fg-2">
                      {s.text}
                    </p>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-fg">
                      Learn more
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="text-fg-3 transition-colors duration-150 group-hover:text-fg"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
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

            <ol className="mt-12 grid border-t border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {pillars.map((p, i) => (
                <li
                  key={p.title}
                  className={`border-b border-line py-8 sm:pr-8 lg:border-b-0 ${
                    i > 0 ? "lg:border-l lg:pl-8" : ""
                  } ${i % 2 === 1 ? "sm:border-l sm:pl-8" : ""}`}
                >
                  <span className="font-mono text-sm tabular-nums text-fg-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-xl font-medium text-fg">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[24px] text-fg-2">
                    {p.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          6. VISION: the one inverted card on the page
      ===================================================== */}
      <Reveal>
        <section className="px-4 sm:px-6">
          <div className="mx-auto grid max-w-[1280px] gap-12 rounded-3xl bg-fg px-6 py-20 text-canvas sm:px-12 lg:grid-cols-2 lg:gap-24 lg:px-16 lg:py-28">
            <div>
              <p className="text-sm font-medium text-canvas/60">Our vision</p>
              <h2 className="mt-4 text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.75rem]">
                Make meaningful progress feel <Serif tone="text-inherit">possible</Serif>
              </h2>
              <p className="mt-8 text-[15px] text-canvas/60">
                Simpler · Relevant · Transformative
              </p>
            </div>
            <blockquote className="self-end border-t border-canvas/15 pt-8 text-xl leading-[1.5] lg:text-2xl">
              In the ever-changing digital landscape, we envision and deliver
              solutions that simplify challenges for the user and remain
              relevant, building digital capabilities that change how a business
              works.
            </blockquote>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          7. TESTIMONIALS
      ===================================================== */}
      <Reveal>
        <section className={sectionY}>
          <div className={wrap}>
            <div className="max-w-3xl">
              <Label>Kind words</Label>
              <h2 className={`mt-4 ${h2}`}>
                What our clients <Serif>say</Serif>
              </h2>
            </div>

            <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-6">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col justify-between rounded-3xl border border-line bg-sheet p-8 sm:p-10"
                >
                  <blockquote className="text-xl leading-[1.5] text-fg">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-10 flex items-center gap-3 border-t border-line pt-6">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-raised text-sm font-medium text-fg">
                      {initials(t.name)}
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[15px] font-medium text-fg">
                        {t.name}
                      </span>
                      <span className="mt-1 block text-sm text-fg-2">
                        {t.role}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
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
