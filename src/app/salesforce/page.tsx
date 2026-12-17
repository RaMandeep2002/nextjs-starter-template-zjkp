import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/Link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  ChartColumn,
  Check,
  Headphones,
  Mail,
  Megaphone,
  Puzzle,
  Settings2,
  TrendingUp,
} from "lucide-react";
import { CardIconRow, CardWatermark } from "@/components/ui/CardIcon";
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
  title: "Salesforce",
  description:
    "Salesforce implementation, configuration, automation, integrations and reporting from SRG Digi World, aligned with your sales, service and customer engagement processes.",
  // Replaces the site-wide list, which leads with "Zoho partner".
  keywords: [
    "Salesforce partner",
    "Salesforce implementation",
    "Salesforce integration",
    "Sales Cloud",
    "Service Cloud",
    "Marketing Cloud",
    "SRG Digi World",
  ],
};

/* ------------------------------------------------------------------ */
/* Page content: edit the text, links and images here.                */
/* ------------------------------------------------------------------ */

/* Every enquiry button opens the contact form with "Salesforce" preselected. */
const CONTACT_HREF = "/contact?service=Salesforce";
const CTA_LABEL = "Discuss Your Salesforce Requirements";

const logo = "/assets/img/salesforce-original.svg";

/* VERIFY: keep only if the team holds current Salesforce certifications. */
const badge = "Salesforce certified team";

const intro =
  "We help businesses get more value from Salesforce through CRM implementation, configuration, process automation, integrations and reporting. Our approach focuses on aligning Salesforce with your sales, service and customer engagement processes, so teams can work with better visibility and more consistent information.";

const heroImage = {
  src: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1400&q=75",
  alt: "A laptop showing a sales dashboard",
};

/* What SRG does on Salesforce. The first card spans two columns. */
const serviceAreas: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "CRM implementation and configuration",
    icon: Settings2,
    text: "Discovery, implementation and configuration of Salesforce CRM, set up around how your teams already work rather than a generic template.",
  },
  {
    title: "Sales process",
    icon: TrendingUp,
    text: "Lead and opportunity management, with stages and rules that match the way you sell.",
  },
  {
    title: "Service and support",
    icon: Headphones,
    text: "Service processes and customer support workflows, so cases are tracked and resolved consistently.",
  },
  {
    // VERIFY: keep only if the team supports marketing automation.
    title: "Marketing automation",
    icon: Megaphone,
    text: "Campaigns and customer journeys, where marketing automation fits your requirements.",
  },
  {
    title: "Customisation and integrations",
    icon: Puzzle,
    text: "Custom objects, automation and API-based connections to the other systems you rely on.",
  },
  {
    title: "Data and reporting",
    icon: ChartColumn,
    text: "Data migration, data quality and reporting, so dashboards show information your teams can trust.",
  },
  {
    title: "Salesforce and Zoho advisory",
    icon: ArrowLeftRight,
    text: "Integration or migration advice when Salesforce and Zoho need to work together, or one needs to replace the other.",
  },
];

/* The clouds have no logo of their own, so each card shows the Salesforce
   logo next to an icon. VERIFY: list only the clouds you actively support. */
type Product = {
  id: string;
  title: string;
  eyebrow: string;
  desc: string;
  link: string;
  icon: LucideIcon;
};

const products: Product[] = [
  {
    id: "sf-sales-cloud",
    title: "Sales Cloud",
    eyebrow: "A clearer path from lead to loyal customer",
    desc: "Clearer pipelines and forecasts, with automation your reps will actually use.",
    link: "/salesforce/sales-cloud",
    icon: TrendingUp,
  },
  {
    id: "sf-service-cloud",
    title: "Service Cloud",
    eyebrow: "Service that feels human at scale",
    desc: "Faster, more connected support, with every customer conversation in one view.",
    link: "/salesforce/service-cloud",
    icon: Headphones,
  },
  {
    id: "sf-marketing-cloud",
    title: "Marketing Cloud",
    eyebrow: "More relevant marketing, at every stage",
    desc: "Journeys and campaigns that reach the right people at the right moment.",
    link: "/salesforce/marketing-cloud",
    icon: Megaphone,
  },
];

