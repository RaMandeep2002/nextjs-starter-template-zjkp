import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import {
  ArrowUpRight,
  Check,
  LayoutTemplate,
  Mail,
  MonitorSmartphone,
  Palette,
  ShieldCheck,
  ShoppingCart,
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

const title = "Website Development";

const intro =
  "We design and develop responsive, user-friendly websites that help businesses communicate clearly and serve customers effectively. From corporate websites and content-managed platforms to e-commerce experiences and custom integrations, we focus on usability, performance and maintainability.";

/* Every enquiry button opens the contact form with "Website development"
   preselected. */
const CONTACT_HREF = "/contact?service=Website%20development";
/* Hero photo, beside the text. A website on a monitor at a desk in a dark room (free Unsplash photo). */
const heroPhoto: HeroPhoto = {
  src: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1400&q=75",
  position: "45% 50%",
};

const CTA_LABEL = "Discuss Your Website Project";

/* Website services. The first two cards are wide. */
const services: {
  title: string;
  text: string;
  includes: string[];
  icon: LucideIcon;
}[] = [
  {
    title: "Custom Website Design",
    text: "We start with discovery, then plan user journeys and a visual design aligned with your brand, so every page has a clear purpose and an obvious next step.",
    includes: [
      "Discovery",
      "Visual design",
      "Brand alignment",
      "User journeys",
    ],
    icon: Palette,
  },
  {
    title: "Responsive Website Development",
    text: "Sites that are easy to use on mobile, tablet and desktop, with layouts, images and navigation that adapt to each screen.",
    includes: ["Mobile", "Tablet", "Desktop"],
    icon: MonitorSmartphone,
  },
  {
    title: "Content Management Systems",
    text: "A content management system set up so your team can update pages, news and images themselves, without waiting on a developer.",
    includes: ["Page updates", "News and blogs", "Editor access"],
    icon: LayoutTemplate,
  },
  {
    // VERIFY: keep catalogue, checkout, payments and order integrations
    // only if the team offers them.
    title: "E-commerce Website Development",
    text: "Online stores with a product catalogue, checkout and payments, connected to the way you process orders.",
    includes: ["Catalogue", "Checkout", "Payments", "Order integrations"],
    icon: ShoppingCart,
  },
  {
    // VERIFY: list only what maintenance plans actually include.
    title: "Website Maintenance and Support",
    text: "Updates, security checks, backups and ongoing support after launch, so your site stays current and safe.",
    includes: ["Updates", "Security", "Backups", "Ongoing support"],
    icon: ShieldCheck,
  },
];

const process = [
  {
    title: "Discover",
    text: "We learn about your audience, services and goals, and review your current site and content.",
  },
  {
    title: "Design",
    text: "We plan page structure and user journeys, then design pages that fit your brand.",
  },
  {
    title: "Build",
    text: "We develop a responsive, accessible site on a platform your team can manage.",
  },
  {
    title: "Launch & support",
    text: "We test, launch and set up redirects and tracking, then keep the site maintained.",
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
    "Responsive, user-friendly websites from SRG Digi World: custom design, content management, e-commerce, integrations and ongoing maintenance.",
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

export default function WebsiteDevelopmentPage() {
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
                Websites Designed for <Serif glow={false}>People.</Serif> Built
                for Business.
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
                <a href="#services" className={btnSecondary}>
                  See what we do
                </a>
              </div>
            </HeroItem>
          </HeroStagger>

          <Reveal>
            <HeroImage photo={heroPhoto} />
          </Reveal>
        </div>
      </section>

      {/* 2. SERVICES: five cards, the first two wide */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className={`scroll-mt-28 ${sectionY}`}
      >
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Label>What we do</Label>
              <h2 id="services-heading" className={`mt-4 ${h2}`}>
                From first sketch to ongoing <Serif>support</Serif>
              </h2>
            </div>
            <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
              Design, development, content management, online sales and care
              after launch, handled by one team.
            </p>
          </div>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
            {services.map((s, i) => (
              <li
                key={s.title}
                className={`group relative isolate flex flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 transition-colors duration-300 hover:border-transparent sm:p-8 ${
                  i < 2 ? "lg:col-span-3" : "lg:col-span-2"
                } sm:[&:last-child:nth-child(odd)]:col-span-2 lg:[&:last-child:nth-child(odd)]:col-span-2`}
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
                <h3 className="mt-10 text-xl font-medium leading-snug text-fg transition-colors duration-300 group-hover:text-white sm:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-hover:text-white/85">
                  {s.text}
                </p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                  {s.includes.map((item) => (
                    <li
                      key={item}
                      className="flex h-7 items-center rounded-full border border-line px-3 text-[13px] text-fg-2 transition-colors duration-300 group-hover:border-white/30 group-hover:text-white/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. PROCESS: numbered steps joined by a hairline */}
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
                From the first conversation to a site your team can run
              </h2>
            </div>
            <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
              {process.length} stages, one team, and support that continues
              after launch.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 w-full max-w-[1600px] px-6 lg:mt-16 lg:px-8">
          {/* Animated step rail, so it stays a client component */}
          <ProcessSteps steps={process} />
        </div>
      </section>

      {/* 4. CLOSING CTA: opens the form with Website development preselected */}
      <section
        aria-labelledby="web-cta-heading"
        className="px-4 pb-24 pt-8 sm:px-6 lg:pb-32"
      >
        <Reveal>
          <div className="mx-auto max-w-[1600px] rounded-3xl border border-line bg-sheet px-6 py-20 sm:px-12 lg:px-16 lg:py-28 dark:bg-canvas">
            <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
              <h2
                id="web-cta-heading"
                className="text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]"
              >
                Have a website project in <Serif>mind?</Serif>
              </h2>

              <div>
                <p className="max-w-md text-lg leading-[30px] text-fg-2">
                  Tell us about your business, your audience and what your
                  current site is missing. We&apos;ll suggest a practical next
                  step.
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
