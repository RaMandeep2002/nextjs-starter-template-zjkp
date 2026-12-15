import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/Link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Blocks,
  Bot,
  Cloud,
  Code2,
  CodeXml,
  Globe,
  Globe2,
  Headphones,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import {
  HeroItem,
  HeroStagger,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motions";
import {
  ProductLogoCard,
  type LogoProduct,
} from "@/components/ui/ProductLogoCard";
import { ProductCarousel } from "@/components/ui/ProductCarousel";
import { Reveal } from "@/components/ui/Reveal";
import {
  focusRing,
  h2,
  Label,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import {
  MoreServicesList,
  type MoreService,
} from "@/components/sections/MoreServicesList";
import { AppsMark, WebMark, type IconLike } from "@/components/ui/ServiceMarks";

export const metadata: Metadata = {
  // The root layout's template appends the site name.
  title: "Services",
  description:
    "Zoho and Salesforce solutions, custom software development, website development, and business automation and AI from SRG Digi World.",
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

/* The five service lines. Each card answers three questions: the problem
   it solves, what we do, and the result for the business; then lists what
   it includes and links to its own detail page.
   Digital Marketing is left out: add it back only if it is a current
   service line. */
type ServiceLine = {
  title: string;
  href: string;
  logo?: string;
  icon?: IconLike;
  problem: string;
  service: string;
  benefit: string;
  includes: string[];
  /** Large faint icon in the bottom-right corner, as on the About page. */
  watermark: LucideIcon;
};

const serviceLines: ServiceLine[] = [
  {
    title: "Zoho Solutions",
    href: "/zoho",
    watermark: Blocks,
    logo: "/assets/img/zoho.svg",
    problem:
      "Sales, finance and operations run in separate tools, so data is re-entered and nobody sees the full picture.",
    service:
      "We implement, customise and connect the Zoho apps you need, plus the integrations that tie them to the rest of your stack.",
    benefit:
      "One connected platform, less manual work and reports you can trust.",
    includes: [
      "CRM",
      "Creator",
      "Books",
      "Analytics",
      "Desk",
      "Projects",
      "Flow",
      "Inventory",
      "Catalyst",
      "Integrations",
    ],
  },
  {
    title: "Salesforce Solutions",
    href: "/salesforce",
    watermark: Cloud,
    logo: "/assets/img/salesforce-original.svg",
    problem:
      "Your CRM holds data but not your process: teams work around it and reports don't match reality.",
    service:
      "We implement and configure Salesforce around how you sell and serve, automate the routine steps, connect it to your other systems and migrate your data.",
    benefit:
      "A CRM your team adopts, with clean data and reporting leaders can rely on.",
    includes: [
      "CRM implementation",
      "Configuration",
      "Automation",
      "Integrations",
      "Data migration",
      "Reporting",
    ],
  },
  {
    title: "Custom Software Development",
    href: "/custom-development",
    watermark: CodeXml,
    icon: AppsMark,
    problem:
      "Off-the-shelf tools don't fit how you operate, so work ends up in spreadsheets and email.",
    service:
      "We design and build applications, portals and APIs around your workflows, connected to the systems you already use.",
    benefit: "Software that fits your process and grows with your business.",
    includes: [
      "Web applications",
      "Customer and partner portals",
      "ERP and operations apps",
      "APIs",
      "Integrations",
      "Mobile apps",
    ],
  },
  {
    title: "Website Development",
    href: "/website-development",
    watermark: Globe,
    icon: WebMark,
    problem:
      "An outdated or slow website loses visitors and is hard for your team to keep up to date.",
    service:
      "We design, build and look after responsive websites and online stores on a CMS your team can manage.",
    benefit:
      "A fast, easy-to-manage site that makes your business easier to find and choose.",
    includes: [
      "Corporate websites",
      "E-commerce",
      "CMS",
      "Responsive design",
      "Redesigns",
      "Maintenance",
      "Performance",
    ],
  },
  {
    title: "Business Automation & AI",
    href: "/business-automation",
    watermark: Bot,
    icon: Bot,
    problem:
      "Repetitive tasks, manual handoffs and documents that someone has to re-type take up your team's time.",
    service:
      "We automate workflows and add AI where it does useful work, from AI agents to document processing.",
    benefit:
      "Faster processes, fewer errors and more time for work that needs people.",
    includes: [
      "Workflow automation",
      "AI-enabled apps",
      "AI agents",
      "Document automation",
    ],
  },
];

/** Zoho products, shown as a carousel under the service lines. Zoho POS is
    left out of this row on purpose. */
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
    title: "Zoho One",
    kicker: "The full suite",
    description:
      "Connect every team, process, and customer touchpoint in one intelligent business suite.",
    points: [],
    href: "/zoho/zoho-one",
    logo: "/assets/img/zoho-one.svg",
    darkLogo: "/assets/img/zoho-one-dark.svg",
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
  {
    title: "Zoho CRM",
    kicker: "Sales and customers",
    description:
      "Give your sales team a clearer pipeline, better context, and more time for the conversations that matter.",
    points: [],
    href: "/zoho/zoho-crm",
    logo: "/assets/img/zoho-crm.svg",
    darkLogo: "/assets/img/zoho-crm-dark.svg",
  },
  {
    title: "Zoho Creator",
    kicker: "Low-code apps",
    description:
      "Create flexible low-code applications that turn unique processes into a competitive advantage.",
    points: [],
    href: "/zoho/zoho-creator",
    logo: "/assets/img/zoho-creator.svg",
    darkLogo: "/assets/img/zoho-creator-dark.svg",
  },
  {
    title: "Zoho Analytics",
    kicker: "Reporting and BI",
    description:
      "Turn scattered data into the sharp, visual insight your teams need to move with intent.",
    points: [],
    href: "/zoho/zoho-analytics",
    logo: "/assets/img/zoho-analytics.svg",
    darkLogo: "/assets/img/zoho-analytics-dark.svg",
  },
  {
    title: "Zoho Books",
    kicker: "Accounting",
    description:
      "Bring order to your finances with a connected, practical accounting experience.",
    points: [],
    href: "/zoho/zoho-books",
    logo: "/assets/img/zoho-books.svg",
    darkLogo: "/assets/img/zoho-books-dark.svg",
  },
];

/** Salesforce clouds, shown as a carousel under the Zoho products.
    VERIFY: keep only the clouds the team actively supports. */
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

          <HeroItem>
            <div className="mt-12 border-t border-line pt-10 lg:mt-16">
              <p className="max-w-lg text-lg leading-[30px] text-fg-2">
                From the first idea to the systems that keep it running, we
                bring strategy, design, and technology together around your
                goals.
              </p>
            </div>
          </HeroItem>
        </HeroStagger>
      </section>

      {/* =====================================================
          2. CORE SERVICES: logo cards
      ===================================================== */}
      <Reveal>
        <section
          id="core-services"
          className={`scroll-mt-24 overflow-x-clip ${sectionY}`}
        >
          {/* Same width as the shared wrap */}
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-8">
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <Label>What we do</Label>
                <h2 className={`mt-4 ${h2}`}>
                  Five service lines, one <Serif>team</Serif>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
                Each one starts with a business problem. Here is what we do
                about it, and what changes for you.
              </p>
            </div>

            {/* Bento: the two platforms run wide across the top, the three
                build services share the row below */}
            <StaggerGroup
              as="ul"
              className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6"
            >
              {serviceLines.map((s, i) => (
                <StaggerItem
                  as="li"
                  key={s.title}
                  className={`${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} md:[&:last-child:nth-child(odd)]:col-span-2`}
                >
                  <ServiceLineCard line={s} wide={i < 2} />
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Product carousels, each with a "View all" link by its arrows */}
            <ProductGroup
              id="zoho-products"
              title="Zoho products"
              products={zohoProducts}
              viewAll={{
                label: "View all Zoho services",
                href: "/zoho",
              }}
            />
            <ProductGroup
              id="salesforce-clouds"
              title="Salesforce clouds"
              products={salesforceProducts}
              viewAll={{
                label: "View all Salesforce services",
                href: "/salesforce",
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
/** One service line: mark, title, problem / what we do / result, includes. */
function ServiceLineCard({ line, wide }: { line: ServiceLine; wide: boolean }) {
  const Icon = line.icon;
  const Watermark = line.watermark;
  const rows = [
    { label: "The problem", text: line.problem },
    { label: "What we do", text: line.service },
    { label: "The result", text: line.benefit },
  ];
  return (
    <Link
      href={line.href}
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_28px_56px_-30px_rgba(63,86,241,0.55)] focus-visible:border-brand/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 ${
        wide ? "lg:p-10" : ""
      } ${focusRing}`}
    >
      {/* Blue light rising from the top edge on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-[radial-gradient(80%_100%_at_50%_0%,rgba(63,86,241,0.14),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-[radial-gradient(80%_100%_at_50%_0%,rgba(99,120,255,0.26),transparent_70%)]"
      />

      {/* Large faint icon in the corner; tilts and turns brand blue on
          hover */}
      <Watermark
        aria-hidden="true"
        size={wide ? 200 : 160}
        strokeWidth={1}
        className="pointer-events-none absolute -bottom-10 -right-10 -z-10 text-fg opacity-[0.05] transition-[rotate,scale,opacity,color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 group-hover:scale-110 group-hover:text-brand group-hover:opacity-[0.12] motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100"
      />

      {/* Mark + arrow */}
      <div className="flex items-start justify-between gap-4">
        {line.logo ? (
          <span className="flex h-14 items-center rounded-2xl border border-line bg-white px-4 dark:border-transparent">
            <Image
              src={line.logo}
              alt=""
              width={96}
              height={36}
              className="h-7 w-auto object-contain"
            />
          </span>
        ) : (
          Icon && (
            <span className="grid size-14 place-items-center rounded-2xl border border-line bg-white text-brand dark:border-transparent">
              <Icon size={34} strokeWidth={1.5} aria-hidden="true" />
            </span>
          )
        )}
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-[background-color,border-color,color] duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white motion-reduce:transition-none"
        >
          <ArrowUpRight
            size={18}
            strokeWidth={1.75}
            className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </span>
      </div>

      <h3
        className={`mt-8 font-medium tracking-[-0.02em] text-fg ${
          wide ? "text-2xl lg:text-[2rem] lg:leading-tight" : "text-2xl"
        }`}
      >
        {line.title}
      </h3>

      {/* Problem, service, result */}
      <dl className="mt-6 border-t border-line">
        {rows.map((r, i) => (
          <div
            key={r.label}
            className={`grid gap-1 border-b border-line py-4 ${
              wide ? "sm:grid-cols-[8.5rem_1fr] sm:gap-4" : ""
            }`}
          >
            <dt className="text-[13px] font-medium text-fg-3">{r.label}</dt>
            <dd
              className={`text-[15px] leading-[24px] ${
                i === 2 ? "font-medium text-fg" : "text-fg-2"
              }`}
            >
              {r.text}
            </dd>
          </div>
        ))}
      </dl>

      <ul aria-label="Includes" className="mt-6 flex flex-wrap gap-2">
        {line.includes.map((t) => (
          <li
            key={t}
            className="rounded-full border border-line px-3 py-1 text-[13px] text-fg-2"
          >
            {t}
          </li>
        ))}
      </ul>

      <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-fg transition-colors duration-300 group-hover:text-brand dark:group-hover:text-brand-ink">
        Explore {line.title}
      </span>
    </Link>
  );
}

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
  viewAll: { label: string; href: string };
}) {
  const slides = products.map((s, i) => (
    <ProductLogoCard
      key={s.title}
      heading="h4"
      delay={0.15 + Math.min(i, 3) * 0.12}
      product={toProduct(s)}
    />
  ));

  return (
    <ProductCarousel id={id} title={title} slides={slides} viewAll={viewAll} />
  );
}
