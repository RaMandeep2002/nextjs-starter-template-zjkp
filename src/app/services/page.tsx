import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Globe2,
  LayoutDashboard,
  LockKeyhole,
  ServerCog,
  Smartphone,
} from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import FinalCta from "@/components/sections/FinalCTA";
import {
  CountUp,
  DriftBlob,
  HeroItem,
  HeroStagger,
  ImageReveal,
  Lift,
  SlideIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motions";

export const metadata: Metadata = {
  title: "Services | SRG Digi World",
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
  accent: string;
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
    accent: "#E42527",
    logo: "/assets/img/zoho.svg",
  },
  {
    title: "Salesforce",
    kicker: "Certified experts",
    description:
      "Sales Cloud, Service Cloud and custom Apex work by certified admins and developers, set up so your team actually adopts it.",
    points: ["Sales & Service Cloud", "Apex & Flows", "Integrations"],
    href: "/salesforce/sales-cloud",
    accent: "#00A1E0",
    logo: "/assets/img/salesforce-original.svg",
  },
  {
    title: "Custom Development",
    kicker: "Built for your workflow",
    description:
      "Purpose-built software, portals and integrations that turn complex processes into a competitive advantage.",
    points: ["Web apps & portals", "API integrations", "Automation"],
    href: "/custom-development",
    accent: "#3F56F1",
    icon: Code2,
  },
  {
    title: "Website Development",
    kicker: "Design + engineering",
    description:
      "Fast, accessible Next.js websites that look sharp, rank well and make your business easier to choose.",
    points: ["UI/UX design", "Next.js builds", "SEO & performance"],
    href: "/website-development",
    accent: "#a3ff12",
    icon: Globe2,
  },
];

/** Supporting services, shown as alternating left/right rows. */
const moreServices: {
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  href: string;
}[] = [
  {
    title: "CRM Implementation & Strategy",
    description:
      "Clearer pipelines, connected customer context, and systems your team will use. We map how you sell and support today, then design the CRM around it.",
    points: ["Process mapping", "Pipeline design", "User training"],
    icon: LayoutDashboard,
    href: "/salesforce",
  },
  {
    title: "Data & Business Intelligence",
    description:
      "Bring scattered data together so every decision is grounded in a sharper picture, with dashboards people open every morning.",
    points: ["Data cleanup", "Dashboards & reports", "KPI tracking"],
    icon: BarChart3,
    href: "/zoho",
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "Reliable foundations that keep your tools, teams, and customers moving. Hosting, deployments and monitoring handled properly.",
    points: ["Cloud hosting", "CI/CD pipelines", "Monitoring"],
    icon: ServerCog,
    href: "/contact",
  },
  {
    title: "Data Security & Compliance",
    description:
      "Practical safeguards that protect sensitive information without slowing people down: access control, audits and sensible policies.",
    points: ["Access control", "Security audits", "Backups"],
    icon: LockKeyhole,
    href: "/contact",
  },
  {
    title: "App Development & UI/UX",
    description:
      "Useful, intuitive products designed around the people who rely on them every day, from first wireframe to shipped app.",
    points: ["Wireframes & prototypes", "Design systems", "Mobile-ready apps"],
    icon: Smartphone,
    href: "/website-development",
  },
];

