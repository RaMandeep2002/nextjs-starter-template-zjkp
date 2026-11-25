import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Code2, Globe2 } from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import { HeroItem, HeroStagger } from "@/components/Motions";
import { Reveal } from "@/components/ui/Reveal";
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

export const metadata: Metadata = {
  // The root layout's template appends the site name.
  title: "Services",
  description:
    "Zoho, Salesforce, custom software and website development, plus data, cloud, security and app design services from SRG Digi World.",
};

/* ---------------- Data ---------------- */
type CoreService = {
  title: string;
  kicker: string;
  description: string;
  points: string[];
  href: string;
} & ({ logo: string; icon?: never } | { icon: LucideIcon; logo?: never });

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

/** Supporting services, shown as a numbered list. */
const moreServices: {
  title: string;
  description: string;
  points: string[];
  href: string;
}[] = [
  {
    title: "CRM implementation and strategy",
    description:
      "Clearer pipelines, connected customer context, and systems your team will use. We map how you sell and support today, then design the CRM around it.",
    points: ["Process mapping", "Pipeline design", "User training"],
    href: "/salesforce",
  },
  {
    title: "Data and business intelligence",
    description:
      "Bring scattered data together so every decision is grounded in a sharper picture, with dashboards people open every morning.",
    points: ["Data cleanup", "Dashboards and reports", "KPI tracking"],
    href: "/zoho",
  },
  {
    title: "Cloud and infrastructure",
    description:
      "Reliable foundations that keep your tools, teams, and customers moving. Hosting, deployments and monitoring handled properly.",
    points: ["Cloud hosting", "CI/CD pipelines", "Monitoring"],
    href: "/contact",
  },
  {
    title: "Data security and compliance",
    description:
      "Practical safeguards that protect sensitive information without slowing people down: access control, audits and sensible policies.",
    points: ["Access control", "Security audits", "Backups"],
    href: "/contact",
  },
  {
    title: "App development and UI/UX",
    description:
      "Useful, intuitive products designed around the people who rely on them every day, from first wireframe to shipped app.",
    points: ["Wireframes and prototypes", "Design systems", "Mobile-ready apps"],
    href: "/website-development",
  },
];

const projects = siteConfig.stats.find((s) => s.label === "Projects Delivered");

const highlights = [
  { value: String(coreServices.length + moreServices.length), label: "Service areas" },
  ...(projects ? [{ value: `${projects.value}${projects.suffix}`, label: "Projects delivered" }] : []),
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
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-fg-3">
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
                <Link href="/contact" className={btnPrimary}>
                  Talk to our team
                  <ArrowUpRight size={16} strokeWidth={1.75} />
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
                  <div key={h.label} className="flex items-baseline justify-between gap-6 py-6">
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
                  className="grid gap-4 border-b border-line py-8 lg:grid-cols-[64px_1.1fr_1.4fr_1fr] lg:gap-8 lg:py-10"
                >
                  <span className="font-mono text-sm tabular-nums text-fg-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg">{s.title}</h3>
                  <p className="text-[15px] leading-[24px] text-fg-2">{s.description}</p>
                  <div className="flex flex-col gap-4 lg:items-end">
                    <ul className="flex flex-wrap gap-2 lg:justify-end">
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="flex h-8 items-center rounded-full border border-line px-3 text-sm text-fg-2"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={s.href}
                      className={`group inline-flex items-center gap-2 rounded text-sm font-medium text-fg ${focusRing}`}
                    >
                      Learn more
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="text-fg-3 transition-colors duration-150 group-hover:text-fg"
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
        <span className="absolute right-4 top-4 text-sm text-fg-3">{service.kicker}</span>
        {service.logo ? (
          <Image
            src={service.logo}
            alt={`${service.title} logo`}
            width={200}
            height={90}
            className="h-16 w-auto object-contain sm:h-20"
          />
        ) : (
          Icon && <Icon size={48} strokeWidth={1.25} className="text-fg-2" />
        )}
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-6 sm:pb-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-3xl font-medium tracking-[-0.02em] text-fg">{service.title}</h3>
          <ArrowUpRight
            size={20}
            strokeWidth={1.5}
            className="mt-2 shrink-0 text-fg-3 transition-colors duration-150 group-hover:text-fg"
          />
        </div>
        <p className="mt-3 flex-1 text-[15px] leading-[24px] text-fg-2">{service.description}</p>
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
