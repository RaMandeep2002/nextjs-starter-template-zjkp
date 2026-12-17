import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { HeroItem, HeroStagger } from "@/components/Motions";
import { Curtain } from "@/components/ui/Curtain";
import { Reveal } from "@/components/ui/Reveal";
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
  title: "Zoho",
  description:
    "Zoho CRM, Creator, Books, Analytics, Desk and more, configured, connected and supported around the way your business works, by SRG Digi World.",
};

/* ------------------------------------------------------------------ */
/* Page content: edit the text, links and images here.                */
/* ------------------------------------------------------------------ */

/* Every enquiry button opens the contact form with "Zoho" preselected. */
const CONTACT_HREF = "/contact?service=Zoho";

const intro =
  "At SRG Digi World, we help businesses turn Zoho applications into connected business solutions. From CRM implementation and custom Creator applications to finance automation, analytics, customer support and integrations, we configure the Zoho ecosystem around the way your business works.";

const heroImage = {
  src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1400&q=75",
  alt: "A process map pinned to a wall, being rearranged by hand",
};

/* The Zoho applications we work with, shown as tags on the hero photo. */
const capabilities = [
  "Zoho CRM",
  "Zoho Creator",
  "Zoho Books",
  "Zoho Analytics",
  "Zoho Desk",
  "Zoho Projects",
  "Zoho Flow",
  "Zoho Inventory",
  "Zoho Catalyst",
  "Zoho One",
];

/* Products with their own page. Desk, Projects, Flow and Inventory have
   no page yet, so they are listed under the cards instead. */
type Product = {
  id: string;
  title: string;
  eyebrow: string;
  desc: string;
  link: string;
  logo: string;
  darkLogo: string;
  points?: string[];
};

const products: Product[] = [
  {
    id: "zoho-crm",
    title: "Zoho CRM",
    eyebrow: "Turn relationships into revenue",
    desc: "We configure lead capture, contact management, sales pipelines and workflow rules around the way your team actually sells.",
    link: "/zoho/zoho-crm",
    logo: "/assets/img/zoho-crm.svg",
    darkLogo: "/assets/img/zoho-crm-dark.svg",
    points: ["Leads & contacts", "Sales pipelines", "Workflow automation"],
  },
  {
    id: "zoho-creator",
    title: "Zoho Creator",
    eyebrow: "Build the exact app your business needs",
    desc: "Low-code applications for the processes off-the-shelf software doesn't cover, built and changed quickly as you grow.",
    link: "/zoho/zoho-creator",
    logo: "/assets/img/zoho-creator.svg",
    darkLogo: "/assets/img/zoho-creator-dark.svg",
    points: ["Customer & partner portals", "Operational apps", "Custom workflows"],
  },
  {
    id: "zoho-one",
    title: "Zoho One",
    eyebrow: "One operating system for your business",
    // VERIFY before adding an app count such as "45+ applications".
    desc: "One unified suite for sales, finance, support and operations, with users, security and apps managed from a single admin console.",
    link: "/zoho/zoho-one",
    logo: "/assets/img/zoho-one.svg",
    darkLogo: "/assets/img/zoho-one-dark.svg",
    points: ["Unified suite", "Centralised administration"],
  },
  {
    id: "zoho-books",
    title: "Zoho Books",
    eyebrow: "Finance that keeps pace",
    desc: "Invoicing, expenses and accounting in one place, connected to your CRM.",
    link: "/zoho/zoho-books",
    logo: "/assets/img/zoho-books.svg",
    darkLogo: "/assets/img/zoho-books-dark.svg",
  },
  {
    id: "zoho-analytics",
    title: "Zoho Analytics",
    eyebrow: "Make every number useful",
    desc: "Dashboards and reports that turn your data into clear decisions.",
    link: "/zoho/zoho-analytics",
    logo: "/assets/img/zoho-analytics.svg",
    darkLogo: "/assets/img/zoho-analytics-dark.svg",
  },
  {
    id: "zoho-catalyst",
    title: "Zoho Catalyst",
    eyebrow: "Serverless apps that plug into Zoho",
    desc: "Custom apps and backends on Zoho's serverless platform, connected to the rest of your stack.",
    link: "/zoho/zoho-catalyst",
    logo: "/assets/img/zoho-catalyst.svg",
    darkLogo: "/assets/img/zoho-catalyst-dark.svg",
  },
  {
    id: "zia-agents",
    title: "Zia Agents",
    eyebrow: "AI agents that work inside Zoho",
    desc: "AI agents that answer, qualify and act inside your CRM and apps, trained on your own data.",
    link: "/zoho/zia-agents",
    logo: "/assets/img/zoho-zia.svg",
    darkLogo: "/assets/img/zoho-zia-dark.svg",
  },
  {
    id: "zoho-pos",
    title: "Zoho POS",
    eyebrow: "Retail and billing, synced in real time",
    desc: "Point of sale set up for your stores, with stock and payments synced to Books and Inventory.",
    link: "/zoho/zoho-pos",
    logo: "/assets/img/zoho-pos.svg",
    darkLogo: "/assets/img/zoho-pos-dark.svg",
  },
];