const highlights = [
  {
    value: String(coreServices.length + moreServices.length),
    label: "Service areas",
  },
  { value: "250+", label: "Projects delivered" },
  { value: "24h", label: "Typical reply time" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

export default function ServicesPage() {
  return (
    <div className="min-h-screen p-3 transition-colors duration-500 sm:p-5">
      <div className="relative isolate mx-auto max-w-560 overflow-hidden">
        {/* =====================================================
            1. PAGE BANNER
        ===================================================== */}
        <section className="relative overflow-hidden rounded-[2rem] bg-[#0b1220] p-4 pb-40 pt-36 text-white sm:pt-44">
          <Image
            src="/images/hero-1.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="absolute inset-0 object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0b1220] via-[#0b1220]/85 to-[#0b1220]/40"
          />
          <DriftBlob className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-[#3F56F1]/30 blur-[120px]" />
          <DriftBlob className="pointer-events-none absolute -bottom-40 left-0 h-[26rem] w-[26rem] rounded-full bg-[#a3ff12]/10 blur-[120px]" />

          <Container className="relative z-10">
            <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
              <HeroStagger>
                <HeroItem>
                  <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-2 text-sm text-slate-300"
                  >
                    <Link
                      href="/"
                      className={`rounded-full hover:text-white ${focusRing}`}
                    >
                      Home
                    </Link>
                    <span className="opacity-40">/</span>
                    <span className="font-semibold text-white">Services</span>
                  </nav>
                </HeroItem>

                <HeroItem>
                  <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                    How we help you build what&apos;s next.
                  </h1>
                </HeroItem>

                <HeroItem>
                  <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                    From the first idea to the systems that keep it running, we
                    bring strategy, design, and technology together around your
                    goals.
                  </p>
                </HeroItem>

                <HeroItem>
                  <div className="mt-10 flex flex-wrap items-center gap-5">
                    <Link
                      href="/contact"
                      className={`group inline-flex h-14 items-center gap-3 rounded-full bg-[#a3ff12] py-1 pl-7 pr-1 text-sm font-bold text-slate-950 transition-colors hover:bg-[#b7ff45] ${focusRing}`}
                    >
                      Talk to our team
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight size={18} />
                      </span>
                    </Link>
                    <a
                      href="#core-services"
                      className={`rounded-full text-sm font-semibold text-slate-300 underline-offset-4 hover:text-white hover:underline ${focusRing}`}
                    >
                      Browse services ↓
                    </a>
                  </div>
                </HeroItem>
              </HeroStagger>

              <ImageReveal
                delay={0.3}
                className="w-full lg:ml-auto lg:max-w-md"
              >
                <dl className="divide-y divide-white/10 rounded-[2rem] border border-white/10 bg-white/[0.05] px-8 py-4">
                  {highlights.map((h) => (
                    <div
                      key={h.label}
                      className="flex flex-col-reverse gap-1 py-6"
                    >
                      <dt className="text-sm font-medium text-slate-300">
                        {h.label}
                      </dt>
                      <dd className="text-5xl font-bold tracking-tight text-[#a3ff12]">
                        <CountUp value={h.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </ImageReveal>
            </div>
          </Container>
        </section>

        {/* =====================================================
            2. CORE SERVICES: big cards
        ===================================================== */}
        <Section
          id="core-services"
          className="relative z-20 scroll-mt-24 py-0"
        >
          <div className="mx-3 px-4 py-20 sm:mx-5 sm:py-24">
            <Container>
              <SectionHeading
                eyebrow="Core services"
                title="The four things we do best."
                text="Most of our clients start with one of these. Each is delivered by a certified, senior team."
                align="center"
              />

              <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2">
                {coreServices.map((s, i) => (
                  <StaggerItem key={s.title} className="h-full">
                    <Lift className="h-full" y={-8}>
                      <CoreCard service={s} index={i} />
                    </Lift>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </Container>
          </div>
        </Section>

        {/* =====================================================
            3. MORE SERVICES: alternating rows
        ===================================================== */}
        <Section className="px-3 pt-6 sm:px-5">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-white px-4 py-20 dark:bg-[#0b1220] sm:py-28">


            <Container>
              <SectionHeading
                eyebrow="More ways we help"
                title="Everything around the core, covered."
                text="Supporting services that make your platforms faster, safer and easier to use."
                align="center"
              />

              <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
                {moreServices.map((s, i) => (
                  <ServiceRow
                    key={s.title}
                    service={s}
                    index={i}
                    reverse={i % 2 === 1}
                  />
                ))}
              </div>
            </Container>
          </div>
        </Section>

        {/* =====================================================
            4. FINAL CTA
        ===================================================== */}
        <Section className="px-3 pb-8 pt-6 sm:px-5">
          <FinalCta />
        </Section>
      </div>
    </div>
  );
}

/* ---------------- Pieces ---------------- */
function CoreCard({ service, index }: { service: CoreService; index: number }) {
  const Icon = service.icon;
  return (
    <Link
      href={service.href}
      style={{ ["--accent" as string]: service.accent }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-black/5 bg-white p-3 transition-[border-color,box-shadow] duration-500 hover:border-[color:var(--accent)]/40 hover:shadow-[0_30px_60px_-35px_var(--accent)] dark:border-white/10 dark:bg-[#11111a] ${focusRing}`}
    >
      {/* Visual panel */}
      <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-[1.5rem] bg-slate-50 sm:h-64 dark:bg-white/[0.03]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(rgb(15_23_42/0.08)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)] dark:bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--accent)] opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
        />
        <span className="absolute left-5 top-5 text-sm font-bold tabular-nums text-slate-400">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-5 top-5 rounded-full border border-black/5 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-600 backdrop-blur dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
          {service.kicker}
        </span>

        {service.logo ? (
          <span className="relative rounded-3xl bg-white px-8 py-6 shadow-sm ring-1 ring-black/5 transition-transform duration-500 group-hover:scale-105">
            <Image
              src={service.logo}
              alt={`${service.title} logo`}
              width={200}
              height={90}
              className="h-16 w-auto object-contain sm:h-20"
            />
          </span>
        ) : (
          Icon && (
            <span className="relative grid size-28 place-items-center rounded-[2rem] bg-[color:var(--accent)] text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
              <Icon
                size={48}
                strokeWidth={1.6}
                className={
                  service.accent === "#a3ff12" ? "text-slate-950" : undefined
                }
              />
            </span>
          )
        )}
      </div>

      {/* Copy */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-7 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {service.title}
          </h3>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[#3F56F1] group-hover:text-white dark:border-white/15 dark:group-hover:bg-[#a3ff12] dark:group-hover:text-slate-950">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-600 dark:text-neutral-400">
          {service.description}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {service.points.map((p) => (
            <li
              key={p}
              className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:bg-white/5 dark:text-slate-300"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

function ServiceRow({
  service,
  index,
  reverse,
}: {
  service: (typeof moreServices)[number];
  index: number;
  reverse: boolean;
}) {
  const Icon = service.icon;
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      {/* Text */}
      <SlideIn
        from={reverse ? "right" : "left"}
        className={reverse ? "lg:order-2" : undefined}
      >
        <span className="text-sm font-bold tabular-nums text-[#3F56F1] dark:text-[#a3ff12]">
          {num} / {String(moreServices.length).padStart(2, "0")}
        </span>
        <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {service.title}
        </h3>
        <p className="mt-5 max-w-lg text-base leading-8 text-slate-600 sm:text-lg dark:text-neutral-400">
          {service.description}
        </p>
        <ul className="mt-7 grid gap-3">
          {service.points.map((p) => (
            <li
              key={p}
              className="flex items-center gap-3 text-[15px] font-medium text-slate-800 dark:text-slate-200"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#3F56F1]/10 text-[#3F56F1] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                <Check size={14} strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <Link
          href={service.href}
          className={`group mt-9 inline-flex items-center gap-2 rounded-full text-sm font-bold text-[#3F56F1] dark:text-[#a3ff12] ${focusRing}`}
        >
          Learn more
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
          />
        </Link>
      </SlideIn>

      {/* Visual */}
      <SlideIn
        from={reverse ? "left" : "right"}
        delay={0.1}
        className={reverse ? "lg:order-1" : undefined}
      >
        <div className="group relative isolate aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#0b1220] ring-1 ring-black/5 dark:ring-white/10">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage:
                "radial-gradient(ellipse at center, black 30%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            }}
          />
          <div
            aria-hidden="true"
            className={`absolute -z-10 size-72 rounded-full blur-[90px] transition-opacity duration-700 group-hover:opacity-100 ${
              reverse
                ? "-right-16 -top-16 bg-[#a3ff12]/25 opacity-70"
                : "-left-16 -bottom-16 bg-[#3F56F1]/50 opacity-80"
            }`}
          />

          {/* Giant number watermark */}
          <span
            aria-hidden="true"
            className="absolute -bottom-8 right-4 select-none text-[10rem] font-bold leading-none tracking-tighter text-white/[0.06] sm:text-[13rem]"
          >
            {num}
          </span>

          {/* Icon */}
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid size-28 place-items-center rounded-[2rem] border border-white/15 bg-white/10 text-[#a3ff12] shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:size-32">
              <Icon size={52} strokeWidth={1.5} />
            </span>
          </div>

          {/* Floating chips */}
          <ul className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2">
            {service.points.map((p) => (
              <li
                key={p}
                className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 backdrop-blur"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </SlideIn>
    </article>
  );
}
