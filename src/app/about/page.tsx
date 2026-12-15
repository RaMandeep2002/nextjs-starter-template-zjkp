import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/Link";
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Factory,
  Handshake,
  HeartPulse,
  Headset,
  Hotel,
  Landmark,
  Network,
  Plane,
  RefreshCw,
  ShieldCheck,
  Sprout,
  Target,
  Umbrella,
  UserSearch,
  Workflow,
  type LucideIcon,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import {
  HeroItem,
  HeroStagger,
  ImageReveal,
  ScrollZoom,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motions";
import FinalCta from "@/components/sections/FinalCTA";
import {
  AboutServiceCards,
  type AboutService,
} from "@/components/sections/AboutServiceCards";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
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
    "SRG Digi World is a technology consulting and digital transformation company: Zoho and Salesforce, custom software, integrations and AI solutions built around your business.",
};

/* ---------------- Data ---------------- */

const facts = [
  {
    label: "Offices",
    value: `${siteConfig.offices.usa.name} and ${siteConfig.offices.india.name}`,
  },
  { label: "Partners", value: "Zoho Authorized Partner, Salesforce certified" },
  { label: "Team", value: "Strategists, designers and developers" },
];

const services: AboutService[] = [
  {
    title: "Zoho",
    text: "Zoho One, CRM, Creator, Books and Analytics set up, automated and connected so your whole business runs on one platform.",
    href: "/zoho",
    logo: "/assets/img/zoho.svg",
    tags: ["Zoho One", "CRM", "Creator", "Books", "Analytics"],
    watermark: "zoho",
  },
  {
    title: "Salesforce",
    text: "Sales, Service and Marketing Cloud implementation, tailored to how your team actually sells and supports customers.",
    href: "/salesforce",
    logo: "/assets/img/salesforce-original.svg",
    tags: ["Sales Cloud", "Service Cloud", "Marketing Cloud"],
    watermark: "salesforce",
  },
  {
    title: "Web design and development",
    text: "Fast, accessible websites and web apps designed to convert, from marketing sites to custom dashboards.",
    href: "/website-development",
    icon: "globe",
    tags: ["Websites", "Web apps", "Dashboards"],
    watermark: "globe",
  },
  {
    title: "Custom software development",
    text: "Bespoke applications and integrations built around your workflows: APIs, portals, internal tools and system integrations.",
    href: "/custom-development",
    icon: "code",
    tags: ["APIs", "Portals", "Integrations"],
    watermark: "code",
  },
  {
    title: "Business automation and AI",
    text: "Workflow automation and AI agents that take repetitive work off your team, inside the systems you already use.",
    href: "/zoho/zia-agents",
    icon: "bot",
    tags: ["Workflows", "AI agents", "Zoho Catalyst"],
    watermark: "bot",
  },
];

/* How an engagement runs, step by step */
const process = [
  {
    title: "Discover",
    text: "Understand the business, its processes and desired outcomes.",
  },
  {
    title: "Plan",
    text: "Recommend the right platform, architecture and implementation roadmap.",
  },
  {
    title: "Deliver",
    text: "Configure, develop, integrate and test the solution.",
  },
  {
    title: "Support and improve",
    text: "Support adoption and refine the solution as requirements evolve.",
  },
];

/* VERIFY: list only established target markets. Keep the wording general;
   no claims of specialist regulatory expertise unless the team can show it. */
const industries: { name: string; icon: LucideIcon }[] = [
  { name: "Healthcare", icon: HeartPulse },
  { name: "Manufacturing", icon: Factory },
  { name: "Financial services", icon: Landmark },
  { name: "Trading", icon: TrendingUp },
  { name: "HR and recruitment", icon: UserSearch },
  { name: "Call centres", icon: Headset },
  { name: "Hospitality", icon: Hotel },
  { name: "Travel and tourism", icon: Plane },
];

/* The three parts of the mission statement, shown as their own cards */
const missionParts: { title: string; phrase: string; icon: LucideIcon }[] = [
  { title: "Simplify processes", phrase: "simplify processes", icon: Workflow },
  { title: "Connect systems", phrase: "connect systems", icon: Network },
  { title: "Create lasting value", phrase: "create lasting business value", icon: Sprout },
];

