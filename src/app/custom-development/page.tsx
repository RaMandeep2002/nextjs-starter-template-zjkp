import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  Check,
  LayoutDashboard,
  Mail,
  Plug,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CardIconRow, CardWatermark } from "@/components/ui/CardIcon";
import { HeroItem, HeroStagger } from "@/components/Motions";
import { HeroImage, type HeroPhoto } from "@/components/ui/HeroImage";
import { Reveal } from "@/components/ui/Reveal";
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

/* ------------------------------------------------------------------ */
/* Page content: edit the text and links here.                        */
/* ------------------------------------------------------------------ */

const title = "Custom Software Development";

const intro =
  "When standard software cannot fully support your processes, a tailored application can bridge the gap. SRG Digi World designs and develops business applications, customer and partner portals, workflow tools and system integrations that help teams manage work more effectively.";

/* Every enquiry button opens the contact form with "Custom development"
   preselected. */
const CONTACT_HREF = "/contact?service=Custom%20development";
/* Hero photo, beside the text. React code on screen, next to the React logo (free Unsplash photo). */
const heroPhoto: HeroPhoto = {
  src: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1400&q=75",
  position: "60% 50%",
};

const CTA_LABEL = "Discuss a Custom Solution";

/* Solution areas. The first card spans two columns. */
const solutions: {
  title: string;
  text: string;
  icon: LucideIcon;
  link?: { label: string; href: string };
}[] = [
  {
    title: "Customer, client and partner portals",
    icon: Users,
    text: "Secure portals where customers, clients and partners can see their own records, submit requests and download documents, without emailing your team.",
  },
  {
    title: "Vendor and supplier management",
    icon: Truck,
    text: "Applications for onboarding vendors, tracking suppliers and handling purchase requests and approvals.",
  },
  {
    title: "ERP and operational workflows",
    icon: Boxes,
    text: "Applications that run day-to-day operations, from orders and stock to jobs, approvals and hand-offs.",
  },
  {
    title: "Web applications and dashboards",
    icon: LayoutDashboard,
    text: "Browser-based tools and dashboards that bring your data and tasks into one place.",
  },
  {
    title: "APIs and third-party integrations",
    icon: Plug,
    text: "APIs and integrations that keep data moving between the systems you already use.",
  },
  {
    // VERIFY: keep only if the team currently delivers mobile apps.
    title: "Mobile applications",
    icon: Smartphone,
    text: "Mobile apps for teams in the field or customers on the go, where the project calls for one.",
  },
  {
    title: "AI-enabled applications",
    icon: Sparkles,
    text: "Applications and intelligent workflows that use AI to classify, summarise, draft or route work.",
    link: { label: "Business Automation & AI", href: "/business-automation" },
  },
];

/* VERIFY: list only technologies in the team's current delivery work.
   These are examples, not a promise that every project uses all of them. */
const technologies: { name: string; href?: string }[] = [
  { name: "React.js" },
  { name: "Node.js" },
  { name: "Express.js" },
  { name: "PHP" },
  { name: "Zoho Creator", href: "/zoho/zoho-creator" },
  { name: "Zoho Catalyst", href: "/zoho/zoho-catalyst" },
  { name: "REST APIs" },
];

const process = [
  {
    title: "Discover",
    text: "We understand your goals, workflows, technical requirements and the problems your software needs to solve.",
  },
  {
    title: "Design",
    text: "We map the data, screens, user roles and integrations, and agree the scope before development starts.",
  },
  {
    title: "Develop",
    text: "We build and test your solution using suitable technologies and proven development practices.",
  },
  {
    title: "Deploy & improve",
    text: "We launch your application, monitor its performance and help you refine it as your business evolves.",
  },
];

const assurances = [
  "No commitment required",
  "Response within 24 hours",
  "Free first consultation",
];

/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title,
  description:
    "Custom business applications, portals, workflow tools and integrations from SRG Digi World, for processes standard software cannot fully support.",
};

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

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

