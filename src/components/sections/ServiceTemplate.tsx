import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowUpRight, Check } from "lucide-react";
import { CardIconRow, CardWatermark } from "@/components/ui/CardIcon";
import { HeroImage, type HeroPhoto } from "@/components/ui/HeroImage";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { ScrollHighlightText } from "@/components/ui/ScrollHighlightText";
import type { Service } from "@/data/services";
import FinalCta from "./FinalCTA";
import {
  btnPrimary,
  btnSecondary,
  focusRing,
  h2,
  Label,
  sectionY,
  wrap,
} from "./home-ui";

/**
 * Optional extra content. Add any of these to your Service data and the
 * matching section appears; leave them out and that section is skipped.
 */
/** Zoho reseller sign-up, shown in the hero in place of "See how we work". */
const SIGN_UP_URL =
  "https://store.zoho.com/ResellerCustomerSignUp.do?id=6f4fc6ef2db1f72c59e3831e05e3f81c008eff422323fcc42fdf70cadbbcc2be";
const SIGN_UP_CATEGORIES = [
  "Zoho",
  // "Salesforce",
  "Website Development",
  "Custom Development",
];

type ServiceExtras = {
  stats?: { value: string; label: string }[];
  tools?: string[];
  related?: { title: string; href: string }[];
};