/* SRG's delivery process. The old consultation, custom development,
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
    text: "Review your current Salesforce setup or requirements, the people who use it, your data and the processes it needs to support.",
    includes: ["Consultation", "Process review"],
    photo: "1522202176988-66273c2fd55f",
    alt: "Three people talking through a plan over laptops",
  },
  {
    title: "Design",
    text: "Map objects, sales and service processes, automation, integrations and reports before anything is built.",
    includes: ["Solution design", "Integration planning"],
    photo: "1454165804606-c3d57bc86b40",
    alt: "Hands making notes beside two laptops",
  },
  {
    title: "Implement",
    text: "Configure Salesforce, build customisations and integrations, migrate data and test with your users.",
    includes: ["Implementation", "Custom development", "Third-party integrations", "Data migration"],
    photo: "1498050108023-c5249f4df085",
    alt: "A laptop showing code on a bright desk",
  },
  {
    title: "Support & optimise",
    text: "Support adoption, resolve issues and refine the setup as your sales and service processes change.",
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

export default function SalesforcePage() {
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
                  Salesforce
                </span>
              </nav>
            </HeroItem>

            <HeroItem>
              <p className="mt-10 flex items-center gap-3 text-sm font-medium text-fg-2">
                <Image
                  src={logo}
                  alt="Salesforce logo"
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
                Make <Serif glow={false}>Salesforce</Serif> Work Better for
                Your Business.
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-[30px] text-fg-2">
                {intro}
              </p>
            </HeroItem>

            <HeroItem>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <PrimaryCta>{CTA_LABEL}</PrimaryCta>
                <a href="#services" className={btnSecondary}>
                  See what we do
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
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0"
                />
                {/* The clouds this page covers, as quiet tags on the photo */}
                <ul
                  aria-label="Salesforce clouds we work with"
                  className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 sm:inset-x-6 sm:bottom-6"
                >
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

      {/* 2. SERVICE AREAS: what SRG does on Salesforce */}
      <Reveal>
        <section id="services" className={`scroll-mt-24 ${sectionY}`}>
          <div className={wrap}>
            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
              <div>
                <Label>What we do</Label>
                <h2 className={`mt-4 ${h2}`}>
                  Salesforce, aligned with how your teams <Serif>work</Serif>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
                From the first configuration to clean data and reliable
                reports, we shape Salesforce around your sales, service and
                customer engagement processes.
              </p>
            </div>

            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
              {serviceAreas.map((area, i) => (
                <li
                  key={area.title}
                  className={`group relative isolate flex flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 transition-colors duration-300 hover:border-transparent sm:p-8 ${
                    i === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  {/* Hover colour: brand blue with soft blurred light */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 -z-10 bg-brand opacity-0 transition-opacity duration-500 ${ease} group-hover:opacity-100 motion-reduce:transition-none`}
                  >
                    <span className="absolute -right-16 -top-16 size-48 rounded-full bg-sky-300/50 blur-3xl" />
                    <span className="absolute -bottom-20 -left-12 size-56 rounded-full bg-indigo-900/60 blur-3xl" />
                  </span>
                  <CardWatermark icon={area.icon} />

                  <CardIconRow icon={area.icon} index={i} />
                  <h3
                    className={`mt-10 font-medium leading-snug text-fg transition-colors duration-300 group-hover:text-white ${
                      i === 0 ? "text-2xl sm:text-[1.75rem]" : "text-xl"
                    }`}
                  >
                    {area.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-hover:text-white/85">
                    {area.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      {/* 3. CLOUDS: short product summaries, each linking to its page */}
      <Reveal>
        <section id="products" className={`scroll-mt-24 border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <Label>Salesforce clouds</Label>
            <h2 className={`mt-4 ${h2}`}>
              Clouds we <Serif>implement</Serif>
            </h2>

            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
              {products.map((p, i) => {
                const Icon = p.icon;
                return (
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
                          src={logo}
                          alt=""
                          width={200}
                          height={60}
                          className={`h-24 w-auto max-w-[80%] object-contain transition-transform duration-500 ${ease} group-hover:scale-[1.06] motion-reduce:transition-none`}
                        />
                        <span aria-hidden="true" className="mx-5 h-10 w-px bg-fg/15" />
                        <span
                          className={`grid size-14 place-items-center rounded-2xl border border-line bg-sheet text-brand transition-transform duration-500 ${ease} group-hover:scale-[1.06] motion-reduce:transition-none dark:text-brand-ink`}
                        >
                          <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                        </span>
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
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* 4. DELIVERY PROCESS: heading pinned on the left, stage cards stack on the right */}
      <Reveal>
        <section id="process" className={`scroll-mt-24 border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Label>Our approach</Label>
                <h2 className="mt-4 text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl lg:text-[3.75rem]">
                  How we <Serif glow={false}>work</Serif>
                </h2>
                <p className="mt-6 max-w-md text-pretty text-lg leading-[30px] text-fg-2">
                  We design around your processes first, then configure
                  Salesforce to support them, so your teams get visibility
                  they can act on.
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

      {/* 5. CLOSING CTA: opens the form with Salesforce preselected */}
      <section
        aria-labelledby="salesforce-cta-heading"
        className="px-4 pb-24 pt-8 sm:px-6 lg:pb-32"
      >
        <Reveal>
          <div className="mx-auto max-w-[1600px] rounded-3xl border border-line bg-sheet px-6 py-20 sm:px-12 lg:px-16 lg:py-28 dark:bg-canvas">
            <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
              <h2
                id="salesforce-cta-heading"
                className="text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]"
              >
                Ready to get more from <Serif>Salesforce?</Serif>
              </h2>

              <div>
                <p className="max-w-md text-lg leading-[30px] text-fg-2">
                  Tell us how your teams use Salesforce today and what you
                  want to improve. We&apos;ll suggest a practical next step.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <PrimaryCta>{CTA_LABEL}</PrimaryCta>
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