export default function CustomDevelopmentPage() {
  return (
    <div>
      {/* 1. HERO: breadcrumb, headline, intro and CTAs left, photo right */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <HeroStagger>
            <HeroItem>
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-sm text-fg-3"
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
                  {title}
                </span>
              </nav>
            </HeroItem>

            <HeroItem>
              <h1 className="mt-8 text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem]">
                Custom Software That <Serif glow={false}>Fits</Serif> the Way
                Your Business Works.
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="mt-6 max-w-3xl text-pretty text-lg leading-[30px] text-fg-2">
                {intro}
              </p>
            </HeroItem>

            <HeroItem>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <PrimaryCta>{CTA_LABEL}</PrimaryCta>
                <a href="#solutions" className={btnSecondary}>
                  See what we build
                </a>
              </div>
            </HeroItem>
          </HeroStagger>

          <Reveal>
            <HeroImage photo={heroPhoto} />
          </Reveal>
        </div>
      </section>

      {/* 2. SOLUTION AREAS: seven cards, the first wide */}
      <section
        id="solutions"
        aria-labelledby="solutions-heading"
        className={`scroll-mt-28 ${sectionY}`}
      >
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Label>Solution areas</Label>
              <h2 id="solutions-heading" className={`mt-4 ${h2}`}>
                Built where off-the-shelf software <Serif>stops</Serif>
              </h2>
            </div>
            <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
              Beyond CRM setup, we build the applications, portals and
              connections your processes need.
            </p>
          </div>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
            {solutions.map((s, i) => (
              <li
                key={s.title}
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
                <CardWatermark icon={s.icon} />

                <CardIconRow icon={s.icon} index={i} />
                <h3
                  className={`mt-10 font-medium leading-snug text-fg transition-colors duration-300 group-hover:text-white ${
                    i === 0 ? "text-2xl sm:text-[1.75rem]" : "text-xl"
                  }`}
                >
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-hover:text-white/85">
                  {s.text}
                </p>
                {/* {s.link && (
                  <Link
                    href={s.link.href}
                    className={`mt-auto inline-flex items-center gap-2 rounded pt-6 text-[15px] font-medium text-fg transition-colors duration-300 group-hover:text-white ${focusRing}`}
                  >
                    {s.link.label}
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                )} */}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. TECHNOLOGIES: examples, not a promise for every project */}
      <section
        aria-labelledby="tech-heading"
        className={`border-t border-line ${sectionY}`}
      >
        <div
          className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}
        >
          <div>
            <Label>Technology</Label>
            <h2 id="tech-heading" className={`mt-4 ${h2}`}>
              Tools we <Serif>build</Serif> with
            </h2>
          </div>
          <div className="self-end">
            <p className="max-w-xl text-lg leading-[30px] text-fg-2">
              These are examples from our current delivery work. We choose the
              stack for each project based on its requirements, so not every
              project uses every technology.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {technologies.map((t) => (
                <li key={t.name}>
                  {t.href ? (
                    <span className="flex h-10 items-center rounded-full border border-line px-4 text-sm text-fg-2">
                      {t.name}
                    </span>
                  ) : (
                    <span className="flex h-10 items-center rounded-full border border-line px-4 text-sm text-fg-2">
                      {t.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. PROCESS: numbered steps joined by a hairline */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className={`scroll-mt-28 border-t border-line ${sectionY}`}
      >
        <div className={wrap}>
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Label>How we work together</Label>
              <h2 id="process-heading" className={`mt-4 ${h2}`}>
                From the first conversation to software your team uses
              </h2>
            </div>
            <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
              {process.length} stages, one team. We stay with you from the first
              call through launch and the refinements after it.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 w-full max-w-[1600px] px-6 lg:mt-16 lg:px-8">
          {/* Animated step rail, so it stays a client component */}
          <ProcessSteps steps={process} />
        </div>
      </section>

      {/* 5. CLOSING CTA: opens the form with Custom development preselected */}
      <section
        aria-labelledby="custom-cta-heading"
        className="px-4 pb-24 pt-8 sm:px-6 lg:pb-32"
      >
        <Reveal>
          <div className="mx-auto max-w-[1600px] rounded-3xl border border-line bg-sheet px-6 py-20 sm:px-12 lg:px-16 lg:py-28 dark:bg-canvas">
            <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
              <h2
                id="custom-cta-heading"
                className="text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]"
              >
                A process your software can&apos;t <Serif>handle?</Serif>
              </h2>

              <div>
                <p className="max-w-md text-lg leading-[30px] text-fg-2">
                  Tell us where your current tools fall short. We&apos;ll
                  suggest whether a custom application, an integration or a
                  better setup is the right fit.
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
                <li
                  key={a}
                  className="flex items-center gap-2 text-[15px] text-fg-2"
                >
                  <Check
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-fg-3"
                  />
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