const alsoConfigured = ["Zoho Desk", "Zoho Projects", "Zoho Flow", "Zoho Inventory"];

/* One delivery process. The old consultation, custom development,
   integration and implementation themes are folded into the stages. */
const processSteps: {
  title: string;
  text: string;
  includes: string[];
  photo: string;
  alt: string;
}[] = [
  {
    title: "Discover",
    text: "Understand the current process, users, systems, pain points and desired outcomes.",
    includes: ["Consultation", "Process review"],
    photo: "1522202176988-66273c2fd55f",
    alt: "Three people talking through a plan over laptops",
  },
  {
    title: "Design",
    text: "Map the solution, data structure, automation, integrations and user experience.",
    includes: ["Solution design", "Integration planning"],
    photo: "1454165804606-c3d57bc86b40",
    alt: "Hands making notes beside two laptops",
  },
  {
    title: "Implement",
    text: "Configure Zoho applications, build custom components, migrate data and test workflows.",
    includes: ["Implementation", "Custom development", "Third-party integrations", "Data migration"],
    photo: "1498050108023-c5249f4df085",
    alt: "A laptop showing code on a bright desk",
  },
  {
    title: "Support & optimise",
    text: "Support adoption, resolve issues and improve the solution as the business evolves.",
    includes: ["Adoption support", "Post-implementation support"],
    photo: "1555421689-491a97ff2040",
    alt: "A hand on a keyboard at a tidy desk",
  },
];

const assurances = [
  "No commitment required",
  "Response within 24 hours",
  "Free first consultation",
];

/* ------------------------------------------------------------------ */

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`;
const totalSteps = String(processSteps.length).padStart(2, "0");
const logoClass = `h-14 w-auto max-w-[80%] object-contain transition-transform duration-500 ${ease} group-hover:scale-[1.06] motion-reduce:transition-none`;

/* Brand pill with an amber arrow circle that swaps sides on hover. */
function PrimaryCta({ children }: { children: string }) {
  return (
    <Link
      href={CONTACT_HREF}
      className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.175rem] transition-[padding] duration-500 ${ease} hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${focusRing}`}
    >
      <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`absolute top-0 left-[calc(100%-3rem)] grid size-12 place-items-center overflow-hidden rounded-full bg-amber-300 text-neutral-900 transition-[left,background-color] duration-500 ${ease} group-hover/cta:left-0 group-hover/cta:bg-amber-400 group-focus-visible/cta:left-0 motion-reduce:transition-none`}
      >
        <ArrowUpRight
          size={18}
          strokeWidth={1.75}
          className={`transition-transform duration-300 ${ease} group-hover/cta:translate-x-6 group-hover/cta:-translate-y-6 motion-reduce:transition-none`}
        />
        <ArrowUpRight
          size={18}
          strokeWidth={1.75}
          className={`absolute -translate-x-6 translate-y-6 transition-transform duration-300 ${ease} group-hover/cta:translate-x-0 group-hover/cta:translate-y-0 motion-reduce:transition-none`}
        />
      </span>
    </Link>
  );
}