export function ServiceTemplate({
  service,
  summary = true,
  image,
}: {
  service: Service & ServiceExtras;
  /** Show the "What you get" card beside the hero. Off: the hero is one column. */
  summary?: boolean;
  /** A photo beside the hero text, used when there is no summary card. */
  image?: HeroPhoto;
}) {
  const { stats, tools, related } = service;
  const title = service.title.trim();
  const features = service.features.map((f) => ({
    ...f,
    title: f.title.trim(),
    text: f.text.trim(),
  }));
  const n = service.process.length;
  const hasSignUp = SIGN_UP_CATEGORIES.includes(service.category);
  // The page one level up, for the breadcrumb
  const parent =
    service.category === "Zoho" || service.category === "Salesforce"
      ? { label: service.category, href: `/${service.category.toLowerCase()}` }
      : { label: "Services", href: "/services" };

  return (
    <div>
      {/* =========================================================
          1. HERO: name and tagline left, what you get right
      ========================================================= */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
        <div
          className={
            summary || image
              ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20"
              : "max-w-5xl"
          }
        >
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-fg-3">
              <Link
                href="/"
                className={`rounded transition-colors duration-150 hover:text-fg ${focusRing}`}
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={parent.href}
                className={`rounded transition-colors duration-150 hover:text-fg ${focusRing}`}
              >
                {parent.label}
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-fg-2">
                {title}
              </span>
            </nav>

            <h1 className="mt-8 text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]">
              {title}
            </h1>
            <p className="mt-3 font-serif text-3xl italic leading-tight text-fg-2 sm:text-4xl">
              {service.eyebrow}
            </p>

            <p className="mt-6 max-w-[36rem] text-pretty text-lg leading-[30px] text-fg-2">
              {service.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
               <Link
                                                href="/contact"
                                                className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.175rem] transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${focusRing}`}
                                              >
                                                {/* Text pill */}
                                                <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
                                                  Book a free consultation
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
              {hasSignUp ? (
                <a
                  href={SIGN_UP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnSecondary}
                >
                  Sign up now
                  <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : (
                <a href="#process" className={btnSecondary}>
                  See how we work
                </a>
              )}
            </div>
          </Reveal>

          {/* Summary card: quick facts pulled from the service data */}
          {summary && (
          <Reveal>
            <aside
              aria-label="At a glance"
              className="rounded-3xl border border-line bg-sheet dark:bg-canvas p-6 sm:p-8"
            >
              <h2 className="text-[15px] font-medium text-fg">What you get</h2>
              <ul className="mt-4 divide-y divide-line">
                {service.benefits.slice(0, 4).map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 py-3 text-[15px] leading-[24px] text-fg-2 first:pt-0"
                  >
                    <Check size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-fg-3" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4 font-mono text-xs text-fg-3">
                <span>{features.length} core capabilities</span>
                <span>{n}-step process</span>
              </div>
            </aside>
          </Reveal>
          )}

          {!summary && image && (
            <Reveal>
              <HeroImage photo={image} />
            </Reveal>
          )}
        </div>

        {/* =========================================================
            2. STATS STRIP (optional)
        ========================================================= */}
        {stats && stats.length > 0 && (
          <dl className="mt-16 grid grid-cols-2 border-y border-line lg:mt-24 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse gap-3 py-8 ${
                  i % 2 === 1 ? "border-l border-line pl-6" : "pr-6"
                } ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l lg:pl-6" : ""
                }`}
              >
                <dt className="text-[15px] text-fg-2">{s.label}</dt>
                <dd className="text-5xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      {/* =========================================================
          3. OVERVIEW: label left, statement right
      ========================================================= */}
      <section className={sectionY}>
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Label>{`About ${title}`}</Label>
            <p className="mt-2 font-mono text-xs text-fg-3">
              {service.category} · {features.length} capabilities · {n} steps
            </p>
          </div>

          <ScrollHighlightText
            text={service.overview}
            className="text-pretty text-2xl font-medium leading-[1.35] tracking-[-0.015em] text-fg sm:text-3xl lg:text-[2.5rem] lg:leading-[1.3] lg:tracking-[-0.02em]"
          />
        </div>
      </section>

      {/* =========================================================
          4. CAPABILITIES: sticky heading + numbered cards
      ========================================================= */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className={`scroll-mt-28 border-t border-line ${sectionY}`}
      >
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Label>Capabilities</Label>
            <h2 id="capabilities-heading" className={`mt-4 ${h2}`}>
              What&apos;s included
            </h2>
            <p className="mt-6 max-w-sm text-lg leading-[30px] text-fg-2">
              The building blocks we set up and connect for your team.
            </p>
          </div>

          {/* Two-column grid; an odd last card spans the full row */}
          <ol className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, i) => (
              <li
                key={feature.title}
                className="group relative isolate flex flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 transition-colors duration-300 hover:border-transparent sm:p-8 sm:[&:last-child:nth-child(odd)]:col-span-2"
              >
                {/* Hover colour: brand blue with soft blurred light, fading
                    in behind the card; the text turns white. Same treatment
                    as the home services carousel and About page cards. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-brand opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 motion-reduce:transition-none"
                >
                  <span className="absolute -right-16 -top-16 size-48 rounded-full bg-sky-300/50 blur-3xl" />
                  <span className="absolute -bottom-20 -left-12 size-56 rounded-full bg-indigo-900/60 blur-3xl" />
                  <span className="absolute bottom-6 right-4 size-24 rounded-full bg-white/20 blur-2xl" />
                </span>
                <CardWatermark icon={feature.icon} />

                <CardIconRow icon={feature.icon} index={i} />
                <h3 className="mt-10 text-xl font-medium leading-snug text-fg transition-colors duration-300 group-hover:text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-hover:text-white/85">
                  {feature.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =========================================================
          5. BENEFITS: the one inverted panel on the page
      ========================================================= */}
      <section id="benefits" aria-labelledby="benefits-heading" className="scroll-mt-28 px-4 sm:px-6">
        <div className="relative isolate mx-auto grid max-w-[1600px] gap-12 overflow-hidden rounded-3xl bg-brand px-6 py-20 text-white sm:px-12 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-24 dark:border dark:border-white/10 dark:bg-[#10183a]">
          {/* Same treatment as the featured testimonial: brand blue with the
              fluid photo blended in. Dark mode drops to a deep navy. */}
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
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-medium text-white/75">The difference it makes</p>
            <h2
              id="benefits-heading"
              className="mt-4 text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl"
            >
              Progress your team can feel
            </h2>
            <p className="mt-6 max-w-md text-lg leading-[30px] text-white/80">
              We keep the work close to the outcomes your team and customers
              notice day to day.
            </p>
          </div>

          <ul className="divide-y divide-white/20 border-y border-white/20">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-4 py-6 text-lg sm:text-xl">
                <Check size={18} strokeWidth={1.5} className="shrink-0 text-white/70" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =========================================================
          6. PROCESS: numbered steps joined by a hairline
      ========================================================= */}
      <section id="process" aria-labelledby="process-heading" className={`scroll-mt-28 ${sectionY}`}>
        {/* This section runs a little wider than the shared wrap (1760px vs
            1600px) so five cards in a row get more room for their text. */}
        <div className="mx-auto w-full max-w-[1760px] px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Label>How we work together</Label>
              <h2 id="process-heading" className={`mt-4 ${h2}`}>
                From the first conversation to a system your team uses
              </h2>
            </div>
            <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
              {n} steps, one team. We stay with you from the first call through
              launch and the refinements after it.
            </p>
          </div>
        </div>

        {/* Same width as the heading row above */}
        <div className="mx-auto mt-12 w-full max-w-[1760px] px-6 lg:mt-16 lg:px-8">
          <ProcessSteps steps={service.process} />
        </div>
      </section>

      {/* =========================================================
          7. TOOLS AND PLATFORMS (optional)
      ========================================================= */}
      {tools && tools.length > 0 && (
        <section className="border-t border-line py-16">
          <div className={wrap}>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-fg">
              Tools and platforms we work with
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {tools.map((t) => (
                <li
                  key={t}
                  className="flex h-10 items-center rounded-full border border-line px-4 text-sm text-fg-2"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* =========================================================
          8. RELATED SERVICES (optional)
      ========================================================= */}
      {related && related.length > 0 && (
        <section className="border-t border-line py-16">
          <div className={wrap}>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-fg">Related services</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className={`group flex h-16 items-center justify-between rounded-2xl border border-line bg-sheet px-6 text-[15px] font-medium text-fg transition-colors duration-150 hover:bg-raised ${focusRing}`}
                  >
                    {r.title}
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      className="text-fg-3 transition-colors duration-150 group-hover:text-fg"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* =========================================================
          9. FINAL CTA
      ========================================================= */}
      <FinalCta />
    </div>
  );
}
