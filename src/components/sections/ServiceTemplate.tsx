import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Service } from "@/data/services";
import AboutSection from "./About";

export function ServiceTemplate({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <div className="bg-[#f7f6f2] text-[#1a1a1a] transition-colors duration-500 dark:bg-[#0a0a0f] dark:text-[#f7f6f2]">
      
      {/* 1. HERO SECTION (WordPress Block Style with Background Image) */}
      <section className="relative isolate overflow-hidden pt-40 pb-32 sm:pt-48 p-6">
        
        {/* === BACKGROUND IMAGE & OVERLAYS === */}
        <div
          className="absolute inset-0 -z-30 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero-1.jpg')", // <-- ADD YOUR IMAGE PATH HERE
          }}
          aria-hidden="true"
        />
        
        {/* Dark Gradient Overlay (Left to Right) to make text readable */}
        <div 
          className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0a0a0f]/95 via-[#0a0a0f]/80 to-[#0a0a0f]/20 dark:from-[#0a0a0f]/95 dark:via-[#0a0a0f]/80 dark:to-[#0a0a0f]/30" 
          aria-hidden="true" 
        />

        {/* Bottom Fade so the image blends into the page background seamlessly */}
        {/* <div 
          className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-[#f7f6f2] to-transparent dark:from-[#0a0a0f]" 
          aria-hidden="true" 
        /> */}

        {/* Glow Effects */}
        <div className={`pointer-events-none absolute -top-40 -left-40 -z-10 h-[700px] w-[700px] rounded-full bg-gradient-to-br ${service.accent} opacity-[0.15] blur-[120px]`} />
        <div className="hero-blob hero-blob-one" />
        <div className="hero-blob hero-blob-two" />
        
        <Container className="relative z-10">
          <div className="max-w-4xl">
            <Reveal>
              {/* Breadcrumb Pill */}
              <Link
                href="/"
                className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.15em] text-white shadow-sm backdrop-blur-md transition-colors hover:bg-white/20 dark:border-white/10 dark:bg-white/5 dark:text-[#a3ff12] dark:hover:bg-white/10"
              >
                SRG Digi World <span className="opacity-40">/</span> {service.category}
              </Link>

              {/* Headline - forced to white for contrast */}
              <h1 className="text-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl lg:text-[80px]">
                {service.title}
              </h1>
              
              {/* Description - forced to light gray/white for contrast */}
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
                {service.description}
              </p>

              {/* Primary Action */}
              {/* <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-[#3F56F1] px-8 text-[15px] font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#3245d8] hover:shadow-[0_12px_24px_-4px_rgba(63,86,241,0.4)] dark:bg-[#a3ff12] dark:text-[#0a0a0f] dark:hover:bg-[#8ce800]"
                >
                  Talk to an expert <ArrowRight size={18} />
                </Link>
              </div> */}
            </Reveal>
          </div>
          
          {/* Floating Overview Card */}
         
        </Container>
      </section>

      <section className="bg-[#f7f6f2] text-[#1a1a1a] transition-colors duration-500 dark:bg-[#0a0a0f] dark:text-[#f7f6f2]"> 
        <Container>
           <Section className="relative z-20 pb-0 py-8 mt-8 p-6">
              <div className="sm:p-12">
                <p className="text-2xl font-medium leading-[1.6] tracking-[-0.02em] text-black dark:text-white sm:text-3xl">
                  {service.overview}
                </p>
              </div>
          </Section>
        </Container>
      </section>

      {/* 3. BENEFITS / FEATURES GRID */}
      <Section className="py-24 service-hero ">
        <Container>
          <SectionHeading
            eyebrow="Why it matters"
            title="Built for growth."
            text="Technology should adapt to your ambition. These are the building blocks we bring together to create a better outcome."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            {service.features.map((feature, i) => {
              const FeatureIcon = feature.icon;
              return (
                <Reveal key={feature.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-black/5 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#11111a] dark:hover:bg-[#1a1a24]">
                    <div className="grid size-12 place-items-center rounded-xl bg-[#f7f6f2] text-[#3F56F1] shadow-sm dark:bg-white/5 dark:text-[#a3ff12]">
                      <FeatureIcon size={22} />
                    </div>
                    <h3 className="mt-8 text-xl font-bold text-[#1a1a1a] dark:text-white">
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
        </Container>
      </Section>

      {/* 4. DARK BANNER / BENEFITS SPLIT */}
      <Section className="bg-[#0b1220] text-white p-6">
        <Container className="py-24">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7c5cff] dark:text-[#a3ff12]">
                The difference it makes
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
                Progress should feel tangible.
              </h2>
              <p className="mt-6 max-w-md leading-8 text-slate-400">
                We keep the work close to the outcomes your team and customers
                can actually feel.
              </p>
            </div>
            <div className="grid gap-4">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-4 border-b border-white/10 pb-5 text-lg font-medium"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-[#3F56F1]/20 text-[#7c5cff] dark:text-[#a3ff12]">
                    <Check size={16} />
                  </span>
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. VERTICAL TIMELINE (Light/Dark adaptive) */}
      <Section className="service-hero py-24 p-6 pt-20">
        <Container>
          <div className="mb-20 flex flex-col items-center text-center">
            <SectionHeading
              eyebrow="How we work together"
              title="A process built for momentum."
            />
          </div>

          <div className="relative mx-auto max-w-4xl">
            {/* Central Line */}
            <div className="absolute left-6 top-2 h-[calc(100%-1rem)] w-px bg-slate-200 dark:bg-white/10 md:left-1/2 md:-translate-x-1/2" />

            <div className="flex flex-col gap-12">
              {service.process.map((step, i) => {
                const isEven = i % 2 === 0;
                return (
                  <Reveal key={step.title} delay={i * 0.1}>
                    <div className={`group relative flex flex-col gap-4 md:flex-row md:items-center md:gap-12 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}>
                      
                      {/* Content Box */}
                      <div className={`flex-1 pl-16 md:pl-0 ${isEven ? "md:text-right" : "md:text-left"}`}>
                        <div className="rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md dark:bg-[#11111a] dark:shadow-black/40">
                          <h3 className="text-xl font-bold text-[#1a1a1a] transition-colors duration-300 group-hover:text-[#3F56F1] dark:text-white dark:group-hover:text-[#a3ff12] md:text-2xl">
                            {step.title}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-neutral-400 md:text-base">
                            {step.text}
                          </p>
                        </div>
                      </div>

                      {/* Timeline Dot */}
                      <div className="absolute left-6 top-6 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-[#f7f6f2] text-sm font-bold text-[#3F56F1] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.05),inset_-2px_-2px_4px_rgba(255,255,255,1)] transition-all duration-300 group-hover:bg-[#3F56F1] group-hover:text-white dark:bg-[#0a0a0f] dark:text-[#a3ff12] dark:shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6),inset_-2px_-2px_4px_rgba(255,255,255,0.05)] dark:group-hover:bg-[#a3ff12] dark:group-hover:text-[#0a0a0f] md:left-1/2 md:top-1/2 md:-translate-y-1/2 md:translate-x-[-50%]">
                        0{i + 1}
                      </div>

                      {/* Spacer */}
                      <div className="hidden flex-1 md:block" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      {/* 6. FINAL CTA BLOCK */}
   <Section className="bg-white py-24 dark:bg-[#0a0a0f]">
      <Container>
        <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#0a0f1c] px-6 py-20 text-center shadow-2xl sm:px-12 sm:py-28 lg:px-20">
          
          {/* --- Background Effects --- */}
          {/* Subtle Dot Grid Pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
            }}
          />

          {/* Glowing Orbs (Brand Blue & Lime) */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-[400px] w-[400px] rounded-full bg-[#3F56F1]/40 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-[400px] w-[400px] rounded-full bg-[#a3ff12]/20 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70" />

          {/* Top Highlight Border */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* --- Content --- */}
          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#a3ff12] backdrop-blur-md">
              <Sparkles size={14} />
              Let's make it happen
            </div>

            <h2 className="font-display text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Ready to build something <br className="hidden sm:block" />
              that <span className="bg-gradient-to-r from-blue-400 to-[#a3ff12] bg-clip-text text-transparent">lasts?</span>
            </h2>
            
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Tell us where you want to go — we'll help you map the route to get there.
            </p>

            {/* Premium CTA Button */}
            <div className="mt-10 flex justify-center">
              <Link
                href="/contact"
                className="group/btn relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-8 text-sm font-bold text-slate-950 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(163,255,18,0.3)]"
              >
                <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover/btn:text-slate-900">
                  Start a conversation
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                </span>
                {/* Lime Green Hover Gradient */}
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#a3ff12] to-[#8ce800] opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
              </Link>
            </div>

            {/* Trust Microcopy */}
            <p className="mt-6 text-xs font-medium text-slate-400">
              No commitment required. Response within 24 hours.
            </p>
          </div>
        </div>
      </Container>
    </Section>

    </div>
  );
}