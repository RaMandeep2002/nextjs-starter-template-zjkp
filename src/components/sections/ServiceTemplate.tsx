import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { ScrollHighlightText } from "@/components/ui/ScrollHighlightText";
import type { Service } from "@/data/services";
import FinalCta from "./FinalCTA";
import { Section } from "../ui/Section";

/**
 * Optional extra content. Add any of these to your Service data and the
 * matching section appears; leave them out and that section is skipped.
 */
type ServiceExtras = {
  stats?: { value: string; label: string }[];
  tools?: string[];
  related?: { title: string; href: string }[];
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/* Shared page rhythm: panels share one radius, one gutter, one inner width */
const panel = "rounded-[24px]";
const inner = "mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16";

/* Same anatomy as the navbar CTA: pill, label, round arrow that turns on
   hover. Yellow with ink text so it reads on both dark and light panels. */
function PillButton({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex h-12 items-center justify-between gap-4 rounded-full bg-[#FFD84D] py-1 pl-6 pr-1.5 text-[15px] font-medium text-[#111111] transition-colors duration-300 hover:bg-[#FFCB1F] ${focusRing}`}
    >
      <span>{children}</span>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#FFD84D] transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}

/* Secondary action: same height and shape, outline only */
const ghostPill = `inline-flex h-12 items-center rounded-full border px-6 text-[15px] font-medium transition-colors duration-300 ${focusRing}`;

function Eyebrow({ children, onDark }: { children: string; onDark?: boolean }) {
  return (
    <p
      className={`text-sm font-medium ${onDark ? "text-white/60" : "text-fg-3"}`}
    >
      {children}
    </p>
  );
}

export function ServiceTemplate({
  service,
}: {
  service: Service & ServiceExtras;
}) {
  const { stats, tools, related } = service;
  const title = service.title.trim();
  const features = service.features.map((f) => ({
    ...f,
    title: f.title.trim(),
    text: f.text.trim(),
  }));
  const n = service.process.length;
  const ServiceIcon = service.icon;

  return (
    <div className="mx-auto w-full max-w-560">
      <div className="space-y-2 px-2 pt-3 sm:space-y-3 sm:px-4 sm:pt-4">
        {/* =========================================================
          1. HERO — photo, text left, summary card right
      ========================================================= */}
        <section
          className={`relative isolate overflow-hidden ${panel} bg-[#0b0d14]`}
        >
          <Image
            src="/images/hero-1.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="absolute inset-0 -z-20 object-cover object-center opacity-60"
          />
          {/* One neutral tone shift so text always sits on calm, dark space */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0d14] via-[#0b0d14]/85 to-[#0b0d14]/30"
          />

          <div
            className={`${inner} grid min-h-[min(720px,calc(100svh-6rem))] items-center gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20`}
          >
            <Reveal>
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-sm text-white/60"
              >
                <Link
                  href="/"
                  className={`rounded transition-colors duration-150 hover:text-white ${focusRing}`}
                >
                  SRG Digi World
                </Link>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
                <span>{service.category}</span>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
                <span aria-current="page" className="text-white">
                  {title}
                </span>
              </nav>

              <h1 className="mt-8 max-w-[18ch] text-balance text-[40px] font-medium leading-[1.05] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[64px] lg:tracking-[-0.03em]">
                {title}
              </h1>

              <p className="mt-4 text-lg text-white/70 sm:text-xl">
                {service.eyebrow}
              </p>

              <p className="mt-6 max-w-[36rem] text-pretty text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                {service.description}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <PillButton href="/contact">
                  Get a free consultation
                </PillButton>
                <a
                  href="#process"
                  className={`${ghostPill} border-white/25 text-white hover:bg-white/10`}
                >
                  See how we work
                </a>
              </div>
            </Reveal>

            {/* Summary card: quick facts pulled from the service data */}
            <Reveal delay={0.08}>
              <aside
                aria-label="At a glance"
                className="rounded-[20px] border border-white/10 bg-[#11141c]/90 p-6 text-white sm:p-8"
              >
                <h2 className="text-base font-medium">What you get</h2>
                <ul className="mt-5 divide-y divide-white/10">
                  {service.benefits.slice(0, 4).map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 py-3 text-[15px] leading-6 text-white/85 first:pt-0"
                    >
                      <Check
                        size={16}
                        strokeWidth={1.5}
                        className="mt-1 shrink-0 text-[#93a0ff]"
                      />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-5 font-mono text-xs text-white/60">
                  <span>{features.length} core capabilities</span>
                  <span>{n}-step process</span>
                </div>
              </aside>
            </Reveal>
          </div>
        </section>

        {/* =========================================================
          2. STATS STRIP (optional)
      ========================================================= */}
        {stats && stats.length > 0 && (
          <dl
            className={`grid grid-cols-2 gap-px overflow-hidden ${panel} border border-line bg-line lg:grid-cols-4`}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse bg-canvas px-6 py-8 sm:py-10"
              >
                <dt className="mt-2 text-sm text-fg-2">{s.label}</dt>
                <dd className="text-4xl font-medium tabular-nums tracking-[-0.02em] text-fg sm:text-5xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* =========================================================
          3. OVERVIEW — label left, statement right
      ========================================================= */}
        <section className={`${panel} bg-canvas`}>
          <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-16 lg:px-12 lg:py-28">
            {/* Left: what this is, stays in view while the statement scrolls */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <span className="grid size-12 place-items-center rounded-xl border border-line bg-sheet text-fg-2">
                <ServiceIcon size={20} strokeWidth={1.5} />
              </span>
              <div className="mt-6">
                <Eyebrow>{`About ${title}`}</Eyebrow>
              </div>
              <p className="mt-2 font-mono text-xs text-fg-3">
                {service.category} · {features.length} capabilities · {n} steps
              </p>
            </div>

            {/* Right: the overview as a statement, read word by word */}
            <div>
              <span
                aria-hidden="true"
                className="mb-8 block h-1 w-12 rounded-full bg-[#FFD84D]"
              />
              <ScrollHighlightText
                text={service.overview}
                className="text-pretty text-2xl font-medium leading-[1.35] tracking-[-0.015em] text-fg sm:text-3xl lg:text-[40px] lg:leading-[1.3] lg:tracking-[-0.02em]"
              />
            </div>
          </div>
        </section>

        {/* =========================================================
          4. CAPABILITIES — sticky heading + numbered spec list
      ========================================================= */}
        <section
          id="capabilities"
          aria-labelledby="capabilities-heading"
          className={`scroll-mt-28 ${panel} border border-line bg-sheet`}
        >
          <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16 lg:px-12 lg:py-24">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>Capabilities</Eyebrow>
              <h2
                id="capabilities-heading"
                className="mt-4 text-3xl font-medium tracking-[-0.02em] text-fg sm:text-4xl"
              >
                What&apos;s included
              </h2>
              <p className="mt-4 max-w-sm text-base leading-7 text-fg-2">
                The building blocks we set up and connect for your team.
              </p>
              <div className="mt-8">
                <PillButton href="/contact">Get a free consultation</PillButton>
              </div>
            </div>

            {/* Two-column card grid; an odd last card spans the full row */}
            <ol className="grid gap-4 sm:grid-cols-2 lg:gap-5">
              {features.map((feature, i) => {
                const FeatureIcon = feature.icon;
                return (
                  <li
                    key={feature.title}
                    className="sm:[&:last-child:nth-child(odd)]:col-span-2"
                  >
                    <Reveal
                      delay={Math.min(i, 5) * 0.05}
                      className="h-full"
                    >
                      <article className="group flex h-full flex-col rounded-2xl border border-line bg-canvas p-6 transition-colors duration-200 hover:border-fg/20 sm:p-7">
                        <div className="flex items-start justify-between">
                          <span className="grid size-12 place-items-center rounded-xl border border-line bg-sheet text-fg-2 transition-colors duration-200 group-hover:border-transparent group-hover:bg-[#FFD84D] group-hover:text-[#111111]">
                            <FeatureIcon size={20} strokeWidth={1.5} />
                          </span>
                          <span className="font-mono text-xs tabular-nums text-fg-3">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="mt-10 text-lg font-medium leading-snug text-fg sm:text-xl">
                          {feature.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-7 text-fg-2">
                          {feature.text}
                        </p>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* =========================================================
          5. BENEFITS — dark split
      ========================================================= */}
        <section
          id="benefits"
          aria-labelledby="benefits-heading"
          className={`scroll-mt-28 ${panel} bg-[#0b0d14] text-white dark:border dark:border-line`}
        >
          <div
            className={`${inner} grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24`}
          >
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <Eyebrow onDark>The difference it makes</Eyebrow>
                <h2
                  id="benefits-heading"
                  className="mt-4 text-3xl font-medium tracking-[-0.02em] sm:text-4xl"
                >
                  Progress your team can feel
                </h2>
                <p className="mt-4 max-w-md text-base leading-7 text-white/65">
                  We keep the work close to the outcomes your team and customers
                  notice day to day.
                </p>
                <div className="mt-8">
                  <PillButton href="/contact">
                    Talk to our team
                  </PillButton>
                </div>
              </div>
            </Reveal>

            <ul className="divide-y divide-white/10 border-y border-white/10">
              {service.benefits.map((benefit, i) => (
                <li key={benefit}>
                  <Reveal delay={i * 0.05}>
                    <div className="flex items-center gap-4 py-6 text-lg text-white sm:py-8 sm:text-xl">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 text-[#93a0ff]">
                        <Check size={16} strokeWidth={1.5} />
                      </span>
                      {benefit}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* =========================================================
          6. PROCESS — numbered steps joined by a hairline
      ========================================================= */}
        <section
          id="process"
          aria-labelledby="process-heading"
          className={`scroll-mt-28 ${panel} bg-canvas`}
        >
          {/* Wider than the shared column so five step cards have room */}
          <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <div>
                <Eyebrow>How we work together</Eyebrow>
                <h2
                  id="process-heading"
                  className="mt-4 text-3xl font-medium tracking-[-0.02em] text-fg sm:text-4xl"
                >
                  From the first conversation to a system your team uses
                </h2>
              </div>
              <p className="max-w-md text-base leading-7 text-fg-2 lg:justify-self-end">
                {n} steps, one team. We stay with you from the first call
                through launch and the refinements after it.
              </p>
            </div>

            <div className="mt-12 lg:mt-16">
              <ProcessSteps steps={service.process} />
            </div>
          </div>
        </section>

        {/* =========================================================
          7. TOOLS & TECHNOLOGIES (optional)
      ========================================================= */}
        {tools && tools.length > 0 && (
          <section className={`${panel} border border-line bg-sheet`}>
            <div className={`${inner} py-14 sm:py-16`}>
              <Reveal>
                <h2 className="text-2xl font-medium tracking-[-0.01em] text-fg sm:text-3xl">
                  Tools and platforms we work with
                </h2>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {tools.map((t) => (
                    <li
                      key={t}
                      className="flex h-10 items-center rounded-[10px] border border-line bg-canvas px-4 text-sm text-fg"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        )}

        {/* =========================================================
          8. RELATED SERVICES (optional)
      ========================================================= */}
        {related && related.length > 0 && (
          <section className={`${panel} bg-canvas`}>
            <div className={`${inner} py-14 sm:py-16`}>
              <h2 className="text-2xl font-medium tracking-[-0.01em] text-fg sm:text-3xl">
                Related services
              </h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className={`group flex h-16 items-center justify-between rounded-2xl border border-line bg-sheet px-5 text-base font-medium text-fg transition-colors duration-150 hover:bg-raised ${focusRing}`}
                    >
                      {r.title}
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white transition-transform duration-300 group-hover:rotate-45 dark:bg-[#a3ff12] dark:text-slate-950">
                        <ArrowUpRight size={18} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>

      {/* =========================================================
          9. FINAL CTA (brings its own gutter)
      ========================================================= */}
      <Section className="pt-2">
        <FinalCta />
      </Section>
    </div>
  );
}