const pillars: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Integrity",
    text: "We act with honesty, transparency and responsibility, building relationships based on trust and respect.",
    icon: ShieldCheck,
  },
  {
    title: "Commitment",
    text: "We take ownership of our work and focus on delivering solutions that create practical, lasting value.",
    icon: Anchor,
  },
  {
    title: "Collaboration",
    text: "We work closely with clients and bring together the right skills and perspectives to solve business challenges.",
    icon: Handshake,
  },
  {
    title: "Continuous improvement",
    text: "We learn, adapt and refine our solutions as business needs and technologies evolve.",
    icon: RefreshCw,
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
              <h1 className="mt-8 max-w-[16ch] text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]">
                Technology Solutions Built Around{" "}
                <Serif>Your Business.</Serif>
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="mt-6 max-w-[44rem] text-pretty text-lg leading-[30px] text-fg-2">
                SRG Digi World is a technology consulting and digital
                transformation company helping businesses streamline operations,
                automate workflows and scale with confidence. We bring together
                Zoho and Salesforce expertise, custom software development,
                system integrations and AI-powered solutions to address real
                business needs.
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
                {/* <a href="#story" className={btnSecondary}>
                  Our story
                </a> */}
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

        {/* 2. NUMBERS: removed until the figures in siteConfig.stats are
            confirmed. Restore from git history (StaggerGroup over
            siteConfig.stats with CountUp) once they are. */}
      </section>

      {/* =====================================================
          3. WHO WE ARE: first of the identity sections (who we are,
          vision, mission, principles), then what we do, how and for whom,
          then proof.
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
                We make technology simpler for the people who use it. Our team
                learns how your organisation works, builds solutions around it,
                and stays on as a long-term partner for the support and
                improvements that keep them working.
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
          4. VISION: the page's one solid-blue block. The statement is set
          large so it reads as the headline of the whole page.
      ===================================================== */}
      <Reveal>
        <section aria-labelledby="vision-heading" className="px-4 sm:px-6">
          <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-3xl bg-brand px-6 py-20 text-white sm:px-12 dark:border dark:border-white/10 dark:bg-[#10183a] lg:px-16 lg:py-32">
            {/* Fluid photo blended into the blue, light from the top right.
                Dark mode drops to a deep navy so it doesn't glare. */}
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
            {/* Large faint mark */}
            <Eye
              aria-hidden="true"
              size={420}
              strokeWidth={0.6}
              className="pointer-events-none absolute -right-24 -top-20 -z-10 text-white/[0.07]"
            />

            <div className="mx-auto max-w-5xl">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full bg-white/15 ring-1 ring-white/25"
                >
                  <Eye size={18} strokeWidth={1.75} />
                </span>
                <h2 id="vision-heading" className="text-sm font-medium text-white/80">
                  Our vision
                </h2>
              </div>

              <p className="mt-10 text-balance text-[2rem] font-medium leading-[1.15] tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.5rem]">
                To make technology{" "}
                <Serif tone="text-inherit">simpler and more accessible</Serif>,
                delivering practical solutions that help businesses adapt,
                innovate and grow in a changing digital landscape.
              </p>

              {/* The three verbs of the vision, as quiet tags */}
              <StaggerGroup as="ul" className="mt-12 flex flex-wrap gap-3">
                {["Adapt", "Innovate", "Grow"].map((w) => (
                  <StaggerItem
                    as="li"
                    key={w}
                    className="rounded-full bg-white/10 px-5 py-2 text-[15px] font-medium text-white ring-1 ring-white/25 backdrop-blur-sm"
                  >
                    {w}
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          5. MISSION: the statement with its three parts highlighted and
          numbered, then the same three parts as one connected pipeline:
          simplify → connect → value.
      ===================================================== */}
      <Reveal>
        <section
          aria-labelledby="mission-heading"
          className={`relative isolate overflow-hidden ${sectionY}`}
        >
          {/* Soft brand light behind the section */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_85%_20%,rgba(63,86,241,0.10),transparent_70%)]"
          />
          <div className={wrap}>
            <div>
              <div>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-full bg-brand text-white shadow-[0_8px_20px_-8px_rgba(63,86,241,0.7)]"
                  >
                    <Target size={18} strokeWidth={1.75} />
                  </span>
                  <h2 id="mission-heading" className="text-sm font-medium text-fg-2">
                    Our mission
                  </h2>
                </div>

                <p className="mt-8 text-balance text-[1.75rem] font-medium leading-[1.25] tracking-[-0.025em] text-fg sm:text-[2.25rem] lg:text-[2.75rem]">
                  To <Serif>transform</Serif> the way organisations work by
                  designing and implementing technology solutions that{" "}
                  {missionParts.map((m, i) => (
                    <span key={m.title}>
                      <mark className="bg-transparent bg-[linear-gradient(transparent_62%,rgba(252,211,77,0.6)_62%)] text-inherit [box-decoration-break:clone] dark:bg-[linear-gradient(transparent_62%,rgba(252,211,77,0.3)_62%)]">
                        {m.phrase}
                      </mark>
                      <sup aria-hidden="true" className="ml-0.5 font-mono text-[0.4em] font-normal text-brand dark:text-brand-ink">
                        {String(i + 1).padStart(2, "0")}
                      </sup>
                      {i === 0 ? ", " : i === 1 ? " and " : "."}
                    </span>
                  ))}
                </p>
              </div>

            </div>

            {/* Pipeline: one panel, three steps, arrows between them */}
            <StaggerGroup
              as="ol"
              className="relative mt-14 grid overflow-visible rounded-3xl border border-line bg-sheet sm:grid-cols-3 lg:mt-20"
            >
              {missionParts.map((m, i) => {
                const Icon = m.icon;
                const last = i === missionParts.length - 1;
                return (
                  <StaggerItem
                    as="li"
                    key={m.title}
                    className={`group relative ${last ? "" : "border-b border-line sm:border-b-0 sm:border-r"}`}
                  >
                    <div className={`relative isolate flex h-full flex-col overflow-hidden p-6 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-brand/[0.05] sm:p-8 lg:p-10 ${i === 0 ? "rounded-t-3xl sm:rounded-l-3xl sm:rounded-tr-none" : ""} ${last ? "rounded-b-3xl sm:rounded-r-3xl sm:rounded-bl-none" : ""}`}>
                      {/* Big outlined number in the corner */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -bottom-6 right-4 -z-10 font-mono text-[7rem] font-medium leading-none text-transparent [-webkit-text-stroke:1px_var(--srg-line)] transition-[translate,-webkit-text-stroke-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:[-webkit-text-stroke-color:rgba(63,86,241,0.45)] motion-reduce:transition-none lg:text-[9rem]`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`grid size-14 place-items-center rounded-2xl bg-brand text-white shadow-[0_10px_24px_-10px_rgba(63,86,241,0.8)] transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100`}
                      >
                        <Icon size={24} strokeWidth={1.5} />
                      </span>
                      <p className="mt-10 font-mono text-xs uppercase tracking-[0.12em] text-brand dark:text-brand-ink">
                        Step {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className={`mt-2 max-w-[14ch] text-2xl font-medium leading-tight tracking-[-0.02em] text-fg transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none lg:text-[1.75rem]`}>
                        {m.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber-300 transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none`}
                      />
                    </div>

                    {/* Arrow to the next step, sitting on the divider */}
                    {!last && (
                      <span
                        aria-hidden="true"
                        className="absolute z-10 grid size-10 place-items-center rounded-full border border-line bg-canvas text-brand shadow-sm max-sm:-bottom-5 max-sm:left-1/2 max-sm:-translate-x-1/2 max-sm:rotate-90 sm:-right-5 sm:top-1/2 sm:-translate-y-1/2 dark:text-brand-ink"
                      >
                        <ArrowRight size={16} strokeWidth={2} />
                      </span>
                    )}
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          6. PRINCIPLES
      ===================================================== */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <Label>Our principles</Label>
                <h2 className={`mt-4 ${h2}`}>
                  The right technology changes more than your{" "}
                  <Serif>tools</Serif>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
                SRG Digi World started with a simple belief: businesses deserve
                better advice than a list of features. We work ethically, build
                for the long term and measure success by the value our clients
                keep.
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
          7. WHAT WE DO
      ===================================================== */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <div className="max-w-3xl">
              <Label>What we do</Label>
              <h2 className={`mt-4 ${h2}`}>
                Five ways we help a business <Serif>work better</Serif>
              </h2>
            </div>

            <AboutServiceCards services={services} />
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          8. HOW WE WORK
      ===================================================== */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <Label>How we work</Label>
                <h2 className={`mt-4 ${h2}`}>
                  Four steps from first call to lasting{" "}
                  <Serif>value</Serif>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
                One team stays with you from understanding the problem to
                refining the solution after launch.
              </p>
            </div>
          </div>
          <div className="mx-auto mt-12 w-full max-w-[1600px] px-6 lg:mt-16 lg:px-8">
            <ProcessSteps steps={process} />
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          9. INDUSTRIES WE SERVE
      ===================================================== */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <Label>Industries we serve</Label>
                <h2 className={`mt-4 ${h2}`}>
                  Solutions shaped to how each sector{" "}
                  <Serif>works</Serif>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
                We adapt Zoho, Salesforce and custom solutions to the
                processes, customers and data of each industry.
              </p>
            </div>

            <StaggerGroup
              as="ul"
              className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-16 lg:grid-cols-4"
            >
              {industries.map((ind, i) => {
                const Icon = ind.icon;
                const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
                return (
                  <StaggerItem as="li" key={ind.name} className="flex">
                    <div
                      className={`group relative isolate flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 transition-[border-color,translate,box-shadow] duration-500 ${ease} hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_28px_56px_-28px_rgba(63,86,241,0.6)] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                    >
                      {/* Hover fill: brand blue with two soft lights that
                          drift in from the corners */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 -z-10 bg-brand opacity-0 transition-opacity duration-500 ${ease} group-hover:opacity-100 motion-reduce:transition-none`}
                      >
                        <span className={`absolute -right-24 -top-24 size-48 rounded-full bg-sky-300/50 blur-3xl transition-[translate] duration-700 ${ease} group-hover:-translate-x-8 group-hover:translate-y-8 motion-reduce:transition-none`} />
                        <span className={`absolute -bottom-28 -left-20 size-56 rounded-full bg-indigo-900/60 blur-3xl transition-[translate] duration-700 ${ease} group-hover:translate-x-8 group-hover:-translate-y-8 motion-reduce:transition-none`} />
                      </span>

                      {/* Large faint icon in the corner; turns on hover */}
                      <Icon
                        aria-hidden="true"
                        size={132}
                        strokeWidth={1}
                        className={`pointer-events-none absolute -bottom-8 -right-8 -z-10 text-fg opacity-[0.05] transition-[rotate,scale,opacity,color] duration-700 ${ease} group-hover:-rotate-12 group-hover:scale-110 group-hover:text-white group-hover:opacity-15 motion-reduce:transition-none`}
                      />

                      <div className="flex items-center justify-between">
                        <span
                          aria-hidden="true"
                          className={`grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand transition-[background-color,color,rotate,scale] duration-500 ${ease} group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-white group-hover:text-brand dark:text-brand-ink dark:group-hover:text-brand motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100`}
                        >
                          <Icon size={22} strokeWidth={1.5} />
                        </span>
                        <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-hover:text-white/70">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className={`mt-10 text-lg font-medium leading-snug text-fg transition-[color,translate] duration-500 ${ease} group-hover:translate-x-1 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:text-xl`}>
                        {ind.name}
                      </h3>

                      {/* Amber line that draws along the bottom edge */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber-300 transition-[scale] duration-700 ${ease} group-hover:scale-x-100 motion-reduce:transition-none`}
                      />
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          10. TESTIMONIALS: bento grid. The featured quote fills the left
          column on a soft brand tint (the Vision card is the page's
          one solid-blue block); the longest supporting quote spans the
          top right, the other two sit beneath it.
      ===================================================== */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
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
          11. FINAL CTA (shared with home and services)
      ===================================================== */}
      <FinalCta />
    </div>
  );
}
