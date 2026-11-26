import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Code2, Globe2 } from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import { HeroItem, HeroStagger } from "@/components/Motions";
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
  // The root layout's template appends the site name.
  title: "Services",
  description:
    "Zoho, Salesforce, Zoho Catalyst, Zoho POS, Zia Agents, custom software and website development, plus data, cloud, security and app design services from SRG Digi World.",
};

/* ---------------- Data ---------------- */
type CoreService = {
  title: string;
  kicker: string;
  description: string;
  points: string[];
  href: string;
} & (
  | {
      logo: string;
      /** Variant for dark mode, e.g. black wordmark made white. */ darkLogo?: string;
      icon?: never;
    }
  | { icon: LucideIcon; logo?: never; darkLogo?: never }
);

/** The four headline services, shown as big cards. */
const coreServices: CoreService[] = [
  {
    title: "Zoho",
    kicker: "Advanced Partner",
    description:
      "Implement, customise and connect the full Zoho suite, from CRM and Creator to Books and Analytics, so your whole business runs on one platform.",
    points: ["Zoho One rollouts", "Creator apps", "Data migration"],
    href: "/zoho/zoho-one",
    logo: "/assets/img/zoho.svg",
  },
  {
    title: "Salesforce",
    kicker: "Certified experts",
    description:
      "Sales Cloud, Service Cloud and custom Apex work by certified admins and developers, set up so your team actually adopts it.",
    points: ["Sales and Service Cloud", "Apex and Flows", "Integrations"],
    href: "/salesforce/sales-cloud",
    logo: "/assets/img/salesforce-original.svg",
  },
  {
    title: "Custom development",
    kicker: "Built for your workflow",
    description:
      "Purpose-built software, portals and integrations that turn complex processes into a competitive advantage.",
    points: ["Web apps and portals", "API integrations", "Automation"],
    href: "/custom-development",
    icon: Code2,
  },
  {
    title: "Website development",
    kicker: "Design and engineering",
    description:
      "Fast, accessible Next.js websites that look sharp, rank well and make your business easier to choose.",
    points: ["UI and UX design", "Next.js builds", "SEO and performance"],
    href: "/website-development",
    icon: Globe2,
  },
];

/** Specialist Zoho products, shown as a row of three cards under the core four. */
const zohoProducts: CoreService[] = [
  {
    title: "Zoho Catalyst",
    kicker: "Serverless apps",
    description:
      "Custom apps and backends on Zoho's serverless platform: functions, data store and jobs that plug straight into the rest of your Zoho stack.",
    points: [
      "Functions and AppSail",
      "Data Store and Cron",
      "Custom integrations",
    ],
    href: "/contact",
    logo: "/assets/img/zoho-catalyst.svg",
    darkLogo: "/assets/img/zoho-catalyst-dark.svg",
  },
  {
    title: "Zoho POS",
    kicker: "Retail and billing",
    description:
      "Point of sale set up for your stores, with inventory, pricing and payments synced to Zoho Books and Inventory in real time.",
    points: ["Store setup", "Inventory sync", "Books integration"],
    href: "/contact",
    logo: "/assets/img/zoho-pos.svg",
    darkLogo: "/assets/img/zoho-pos-dark.svg",
  },
  {
    title: "Zia Agents",
    kicker: "AI agents",
    description:
      "AI agents built on Zoho Zia that answer, qualify and act inside your CRM and apps, trained on your own data and processes.",
    points: ["Agent design", "Custom actions", "CRM workflows"],
    href: "/contact",
    logo: "/assets/img/zoho-zia.svg",
    darkLogo: "/assets/img/zoho-zia-dark.svg",
  },
];

