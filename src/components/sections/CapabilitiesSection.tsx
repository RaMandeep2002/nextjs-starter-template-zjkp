// "use client";

import {
  useCallback,
  type MouseEvent,
  type ReactNode,
} from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import type { Service } from "@/data/services";

interface CapabilitiesSectionProps {
  service: Service;
}

type CardVariant = "featured" | "ink" | "base";

interface FeatureCardProps {
  variant: CardVariant;
  className?: string;
  children: ReactNode;
}

/* ---------- Card with cursor-following spotlight ---------- */

const baseClasses =
  "group relative isolate h-full overflow-hidden rounded-[2rem] border p-6 transition-all duration-500 sm:p-8 motion-reduce:transition-none";

const variantClasses: Record<CardVariant, string> = {
  // Hero card: solid brand colour with a grid texture
  featured:
    "border-transparent bg-[#3F56F1] text-white shadow-[0_30px_80px_-30px_rgba(63,86,241,0.7)] dark:bg-[#a3ff12] dark:text-slate-950 dark:shadow-[0_30px_80px_-30px_rgba(163,255,18,0.45)]",
  // Contrast card: deep ink, so the row alternates light / dark
  ink: "border-white/10 bg-[#12122b] text-white dark:border-[#a3ff12]/20 dark:bg-[#15151f]",
  // Quiet cards
  base: "border-black/5 bg-[#f7f6f2] hover:-translate-y-1 hover:border-[#3F56F1]/40 hover:shadow-[0_24px_60px_-28px_rgba(63,86,241,0.45)] dark:border-white/10 dark:bg-[#11111a] dark:hover:border-[#a3ff12]/40 dark:hover:shadow-[0_24px_60px_-28px_rgba(163,255,18,0.3)]",
};

const spotlight: Record<CardVariant, string> = {
  featured:
    "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.28), transparent 60%)",
  ink: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(63,86,241,0.45), transparent 60%)",
  base: "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(63,86,241,0.12), transparent 60%)",
};

function FeatureCard({ variant, className = "", children }: FeatureCardProps) {
  const onMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  return (
    <div
      onMouseMove={onMove}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {/* spotlight layer */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundImage: spotlight[variant] }}
      />
      {children}
    </div>
  );
}

/* ---------- Section ---------- */

export default function CapabilitiesSection({
  service,
}: CapabilitiesSectionProps) {
  return (
    <div id="capabilities" className="scroll-mt-28 px-2 py-2 sm:px-4">
      <section className="relative overflow-hidden rounded-3xl bg-white py-16 dark:bg-[#0a0a0f] sm:py-20 lg:py-28">
        {/* Ambient background: soft brand glows + fine dot grid */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 -top-32 size-[28rem] rounded-full bg-[#3F56F1]/15 blur-[110px] dark:bg-[#3F56F1]/25" />
          <div className="absolute -bottom-40 -right-24 size-[30rem] rounded-full bg-[#a3ff12]/0 blur-[120px] dark:bg-[#a3ff12]/10" />
          <div
            className="absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] dark:opacity-[0.35]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(63,86,241,0.22) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Why it matters"
            title="Built for growth."
            text="Technology should adapt to your ambition. These are the building blocks we bring together to create a better outcome."
          />

          <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {service.features.map((feature, i) => {
              const FeatureIcon = feature.icon;
              const featured = i === 0;
              const ink = i === 1;
              const variant: CardVariant = featured
                ? "featured"
                : ink
                  ? "ink"
                  : "base";

              // Wide hero card + narrow ink card, then a row of three
              const span = featured
                ? "md:col-span-2 lg:col-span-4"
                : "lg:col-span-2";

              return (
                <div key={feature.title} className={span}>
                  <Reveal delay={i * 0.06}>
                    <FeatureCard
                      variant={variant}
                      className={
                        featured
                          ? "min-h-[20rem] lg:min-h-[24rem]"
                          : "min-h-[16rem]"
                      }
                    >
                      {/* Featured: grid texture + oversized watermark icon */}
                      {featured && (
                        <>
                          <div
                            aria-hidden
                            className="absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(to_bottom_right,transparent,black_70%)]"
                            style={{
                              backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
                              backgroundSize: "44px 44px",
                            }}
                          />
                          <FeatureIcon
                            aria-hidden
                            strokeWidth={1.25}
                            className="pointer-events-none absolute -bottom-10 -right-10 size-64 rotate-[-12deg] opacity-[0.14] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110 motion-reduce:transition-none sm:size-80"
                          />
                        </>
                      )}

                      {/* Ink card: corner glow */}
                      {ink && (
                        <div
                          aria-hidden
                          className="absolute -right-16 -top-16 -z-10 size-52 rounded-full bg-[#3F56F1]/50 blur-3xl dark:bg-[#a3ff12]/20"
                        />
                      )}

                      <div className="flex h-full flex-col">
                        {/* Icon tile */}
                        <div
                          className={`grid size-14 place-items-center rounded-2xl transition-all duration-500 motion-reduce:transition-none ${
                            featured
                              ? "bg-white/20 text-white ring-1 ring-white/30 backdrop-blur dark:bg-black/10 dark:text-slate-950 dark:ring-black/10"
                              : ink
                                ? "bg-white/10 text-white ring-1 ring-white/15 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12] dark:ring-[#a3ff12]/30"
                                : "bg-white text-[#3F56F1] shadow-sm ring-1 ring-black/5 group-hover:bg-[#3F56F1] group-hover:text-white group-hover:ring-transparent dark:bg-white/5 dark:text-[#a3ff12] dark:ring-white/10 dark:group-hover:bg-[#a3ff12] dark:group-hover:text-slate-950"
                          }`}
                        >
                          <FeatureIcon size={featured ? 26 : 22} />
                        </div>

                        <div className="mt-auto pt-10">
                          <h3
                            className={`font-bold tracking-tight ${
                              featured
                                ? "max-w-md text-3xl sm:text-4xl lg:text-5xl lg:leading-[1.05]"
                                : "text-xl sm:text-2xl"
                            } ${
                              featured || ink
                                ? ""
                                : "text-[#1a1a1a] dark:text-white"
                            }`}
                          >
                            {feature.title}
                          </h3>
                          <p
                            className={`mt-3 text-sm leading-7 sm:text-base ${
                              featured
                                ? "max-w-md text-white/85 dark:text-slate-800"
                                : ink
                                  ? "text-white/70"
                                  : "text-slate-600 dark:text-neutral-400"
                            }`}
                          >
                            {feature.text}
                          </p>

                          {/* Accent line that draws in on hover */}
                          {!featured && (
                            <span
                              aria-hidden
                              className="mt-6 block h-[3px] w-10 rounded-full bg-[#3F56F1] transition-all duration-500 group-hover:w-24 dark:bg-[#a3ff12] motion-reduce:transition-none"
                            />
                          )}
                        </div>
                      </div>
                    </FeatureCard>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}