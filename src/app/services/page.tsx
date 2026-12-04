import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Globe2,
  Headphones,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import {
  HeroItem,
  HeroStagger,
  SlideIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motions";
import {
  ProductLogoCard,
  type LogoProduct,
} from "@/components/ui/ProductLogoCard";
import { Reveal } from "@/components/ui/Reveal";
import {
  focusRing,
  h2,
  Label,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import { services } from "@/data/services";
import {
  MoreServicesList,
  type MoreService,
} from "@/components/sections/MoreServicesList";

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
  logo?: string;
  /** Variant for dark mode, e.g. black wordmark made white. */
  darkLogo?: string;
  squareLogo?: boolean;
  /** Stands alone, or sits beside a shared platform logo. */
  icon?: LucideIcon;
};

/** The four headline services, shown as cards with their key points. */
const coreServices: CoreService[] = [
  {
    title: "Zoho",
    kicker: "Authorized Partner",
    description:
      "Implement, customise and connect the full Zoho suite, from CRM and Creator to Books and Analytics, so your whole business runs on one platform.",
    points: ["Zoho One rollouts", "Creator apps", "Data migration"],
    href: "/zoho",
    logo: "/assets/img/zoho.svg",
  },
  {
    title: "Salesforce",
    kicker: "Certified experts",
    description:
      "Sales Cloud, Service Cloud and custom Apex work by certified admins and developers, set up so your team actually adopts it.",
    points: ["Sales and Service Cloud", "Apex and Flows", "Integrations"],
    href: "/salesforce",
    logo: "/assets/img/salesforce-original.svg",
    squareLogo: true,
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
    href: "/zoho/zoho-catalyst",
    logo: "/assets/img/zoho-catalyst.svg",
    darkLogo: "/assets/img/zoho-catalyst-dark.svg",
  },
  {
    title: "Zoho POS",
    kicker: "Retail and billing",
    description:
      "Point of sale set up for your stores, with inventory, pricing and payments synced to Zoho Books and Inventory in real time.",
    points: ["Store setup", "Inventory sync", "Books integration"],
    href: "/zoho/zoho-pos",
    logo: "/assets/img/zoho-pos.svg",
    darkLogo: "/assets/img/zoho-pos-dark.svg",
  },
  {
    title: "Zia Agents",
    kicker: "AI agents",
    description:
      "AI agents built on Zoho Zia that answer, qualify and act inside your CRM and apps, trained on your own data and processes.",
    points: ["Agent design", "Custom actions", "CRM workflows"],
    href: "/zoho/zia-agents",
    logo: "/assets/img/zoho-zia.svg",
    darkLogo: "/assets/img/zoho-zia-dark.svg",
  },
];

/** Salesforce clouds, shown as a row of small cards under the Zoho products. */
const salesforceProducts: CoreService[] = [
  {
    title: "Sales Cloud",
    kicker: "Forecasts and automation",
    description:
      "Pipelines, forecasts and automation set up around how your team really sells, so reps spend more time closing.",
    points: ["Pipeline setup", "Forecasting", "Flows"],
    href: "/salesforce/sales-cloud",
    logo: "/assets/img/salesforce-original.svg",
    icon: TrendingUp,
  },
  {
    title: "Service Cloud",
    kicker: "Customer support",
    description:
      "Cases, queues and knowledge connected in one place, so every agent sees the full customer story.",
    points: ["Case management", "Omni-channel", "Knowledge base"],
    href: "/salesforce/service-cloud",
    logo: "/assets/img/salesforce-original.svg",
    icon: Headphones,
  },
  {
    title: "Marketing Cloud",
    kicker: "Journeys and campaigns",
    description:
      "Personalised journeys and campaigns driven by your CRM data, with reporting that ties spend to pipeline.",
    points: ["Journey Builder", "Email campaigns", "Reporting"],
    href: "/salesforce/marketing-cloud",
    logo: "/assets/img/salesforce-original.svg",
    icon: Megaphone,
  },
];

/** Supporting services, shown as a numbered list. */
const moreServices: MoreService[] = [
  {
    title: "CRM implementation and strategy",
    description:
      "Clearer pipelines, connected customer context, and systems your team will use. We map how you sell and support today, then design the CRM around it.",
    points: ["Process mapping", "Pipeline design", "User training"],
    href: "/services/crm-implementation",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "Data and business intelligence",
    description:
      "Bring scattered data together so every decision is grounded in a sharper picture, with dashboards people open every morning.",
    points: ["Data cleanup", "Dashboards and reports", "KPI tracking"],
    href: "/services/data-intelligence",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=70",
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
    href: "/services/app-development",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "Integration and automation",
    description:
      "Connect Zoho, Salesforce and the rest of your tools so data moves on its own and nobody types the same thing twice.",
    points: ["Zoho and Salesforce sync", "API integrations", "Workflows"],
    href: "/services/integration-automation",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "Training and managed support",
    description:
      "Ongoing admin, health checks and training for your Zoho and Salesforce setup, so it keeps up as your business changes.",
    points: ["Admin on demand", "Health checks", "Team training"],
    href: "/services/managed-support",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=70",
  },
];

/** "On this page" links in the hero; ids match the sections below. */
const jumpLinks = [
  {
    label: "Core services",
    href: "#core-services",
    count: coreServices.length,
  },
  {
    label: "Zoho products",
    href: "#zoho-products",
    count: zohoProducts.length,
  },
  {
    label: "Salesforce clouds",
    href: "#salesforce-clouds",
    count: salesforceProducts.length,
  },
  {
    label: "More ways we help",
    href: "#more-services",
    count: moreServices.length,
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* =====================================================
          1. HERO
      ===================================================== */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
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
            <h1 className="mt-8 max-w-5xl text-balance text-[2.75rem] font-medium leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[5.5rem]">
              Everything we set up, build and <Serif>support</Serif>
            </h1>
          </HeroItem>

          <div className="mt-12 grid gap-12 border-t border-line pt-10 lg:mt-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <HeroItem>
              <p className="max-w-lg text-lg leading-[30px] text-fg-2">
                From the first idea to the systems that keep it running, we
                bring strategy, design, and technology together around your
                goals.
              </p>
              <div className="mt-8"></div>
            </HeroItem>

            {/* Jump links to each group of services on this page */}
            <HeroItem>
              <nav aria-labelledby="on-this-page">
                <h2 id="on-this-page" className="text-sm font-medium text-fg-3">
                  On this page
                </h2>
                <ul className="mt-3 border-t border-line">
                  {jumpLinks.map((l, i) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        className={`group flex items-center gap-4 border-b border-line py-4 transition-colors duration-150 ${focusRing}`}
                      >
                        <span className="w-6 font-mono text-sm tabular-nums text-fg-3">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 text-lg font-medium text-fg transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none">
                          {l.label}
                        </span>
                        <span className="text-sm tabular-nums text-fg-3">
                          {l.count}
                        </span>
                        <span className="grid size-8 place-items-center rounded-full border border-line text-fg-3 transition-colors duration-150 group-hover:border-transparent group-hover:bg-amber-300 group-hover:text-neutral-900">
                          <ArrowDown
                            size={16}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </HeroItem>
          </div>
        </HeroStagger>
      </section>

      {/* =====================================================
          2. CORE SERVICES: logo cards
      ===================================================== */}
      <Reveal>
        <section id="core-services" className={`scroll-mt-24 ${sectionY}`}>
          {/* Same width as the shared wrap; four cards fit in one row. */}
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-8">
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

            <StaggerGroup
              as="ul"
              className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6 xl:grid-cols-4"
            >
              {coreServices.map((s, i) => (
                <StaggerItem as="li" key={s.title}>
                  <ProductLogoCard
                    delay={0.15 + i * 0.12}
                    product={{ ...toProduct(s), points: s.points }}
                  />
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Specialist products: three logo cards plus a "view all" tile */}
            <ProductGroup
              id="zoho-products"
              title="Specialist Zoho products"
              products={zohoProducts}
              viewAll={{
                label: "View all Zoho services",
                href: "/zoho",
                category: "Zoho",
              }}
            />
            <ProductGroup
              id="salesforce-clouds"
              title="Salesforce clouds"
              products={salesforceProducts}
              viewAll={{
                label: "View all Salesforce services",
                href: "/salesforce",
                category: "Salesforce",
              }}
            />
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          3. MORE SERVICES: numbered list
      ===================================================== */}
      <Reveal>
        <section
          id="more-services"
          className={`scroll-mt-24 border-t border-line ${sectionY}`}
        >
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

            <MoreServicesList services={moreServices} />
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
/** A service in the shape the logo card takes. */
function toProduct(s: CoreService): LogoProduct {
  return {
    title: s.title,
    desc: s.description,
    link: s.href,
    eyebrow: s.kicker,
    logo: s.logo,
    darkLogo: s.darkLogo,
    squareLogo: s.squareLogo,
    icon: s.icon,
  };
}

function ProductGroup({
  id,
  title,
  products,
  viewAll,
}: {
  id: string;
  title: string;
  products: CoreService[];
  viewAll: { label: string; href: string; category: string };
}) {
  /* Products in this platform that the row above does not already show. */
  const shown = new Set(products.map((p) => p.title));
  const all = services.filter((s) => s.category === viewAll.category);
  const others = all.filter((s) => !shown.has(s.title)).map((s) => s.title);

  return (
    <>
      {/* A full-width rule and a large heading, so each group reads as its own
          section */}
      <div
        id={id}
        className="mt-20 scroll-mt-24 border-t border-line pt-12 lg:mt-28 lg:pt-16"
      >
        <SlideIn from="left">
          <h3 className="text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-fg sm:text-4xl lg:text-5xl">
            {title}
          </h3>
        </SlideIn>
      </div>
      <StaggerGroup
        as="ul"
        className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:gap-6 xl:grid-cols-4"
      >
        {products.map((s, i) => (
          <StaggerItem as="li" key={s.title}>
            <ProductLogoCard
              heading="h4"
              delay={0.15 + i * 0.12}
              product={toProduct(s)}
            />
          </StaggerItem>
        ))}
        <StaggerItem as="li">
          <Link
            href={viewAll.href}
            className={`group relative isolate flex h-full min-h-64 flex-col overflow-hidden rounded-3xl bg-brand p-6 text-white transition-colors duration-300 hover:bg-brand-hover sm:p-7 ${focusRing}`}
          >
            {/* Oversized outline arrow as a quiet backdrop; drifts on hover. */}
            <ArrowUpRight
              aria-hidden="true"
              size={220}
              strokeWidth={0.75}
              className="pointer-events-none absolute -bottom-12 -right-12 -z-10 text-white/10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3 group-hover:translate-x-3 motion-reduce:transition-none"
            />

            <span className="flex items-baseline gap-2">
              <span className="text-5xl font-medium leading-none tracking-[-0.03em] tabular-nums">
                {all.length}
              </span>
              <span className="text-sm text-white/70">
                {viewAll.category} services
              </span>
            </span>

            {others.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {others.map((t) => (
                  <li
                    key={t}
                    className="flex h-7 items-center rounded-full bg-white/10 px-2.5 text-[13px] text-white/90"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            )}

            <span className="mt-auto flex items-end justify-between gap-4 pt-8">
              <span className="text-xl font-medium leading-tight tracking-[-0.02em]">
                {viewAll.label}
              </span>
              {/* Arrow circle; the arrow exits top-right and a new one enters. */}
              <span
                aria-hidden="true"
                className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-amber-300 text-neutral-900 transition-colors duration-300 group-hover:bg-amber-400"
              >
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-6 group-hover:translate-x-6 motion-reduce:transition-none"
                />
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.75}
                  className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:transition-none"
                />
              </span>
            </span>
          </Link>
        </StaggerItem>
      </StaggerGroup>
    </>
  );
}