/** Supporting services, shown as a numbered list. */
const moreServices: {
  title: string;
  description: string;
  points: string[];
  href: string;
  /** Background photo revealed when the row is hovered. */
  image: string;
}[] = [
  {
    title: "CRM implementation and strategy",
    description:
      "Clearer pipelines, connected customer context, and systems your team will use. We map how you sell and support today, then design the CRM around it.",
    points: ["Process mapping", "Pipeline design", "User training"],
    href: "/salesforce",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "Data and business intelligence",
    description:
      "Bring scattered data together so every decision is grounded in a sharper picture, with dashboards people open every morning.",
    points: ["Data cleanup", "Dashboards and reports", "KPI tracking"],
    href: "/zoho",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "Cloud and infrastructure",
    description:
      "Reliable foundations that keep your tools, teams, and customers moving. Hosting, deployments and monitoring handled properly.",
    points: ["Cloud hosting", "CI/CD pipelines", "Monitoring"],
    href: "/contact",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "Data security and compliance",
    description:
      "Practical safeguards that protect sensitive information without slowing people down: access control, audits and sensible policies.",
    points: ["Access control", "Security audits", "Backups"],
    href: "/contact",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "App development and UI/UX",
    description:
      "Useful, intuitive products designed around the people who rely on them every day, from first wireframe to shipped app.",
    points: [
      "Wireframes and prototypes",
      "Design systems",
      "Mobile-ready apps",
    ],
    href: "/website-development",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1600&q=70",
  },
];

const projects = siteConfig.stats.find((s) => s.label === "Projects Delivered");

const highlights = [
  {
    value: String(
      coreServices.length + zohoProducts.length + moreServices.length,
    ),
    label: "Service areas",
  },
  ...(projects
    ? [
        {
          value: `${projects.value}${projects.suffix}`,
          label: "Projects delivered",
        },
      ]
    : []),
  { value: "24h", label: "Typical reply time" },
];

