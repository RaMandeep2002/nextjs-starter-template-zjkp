import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Service } from "@/data/services";
import FinalCta from "./FinalCTA";

/**
 * Optional extra content. Add any of these to your Service data and the
 * matching section appears; leave them out and that section is skipped.
 */
type ServiceExtras = {
  stats?: { value: string; label: string }[];
  tools?: string[];
  faqs?: { q: string; a: string }[];
  related?: { title: string; href: string }[];
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

export function ServiceTemplate({
  service,
}: {
  service: Service & ServiceExtras;
}) {
  const { stats, tools, faqs, related } = service;

  const n = service.process.length;

  return (
    <div className="relative isolate mx-auto w-full max-w-560 overflow-hidden">
      {/* =========================================================
          1. HERO — text left, summary card right
      ========================================================= */}
      <section className="relative isolate overflow-hidden rounded-b-[2rem] pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div
          className="absolute inset-0 -z-30 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-1.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0a0a0f]/95 via-[#0a0a0f]/80 to-[#0a0a0f]/40"
          aria-hidden="true"
        />
        <div
          className={`pointer-events-none absolute -left-40 -top-40 -z-10 h-[600px] w-[600px] rounded-full bg-gradient-to-br ${service.accent} opacity-[0.15] blur-[120px]`}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid max-w-[1600px] items-end gap-12 px-4 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-24 lg:px-12">
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center gap-2 text-sm text-slate-300"
            >
              <Link
                href="/"
                className={`rounded-full transition-colors hover:text-white ${focusRing}`}
              >
                SRG Digi World
              </Link>
              <span className="opacity-40">/</span>
              <span className="font-semibold text-white">
                {service.category}
              </span>
            </nav>

            <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-[72px]">
              {service.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:mt-8 sm:text-lg lg:text-xl">
              {service.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className={`group inline-flex h-14 items-center gap-3 rounded-full bg-white py-1 pl-7 pr-1 text-sm font-bold text-slate-950 transition-colors hover:bg-slate-100 ${focusRing}`}
              >
                Get a free consultation
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3F56F1] text-white transition-transform duration-300 group-hover:rotate-45 dark:bg-[#a3ff12] dark:text-slate-950">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
              <a
                href="#process"
                className={`inline-flex h-14 items-center rounded-full border border-white/25 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10 ${focusRing}`}
              >
                See how we work
              </a>
            </div>
          </Reveal>

          {/* Summary card: quick facts pulled from the service data */}
          <Reveal delay={0.15}>
            <aside
              aria-label="At a glance"
              className="rounded-3xl border border-white/15 bg-white/10 p-6 text-white backdrop-blur-xl sm:p-8"
            >
              <h2 className="text-lg font-bold">What you get</h2>
              <ul className="mt-5 space-y-3">
                {service.benefits.slice(0, 4).map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-100"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#a3ff12] text-slate-950">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5 text-sm">
                <span className="text-slate-300">
                  {service.features.length} core capabilities
                </span>
                <span className="text-slate-300">
                  {service.process.length}-step process
                </span>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          2. STATS STRIP (optional)
      ========================================================= */}
      {stats && stats.length > 0 && (
        <div className="px-2 pt-6 sm:px-8">
          <dl className="mx-auto grid max-w-[1600px] grid-cols-2 gap-px overflow-hidden rounded-3xl border border-black/5 bg-black/5 dark:border-white/10 dark:bg-white/10 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white px-6 py-8 text-center dark:bg-[#0a0a0f] sm:py-10"
              >
                <dd className="text-4xl font-bold tracking-tight text-[#1a1a1a] dark:text-white sm:text-5xl">
                  {s.value}
                </dd>
                <dt className="mt-2 text-sm text-slate-500 dark:text-neutral-400">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* =========================================================
          3. OVERVIEW — big statement + sticky service index
      ========================================================= */}
      <div className="px-2 py-6 sm:px-8">
        <section className="mx-auto max-w-[1600px] rounded-3xl bg-[#f7f6f2] text-[#1a1a1a] dark:bg-[#090d18] dark:text-[#f7f6f2]">
          <div className="grid gap-10 px-5 py-12 sm:px-8  lg:gap-24 lg:px-12 lg:py-20">
            <Reveal>
              <p className="text-xl font-medium leading-[1.6] tracking-[-0.02em] text-black dark:text-white sm:text-2xl lg:text-3xl">
                {service.overview}
              </p>
            </Reveal>
          </div>
        </section>
      </div>

      {/* =========================================================
          4. CAPABILITIES — bento grid
      ========================================================= */}
      <div id="capabilities" className="scroll-mt-28 px-2 py-2 sm:px-4">
        <section className="rounded-3xl bg-white py-16 dark:bg-[#0a0a0f] sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
            <SectionHeading
              eyebrow="Why it matters"
              title="Built for growth."
              text="Technology should adapt to your ambition. These are the building blocks we bring together to create a better outcome."
            />

            <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-6">
              {service.features.map((feature, i) => {
                const FeatureIcon = feature.icon;
                // First card spans wider to create a bento rhythm
                const span =
                  i === 0
                    ? "lg:col-span-3"
                    : i === 1
                      ? "lg:col-span-3"
                      : "lg:col-span-2";
                const featured = i === 0;
                return (
                  <div key={feature.title} className={span}>
                    <Reveal delay={i * 0.06}>
                      <div
                        className={`group h-full rounded-3xl border p-6 transition-colors duration-300 sm:p-8 ${
                          featured
                            ? "border-transparent bg-[#3F56F1] text-white dark:bg-[#a3ff12] dark:text-slate-950"
                            : "border-black/5 bg-[#f7f6f2] hover:border-[#3F56F1]/40 dark:border-white/10 dark:bg-[#11111a] dark:hover:border-[#a3ff12]/40"
                        }`}
                      >
                        <div
                          className={`grid size-12 place-items-center rounded-2xl ${
                            featured
                              ? "bg-white/20 text-white dark:bg-black/10 dark:text-slate-950"
                              : "bg-white text-[#3F56F1] shadow-sm dark:bg-white/5 dark:text-[#a3ff12]"
                          }`}
                        >
                          <FeatureIcon size={22} />
                        </div>
                        <h3
                          className={`mt-8 text-xl font-bold sm:text-2xl ${
                            featured ? "" : "text-[#1a1a1a] dark:text-white"
                          }`}
                        >
                          {feature.title}
                        </h3>
                        <p
                          className={`mt-3 text-sm leading-7 sm:text-base ${
                            featured
                              ? "text-white/85 dark:text-slate-800"
                              : "text-slate-600 dark:text-neutral-400"
                          }`}
                        >
                          {feature.text}
                        </p>
                      </div>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          5. BENEFITS — dark split
      ========================================================= */}
      <div id="benefits" className="scroll-mt-28 px-2 py-2 sm:px-4">
        <section className="overflow-hidden rounded-3xl bg-[#0b1220] text-white">
          <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <p className="text-sm font-semibold text-[#7c5cff] dark:text-[#a3ff12]">
                    The difference it makes
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    Progress should feel tangible.
                  </h2>
                  <p className="mt-5 max-w-md text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
                    We keep the work close to the outcomes your team and
                    customers can actually feel.
                  </p>
                  <Link
                    href="/contact"
                    className={`mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-slate-950 transition-colors hover:bg-slate-200 ${focusRing}`}
                  >
                    Talk to our team <ArrowUpRight size={16} />
                  </Link>
                </div>
              </Reveal>

              <ul className="grid gap-3 sm:gap-4">
                {service.benefits.map((benefit, i) => (
                  <Reveal key={benefit} delay={i * 0.05}>
                    <li className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-base font-medium sm:p-6 sm:text-lg">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#3F56F1]/25 text-[#9b83ff] dark:bg-[#a3ff12]/15 dark:text-[#a3ff12]">
                        <Check size={17} />
                      </span>
                      {benefit}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          6. PROCESS — sticky heading + vertical stepper
      ========================================================= */}
      <div id="process" className="scroll-mt-28 px-2 py-2 sm:px-4">
        <section
          aria-labelledby="process-heading"
          className="relative isolate overflow-hidden rounded-3xl bg-[#f7f6f2] py-16 text-[#0a1020] sm:py-20 lg:py-24 dark:bg-[#0b1220] dark:text-white"
        >
          {/* Faint circuit-board grid — light: soft ink, dark: white */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-[0.06] dark:opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(#0a1020 1px, transparent 1px), linear-gradient(90deg, #0a1020 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
            }}
          />
          {/* In dark mode the grid lines should be white — override via a second layer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden opacity-[0.14] dark:block"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)",
            }}
          />

          {/* Brand glow — softer in light mode */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[24rem] w-[40rem] -translate-x-1/2 rounded-full bg-[#3F56F1]/15 blur-[120px] dark:bg-[#3F56F1]/25"
          />

          <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#3F56F1] dark:text-[#a3ff12]">
                How we work together
              </p>
              <h2
                id="process-heading"
                className="mt-4 text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl dark:text-white"
              >
                A process built for momentum.
              </h2>
            </div>

            <Reveal>
              <ol
                className="relative mt-14 flex flex-col gap-8 lg:mt-20 lg:grid lg:gap-6"
                style={{
                  gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
                  ["--edge" as string]: `${50 / n}%`,
                }}
              >
                {/* Main trace */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-[#3F56F1] via-[#3F56F1]/50 to-[#3F56F1]/10 lg:bottom-auto lg:left-[var(--edge)] lg:right-[var(--edge)] lg:top-6 lg:h-px lg:w-auto lg:bg-gradient-to-r"
                />

                {/* Current pulse */}
                <span
                  aria-hidden="true"
                  className="circuit-pulse absolute left-6 top-6 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3F56F1] shadow-[0_0_12px_3px_rgba(63,86,241,0.35)] dark:bg-[#a3ff12] dark:shadow-[0_0_12px_3px_rgba(163,255,18,0.6)] lg:left-[var(--edge)]"
                />

                {service.process.map((step, i) => (
                  <li
                    key={step.title}
                    className="group relative flex lg:flex-col"
                  >
                    {/* Node */}
                    <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-xl border border-[#3F56F1]/40 bg-white font-mono text-sm font-bold text-[#3F56F1] shadow-[0_0_0_4px_#f7f6f2] transition-all duration-300 group-hover:border-[#3F56F1] group-hover:bg-[#3F56F1] group-hover:text-white group-hover:shadow-[0_0_0_4px_#f7f6f2,0_0_24px_rgba(63,86,241,0.25)] lg:self-center dark:border-[#3F56F1]/60 dark:bg-[#0b1220] dark:text-[#a3ff12] dark:shadow-[0_0_0_4px_#0b1220] dark:group-hover:border-[#a3ff12] dark:group-hover:bg-[#a3ff12] dark:group-hover:text-[#0b1220] dark:group-hover:shadow-[0_0_0_4px_#0b1220,0_0_24px_rgba(163,255,18,0.45)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Stem */}
                    <span
                      aria-hidden="true"
                      className="mt-[1.4rem] h-px w-5 shrink-0 bg-[#3F56F1]/40 transition-colors duration-300 group-hover:bg-[#3F56F1] lg:mt-0 lg:h-10 lg:w-px lg:self-center dark:bg-[#3F56F1]/60 dark:group-hover:bg-[#a3ff12]"
                    />

                    {/* Card */}
                    <div className="relative flex-1 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_10px_30px_-16px_rgba(15,23,42,0.10)] transition-all duration-300 group-hover:border-[#3F56F1]/40 group-hover:shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_16px_40px_-16px_rgba(63,86,241,0.18)] sm:p-6 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:group-hover:border-[#a3ff12]/40 dark:group-hover:bg-white/[0.07]">
                      <span
                        aria-hidden="true"
                        className="absolute -left-1 top-5 size-2 rounded-full bg-[#3F56F1] lg:-top-1 lg:left-1/2 lg:-translate-x-1/2 dark:bg-[#a3ff12]"
                      />
                      <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600 md:text-base dark:text-slate-300">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <style>{`
      @keyframes circuit-pulse-y {
        from { top: 1.5rem; opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        to   { top: calc(100% - 1.5rem); opacity: 0; }
      }
      @keyframes circuit-pulse-x {
        from { left: var(--edge); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        to   { left: calc(100% - var(--edge)); opacity: 0; }
      }
      .circuit-pulse { animation: circuit-pulse-y 5s ease-in-out infinite; }
      @media (min-width: 1024px) { .circuit-pulse { animation-name: circuit-pulse-x; } }
      @media (prefers-reduced-motion: reduce) { .circuit-pulse { display: none; } }
    `}</style>
        </section>
      </div>

      {/* =========================================================
          7. TOOLS & TECHNOLOGIES (optional)
      ========================================================= */}
      {tools && tools.length > 0 && (
        <div className="px-2 py-2 sm:px-4">
          <section className="rounded-3xl bg-[#f7f6f2] py-14 dark:bg-[#090d18] sm:py-16">
            <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
              <Reveal>
                <h2 className="text-2xl font-bold tracking-tight text-[#1a1a1a] dark:text-white sm:text-3xl">
                  Tools and platforms we work with
                </h2>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* =========================================================
          8. FAQ (optional) — native <details>, no JS needed
      ========================================================= */}
      {/* {faqs && faqs.length > 0 && (
        <div id="faq" className="scroll-mt-28 px-2 py-2 sm:px-4">
          <section className="rounded-3xl bg-white py-16 dark:bg-[#0a0a0f] sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-[1600px] gap-12 px-4 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:px-12">
              <SectionHeading
                eyebrow="Questions"
                title="Things people ask us."
                text="Can't find what you need? Our team replies within one business day."
              />

              <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
                {faqs.map((f) => (
                  <details key={f.q} className="group py-1">
                    <summary
                      className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-5 text-left text-base font-semibold text-[#1a1a1a] dark:text-white sm:text-lg [&::-webkit-details-marker]:hidden ${focusRing}`}
                    >
                      {f.q}
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f7f6f2] text-[#3F56F1] transition-transform duration-300 group-open:rotate-45 dark:bg-white/10 dark:text-[#a3ff12]">
                        <Plus size={16} />
                      </span>
                    </summary>
                    <p className="max-w-2xl pb-5 text-sm leading-7 text-slate-600 dark:text-neutral-400 sm:text-base">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </div>
      )} */}

      {/* =========================================================
          9. RELATED SERVICES (optional)
      ========================================================= */}
      {related && related.length > 0 && (
        <div className="px-2 py-2 sm:px-4">
          <section className="rounded-3xl bg-[#f7f6f2] py-14 dark:bg-[#090d18] sm:py-16">
            <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
              <h2 className="text-2xl font-bold tracking-tight text-[#1a1a1a] dark:text-white sm:text-3xl">
                Explore related services
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className={`group flex items-center justify-between rounded-2xl border border-black/5 bg-white p-6 text-lg font-bold text-[#1a1a1a] transition-colors hover:border-[#3F56F1]/40 dark:border-white/10 dark:bg-[#11111a] dark:text-white dark:hover:border-[#a3ff12]/40 ${focusRing}`}
                    >
                      {r.title}
                      <span className="grid size-10 place-items-center rounded-full bg-[#f7f6f2] text-[#3F56F1] transition-transform duration-300 group-hover:rotate-45 dark:bg-white/10 dark:text-[#a3ff12]">
                        <ArrowUpRight size={18} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* =========================================================
          10. FINAL CTA
      ========================================================= */}
      <div className="px-2 pb-4 pt-2 sm:px-4">
        <section className="rounded-3xl py-16 dark:bg-[#090d18] sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
            <Reveal>
              <FinalCta />
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