export default function ZohoPage() {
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
                  Zoho
                </span>
              </nav>
            </HeroItem>

            <HeroItem>
              <p className="mt-10 flex items-center gap-3 text-sm font-medium text-fg-2">
                <Image
                  src="/assets/img/zoho.svg"
                  alt="Zoho logo"
                  width={72}
                  height={28}
                  className="h-6 w-auto object-contain"
                />
                <span aria-hidden="true" className="h-4 w-px bg-line" />
                Zoho Authorized Partner
              </p>
            </HeroItem>

            <HeroItem>
              <h1 className="mt-5 text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4rem]">
                Get More from the <Serif glow={false}>Zoho</Serif> Ecosystem.
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-[30px] text-fg-2">
                {intro}
              </p>
            </HeroItem>

            <HeroItem>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <PrimaryCta>Talk to a Zoho Consultant</PrimaryCta>
                <a href="#products" className={btnSecondary}>
                  Explore Zoho capabilities
                </a>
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
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0"
                />
                {/* The Zoho applications we work with, as quiet tags on the photo */}
                <ul
                  aria-label="Zoho applications we work with"
                  className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 sm:inset-x-6 sm:bottom-6"
                >
                  {capabilities.map((c) => (
                    <li
                      key={c}
                      className="flex h-8 items-center rounded-full bg-white/15 px-3 text-sm font-medium text-white backdrop-blur-md"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </HeroItem>
          </HeroStagger>
        </div>
      </section>

      {/* 2. PRODUCTS */}
      <Reveal>
        <section id="products" className={`scroll-mt-24 ${sectionY}`}>
          <div className={wrap}>
            <Label>Zoho capabilities</Label>
            <h2 className={`mt-4 ${h2}`}>
              What we <Serif>implement</Serif>
            </h2>

            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:gap-6 xl:grid-cols-4">
              {products.map((p, i) => (
                <li key={p.id}>
                  <Link
                    href={p.link}
                    className={`group flex h-full flex-col rounded-3xl border border-line bg-sheet p-2 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-brand/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
                  >
                    <span className="relative isolate flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-canvas">
                      {/* Grid, strongest at the edges so it never runs behind the logo */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-[linear-gradient(var(--srg-line)_1px,transparent_1px),linear-gradient(90deg,var(--srg-line)_1px,transparent_1px)] bg-[size:28px_28px] bg-center [mask-image:radial-gradient(ellipse_at_center,transparent_35%,black_95%)]"
                      />
                      {/* Brand tint on hover */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-20 bg-brand/[0.06] opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
                      />
                      {/* The title below names the product, so the logo is decorative */}
                      <Image
                        src={p.logo}
                        alt=""
                        width={200}
                        height={60}
                        className={`${logoClass} dark:hidden`}
                      />
                      <Image
                        src={p.darkLogo}
                        alt=""
                        width={200}
                        height={60}
                        className={`${logoClass} hidden dark:block`}
                      />
                      {/* Two panels slide open the first time the card scrolls in */}
                      <Curtain delay={0.15 + (i % 4) * 0.12} />
                    </span>

                    <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
                      <p className="text-sm text-fg-3">{p.eyebrow}</p>
                      <div className="mt-1 flex items-center justify-between gap-4">
                        <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg">
                          {p.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-raised text-fg transition-colors duration-300 group-hover:bg-amber-300 group-hover:text-neutral-900 motion-reduce:transition-none"
                        >
                          <ArrowUpRight
                            size={18}
                            strokeWidth={1.75}
                            className={`transition-transform duration-300 ${ease} group-hover:-translate-y-6 group-hover:translate-x-6 motion-reduce:transition-none`}
                          />
                          <ArrowUpRight
                            size={18}
                            strokeWidth={1.75}
                            className={`absolute -translate-x-6 translate-y-6 transition-transform duration-300 ${ease} group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:transition-none`}
                          />
                        </span>
                      </div>
                      <p className="mt-3 text-[15px] leading-[24px] text-fg-2">
                        {p.desc}
                      </p>
                      {/* {p.points && (
                        <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                          {p.points.map((point) => (
                            <li
                              key={point}
                              className="flex h-8 items-center rounded-full border border-line px-3 text-sm text-fg-2"
                            >
                              {point}
                            </li> 
                          ))}
                        </ul>
                      )} */}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Applications without their own page yet */}
            {/* <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-line bg-sheet px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[15px] font-medium text-fg">
                Also configured as part of your Zoho setup
              </p>
              <ul className="flex flex-wrap gap-2">
                {alsoConfigured.map((a) => (
                  <li
                    key={a}
                    className="flex h-9 items-center rounded-full border border-line bg-canvas px-4 text-sm text-fg-2"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div> */}
          </div>
        </section>
      </Reveal>

      {/* 3. DELIVERY PROCESS: heading pinned on the left, stage cards stack on the right */}
      <Reveal>
        <section id="process" className={`scroll-mt-24 border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Label>Our delivery process</Label>
                <h2 className="mt-4 text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl lg:text-[3.75rem]">
                  How we <Serif glow={false}>work</Serif>
                </h2>
                <p className="mt-6 max-w-md text-pretty text-lg leading-[30px] text-fg-2">
                  One process for every Zoho project, from the first
                  conversation to a system your team relies on every day.
                </p>
                <p className="mt-8 font-mono text-sm tabular-nums text-fg-3">
                  {totalSteps} stages
                </p>
              </div>

              <ol className="grid gap-6">
                {processSteps.map((step, i) => (
                  <li
                    key={step.title}
                    className="md:sticky"
                    style={{ top: `calc(7rem + ${i * 20}px)` }}
                  >
                    <article
                      className={`group grid overflow-hidden rounded-3xl border border-line bg-sheet p-2 shadow-[0_-12px_32px_-20px_rgba(21,23,30,0.16)] transition-[border-color] duration-300 ${ease} hover:border-brand/40 motion-reduce:transition-none sm:grid-cols-[1fr_1fr] dark:shadow-[0_-12px_32px_-20px_rgba(0,0,0,0.6)]`}
                    >
                      <div className="flex flex-col p-5 sm:p-6">
                        <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-hover:text-brand dark:group-hover:text-brand-ink">
                          {String(i + 1).padStart(2, "0")}
                          <span className="text-fg-3/60"> / {totalSteps}</span>
                        </span>
                        <h3 className="mt-auto pt-12 text-2xl font-medium tracking-[-0.02em] text-fg sm:text-[1.75rem]">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-[24px] text-fg-2">
                          {step.text}
                        </p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {step.includes.map((item) => (
                            <li
                              key={item}
                              className="flex h-7 items-center rounded-full bg-raised px-3 text-[13px] text-fg-2"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-raised sm:aspect-auto sm:min-h-[18rem]">
                        <Image
                          src={unsplash(step.photo)}
                          alt={step.alt}
                          fill
                          sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw"
                          className={`object-cover transition-transform duration-700 ${ease} group-hover:scale-[1.03] motion-reduce:transition-none`}
                        />
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 4. CLOSING CTA: Zoho-specific, opens the form with Zoho preselected */}
      <section
        aria-labelledby="zoho-cta-heading"
        className="px-4 pb-24 pt-8 sm:px-6 lg:pb-32"
      >
        <Reveal>
          <div className="mx-auto max-w-[1600px] rounded-3xl border border-line bg-sheet px-6 py-20 sm:px-12 lg:px-16 lg:py-28 dark:bg-canvas">
            <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
              <h2
                id="zoho-cta-heading"
                className="text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]"
              >
                Have a Zoho project in <Serif>mind?</Serif>
              </h2>

              <div>
                <p className="max-w-md text-lg leading-[30px] text-fg-2">
                  Tell us about your current setup and what you want to
                  improve. We&apos;ll suggest the right Zoho approach.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <PrimaryCta>Discuss Your Zoho Project</PrimaryCta>
                  {siteConfig.email && (
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className={`inline-flex items-center gap-2 rounded text-[15px] font-medium text-fg-2 transition-colors duration-150 hover:text-fg ${focusRing}`}
                    >
                      <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                      {siteConfig.email}
                    </a>
                  )}
                </div>
              </div>
            </div>

            <ul className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-3 lg:mt-20">
              {assurances.map((a) => (
                <li key={a} className="flex items-center gap-2 text-[15px] text-fg-2">
                  <Check size={16} strokeWidth={1.5} className="shrink-0 text-fg-3" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