export default function ServicesPage() {
  return (
    <div>
      {/* =====================================================
          1. HERO
      ===================================================== */}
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
                <span aria-current="page" className="text-fg-2">
                  Services
                </span>
              </nav>
            </HeroItem>

            <HeroItem>
              <h1 className="mt-8 text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]">
                Everything we set up, build and <Serif>support</Serif>
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="mt-6 max-w-xl text-lg leading-[30px] text-fg-2">
                From the first idea to the systems that keep it running, we
                bring strategy, design, and technology together around your
                goals.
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
                <a href="#core-services" className={btnSecondary}>
                  Browse services
                </a>
              </div>
            </HeroItem>
          </HeroStagger>

          <HeroStagger>
            <HeroItem>
              <dl className="divide-y divide-line border-y border-line lg:ml-auto lg:max-w-sm">
                {highlights.map((h) => (
                  <div
                    key={h.label}
                    className="flex items-baseline justify-between gap-6 py-6"
                  >
                    <dt className="text-[15px] text-fg-2">{h.label}</dt>
                    <dd className="text-5xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
                      {h.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </HeroItem>
          </HeroStagger>
        </div>
      </section>

      {/* =====================================================
          2. CORE SERVICES: big cards
      ===================================================== */}
      <Reveal>
        <section id="core-services" className={`scroll-mt-24 ${sectionY}`}>
          <div className={wrap}>
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <Label>Core services</Label>
                <h2 className={`mt-4 ${h2}`}>
                  The four things we do <Serif>best</Serif>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
                Most of our clients start with one of these. Each is delivered
                by a certified team.
              </p>
            </div>

            <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6">
              {coreServices.map((s) => (
                <li key={s.title}>
                  <CoreCard service={s} />
                </li>
              ))}
            </ul>

            {/* Specialist Zoho products */}
            <div className="mt-16 flex items-center gap-4 lg:mt-20">
              <h3 className="shrink-0 text-sm font-medium text-fg-2">
                Specialist Zoho products
              </h3>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </div>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {zohoProducts.map((s) => (
                <li key={s.title}>
                  <CoreCard service={s} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          3. MORE SERVICES: numbered list
      ===================================================== */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <Label>More ways we help</Label>
                <h2 className={`mt-4 ${h2}`}>
                  Everything around the <Serif>core</Serif>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
                Supporting services that make your platforms faster, safer and
                easier to use.
              </p>
            </div>

            <ol className="mt-12 border-t border-line lg:mt-16">
              {moreServices.map((s, i) => (
                <li
                  key={s.title}
                  /* Hover (or keyboard focus inside) expands the row and fades
                     in the service photo behind it. */
                  className="group/row relative isolate grid gap-4 overflow-hidden border-b border-line px-4 py-8 transition-[padding,border-radius,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rounded-3xl hover:border-transparent hover:py-14 focus-within:rounded-3xl focus-within:border-transparent focus-within:py-14 motion-reduce:transition-none lg:grid-cols-[64px_1.1fr_1.4fr_1fr] lg:gap-8 lg:px-8 lg:py-10 lg:hover:py-20 lg:focus-within:py-20"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/row:opacity-100 group-focus-within/row:opacity-100 motion-reduce:transition-none"
                  >
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 1280px, 100vw"
                      className="scale-110 object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:scale-100 group-focus-within/row:scale-100 motion-reduce:transition-none"
                    />
                    {/* Scrim keeps the white text readable on any photo. */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/45" />
                  </div>

                  <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-hover/row:text-white/70 group-focus-within/row:text-white/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg transition-[color,font-size] duration-300 group-hover/row:text-white group-focus-within/row:text-white lg:group-hover/row:text-3xl lg:group-focus-within/row:text-3xl">
                    {s.title}
                  </h3>
                  <p className="text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-hover/row:text-white/80 group-focus-within/row:text-white/80">
                    {s.description}
                  </p>
                  <div className="flex flex-col gap-4 lg:items-end">
                    <ul className="flex flex-wrap gap-2 lg:justify-end">
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="flex h-8 items-center rounded-full border border-line px-3 text-sm text-fg-2 transition-colors duration-300 group-hover/row:border-white/30 group-hover/row:bg-white/10 group-hover/row:text-white group-focus-within/row:border-white/30 group-focus-within/row:bg-white/10 group-focus-within/row:text-white"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={s.href}
                      className={`group inline-flex items-center gap-2 rounded text-sm font-medium text-fg transition-colors duration-300 group-hover/row:text-white group-focus-within/row:text-white ${focusRing}`}
                    >
                      Learn more
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="text-fg-3 transition-[color,transform] duration-300 group-hover:text-fg group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-white group-focus-within/row:text-white"
                      />
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          4. FINAL CTA
      ===================================================== */}
      <FinalCta />
    </div>
  );
}

/* ---------------- Pieces ---------------- */
function CoreCard({ service }: { service: CoreService }) {
  const Icon = service.icon;
  return (
    <Link
      href={service.href}
      className={`group flex h-full flex-col rounded-3xl border border-line bg-sheet p-2 transition-colors duration-150 hover:border-fg/20 ${focusRing}`}
    >
      {/* Visual panel: the platform's own logo, or a plain line icon */}
      <div className="relative flex h-56 items-center justify-center rounded-2xl bg-canvas sm:h-64">
        <span className="absolute right-4 top-4 text-sm text-fg-3">
          {service.kicker}
        </span>
        {service.logo ? (
          <>
            <Image
              src={service.logo}
              alt={`${service.title} logo`}
              width={200}
              height={90}
              className={`h-16 w-auto object-contain sm:h-20 ${service.darkLogo ? "dark:hidden" : ""}`}
            />
            {service.darkLogo && (
              <Image
                src={service.darkLogo}
                alt={`${service.title} logo`}
                width={200}
                height={90}
                className="hidden h-16 w-auto object-contain dark:block sm:h-20"
              />
            )}
          </>
        ) : (
          Icon && <Icon size={48} strokeWidth={1.25} className="text-fg-2" />
        )}
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-6 sm:pb-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-3xl font-medium tracking-[-0.02em] text-fg">
            {service.title}
          </h3>
          <ArrowUpRight
            size={20}
            strokeWidth={1.5}
            className="mt-2 shrink-0 text-fg-3 transition-colors duration-150 group-hover:text-fg"
          />
        </div>
        <p className="mt-3 flex-1 text-[15px] leading-[24px] text-fg-2">
          {service.description}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {service.points.map((p) => (
            <li
              key={p}
              className="flex h-8 items-center rounded-full border border-line px-3 text-sm text-fg-2"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
