import Link from "next/link";
import { Check } from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Service } from "@/data/services";
import FinalCta from "./FinalCTA";

export function ServiceTemplate({ service }: { service: Service }) {
  return (
    // Full width on mobile, capped and centered from sm up
    <div className="relative isolate mx-auto w-full max-w-560 overflow-hidden">
      {/* =========================================================
          1. HERO
      ========================================================= */}
      <section className="relative isolate overflow-hidden rounded-b-3xl pt-36 pb-24 sm:pt-44 sm:pb-28">
        {/* Background image */}
        <div
          className="absolute inset-0 -z-30 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-1.jpg')" }}
          aria-hidden="true"
        />

        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0a0a0f]/95 via-[#0a0a0f]/80 to-[#0a0a0f]/30"
          aria-hidden="true"
        />

        {/* Glow */}
        <div
          className={`pointer-events-none absolute -top-40 -left-40 -z-10 h-[600px] w-[600px] rounded-full bg-gradient-to-br ${service.accent} opacity-[0.15] blur-[120px]`}
        />
        <div className="hero-blob hero-blob-one" />
        <div className="hero-blob hero-blob-two" />

        <div className="relative z-10 px-4 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <Reveal>
              <Link
                href="/"
                className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.15em] text-white shadow-sm backdrop-blur-md transition-colors hover:bg-white/20 dark:border-white/10 dark:bg-white/5 dark:text-[#a3ff12] dark:hover:bg-white/10"
              >
                SRG Digi World <span className="opacity-40">/</span>{" "}
                {service.category}
              </Link>

              <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-[72px]">
                {service.title}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:mt-8 sm:text-lg lg:text-xl">
                {service.description}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. OVERVIEW (rounded card)
      ========================================================= */}
      <div className="px-2 py-8 sm:px-8">
        <section className="rounded-3xl bg-[#f7f6f2] text-[#1a1a1a] transition-colors duration-500 dark:bg-[#090d18] dark:text-[#f7f6f2]">
          <div className="px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
            <Reveal>
              <p className="text-xl font-medium leading-[1.6] tracking-[-0.02em] text-black dark:text-white sm:text-2xl lg:text-3xl">
                {service.overview}
              </p>
            </Reveal>
          </div>
        </section>
      </div>

      {/* =========================================================
          3. BENEFITS GRID
      ========================================================= */}
      <div className="px-2 py-2 sm:px-4">
        <section className="rounded-3xl bg-white py-16 dark:bg-[#0a0a0f] sm:py-20 lg:py-24">
          <div className="px-4 sm:px-8 lg:px-12">
            <SectionHeading
              eyebrow="Why it matters"
              title="Built for growth."
              text="Technology should adapt to your ambition. These are the building blocks we bring together to create a better outcome."
            />

            <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2">
              {service.features.map((feature, i) => {
                const FeatureIcon = feature.icon;
                return (
                  <Reveal key={feature.title} delay={i * 0.08}>
                    <div className="h-full rounded-2xl border border-black/5 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#11111a] dark:hover:bg-[#1a1a24] sm:p-7">
                      <div className="grid size-12 place-items-center rounded-xl bg-[#f7f6f2] text-[#3F56F1] shadow-sm dark:bg-white/5 dark:text-[#a3ff12]">
                        <FeatureIcon size={22} />
                      </div>
                      <h3 className="mt-7 text-lg font-bold text-[#1a1a1a] dark:text-white sm:mt-8 sm:text-xl">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-neutral-400">
                        {feature.text}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          4. DARK BENEFITS SPLIT
      ========================================================= */}
      <div className="px-2 py-2 sm:px-4">
        <section className="overflow-hidden rounded-3xl bg-[#0b1220] text-white">
          <div className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7c5cff] dark:text-[#a3ff12]">
                  The difference it makes
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                  Progress should feel tangible.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
                  We keep the work close to the outcomes your team and customers
                  can actually feel.
                </p>
              </Reveal>

              <div className="grid gap-3 sm:gap-4">
                {service.benefits.map((benefit, i) => (
                  <Reveal key={benefit} delay={i * 0.06}>
                    <div className="flex items-center gap-4 border-b border-white/10 pb-4 text-base font-medium sm:pb-5 sm:text-lg">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#3F56F1]/20 text-[#7c5cff] dark:text-[#a3ff12]">
                        <Check size={16} />
                      </span>
                      {benefit}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          5. PROCESS TIMELINE
      ========================================================= */}
      <div className="px-2 py-2 sm:px-4">
        <section className="rounded-3xl bg-white py-16 dark:bg-[#0a0a0f] sm:py-20 lg:py-24">
          <div className="px-4 sm:px-8 lg:px-12">
            <div className="mb-12 flex flex-col items-center text-center sm:mb-16 lg:mb-20">
              <SectionHeading
                eyebrow="How we work together"
                title="A process built for momentum."
              />
            </div>

            <div className="relative mx-auto max-w-4xl">
              {/* Central line */}
              <div className="absolute left-5 top-2 h-[calc(100%-1rem)] w-px bg-slate-200 dark:bg-white/10 sm:left-6 md:left-1/2 md:-translate-x-1/2" />

              <div className="flex flex-col gap-10 sm:gap-12">
                {service.process.map((step, i) => {
                  const isEven = i % 2 === 0;
                  return (
                    <Reveal key={step.title} delay={i * 0.1}>
                      <div
                        className={`group relative flex flex-col gap-4 md:flex-row md:items-center md:gap-12 ${
                          isEven ? "md:flex-row" : "md:flex-row-reverse"
                        }`}
                      >
                        <div
                          className={`flex-1 pl-14 sm:pl-16 md:pl-0 ${
                            isEven ? "md:text-right" : "md:text-left"
                          }`}
                        >
                          <div className="rounded-2xl bg-[#f7f6f2] p-5 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md dark:bg-[#11111a] dark:shadow-black/40 sm:p-6">
                            <h3 className="text-lg font-bold text-[#1a1a1a] transition-colors duration-300 group-hover:text-[#3F56F1] dark:text-white dark:group-hover:text-[#a3ff12] sm:text-xl md:text-2xl">
                              {step.title}
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-neutral-400 md:text-base">
                              {step.text}
                            </p>
                          </div>
                        </div>

                        {/* Timeline dot */}
                        <div className="absolute left-5 top-5 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-[#f7f6f2] text-sm font-bold text-[#3F56F1] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.05),inset_-2px_-2px_4px_rgba(255,255,255,1)] transition-all duration-300 group-hover:bg-[#3F56F1] group-hover:text-white dark:bg-[#0a0a0f] dark:text-[#a3ff12] dark:shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6),inset_-2px_-2px_4px_rgba(255,255,255,0.05)] dark:group-hover:bg-[#a3ff12] dark:group-hover:text-[#0a0a0f] sm:left-6 md:left-1/2 md:top-1/2 md:-translate-y-1/2 md:translate-x-[-50%]">
                          0{i + 1}
                        </div>

                        <div className="hidden flex-1 md:block" />
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          6. FINAL CTA
      ========================================================= */}
      <div className="px-2 pb-4 pt-2 sm:px-4">
        <section className="rounded-3xl py-16 dark:bg-[#090d18] sm:py-20 lg:py-24">
          <div className="px-4 sm:px-8 lg:px-12">
            <Reveal>
              <FinalCta />
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}