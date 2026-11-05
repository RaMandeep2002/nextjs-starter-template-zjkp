import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
  ArrowUpRight,
  BarChart3,
  Code2,
  Database,
  Globe2,
  LayoutDashboard,
  LockKeyhole,
  RefreshCw,
  ServerCog,
  Sparkles,
} from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore the digital, CRM, development, and marketing services from SRG Digi World.",
};

const services = [
  {
    title: "Custom Software Development",
    description:
      "Purpose-built software that turns complex workflows into a competitive advantage.",
    icon: Code2,
    href: "/website-development",
    tone: "from-blue-500 to-indigo-600",
  },
  {
    title: "Website Design & Development",
    description:
      "Fast, considered digital experiences that make your business easier to choose.",
    icon: Globe2,
    href: "/website-development",
    tone: "from-cyan-500 to-blue-600",
  },
  {
    title: "CRM Implementation & Strategy",
    description:
      "Clearer pipelines, connected customer context, and systems your team will use.",
    icon: LayoutDashboard,
    href: "/salesforce",
    tone: "from-violet-500 to-purple-600",
  },
  {
    title: "Data & Business Intelligence",
    description:
      "Bring your data together so every decision is grounded in a sharper picture.",
    icon: BarChart3,
    href: "/zoho",
    tone: "from-amber-400 to-orange-500",
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "Reliable foundations that keep your tools, teams, and customers moving forward.",
    icon: ServerCog,
    href: "/contact",
    tone: "from-emerald-400 to-teal-600",
  },
  {
    title: "Data Security & Compliance",
    description:
      "Practical safeguards that protect sensitive information without slowing people down.",
    icon: LockKeyhole,
    href: "/contact",
    tone: "from-rose-400 to-red-600",
  },
  {
    title: "App Development & UI/UX",
    description:
      "Useful, intuitive products designed around the people who rely on them every day.",
    icon: Database,
    href: "/website-development",
    tone: "from-fuchsia-500 to-violet-600",
  },
  {
    title: "Digital Marketing & Growth",
    description:
      "Content, campaigns, and insight that turn attention into sustainable momentum.",
    icon: RefreshCw,
    href: "/digital-marketing",
    tone: "from-sky-400 to-cyan-600",
  },
] as const;

export default function ServicesPage() {
  return (
    <div className="relative overflow-hidden ">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 left-1/2 h-[34rem] w-[46rem] -translate-x-1/2 rounded-full bg-blue-200/35 blur-[120px] dark:bg-blue-900/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-12rem] top-[38rem] h-[28rem] w-[28rem] rounded-full bg-violet-200/30 blur-[110px] dark:bg-violet-900/15"
      />

      <section className="relative isolate overflow-hidden pt-40 pb-32 sm:pt-48">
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
        <div
          className={`pointer-events-none absolute -top-40 -left-40 -z-10 h-[700px] w-[700px] rounded-full bg-gradient-to-br opacity-[0.15] blur-[120px]`}
        />
        <div className="hero-blob hero-blob-one" />
        <div className="hero-blob hero-blob-two" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <Reveal>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
                Our Services
              </h2>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative px-5 pb-24 pt-36 sm:px-8 sm:pb-32 sm:pt-44 rounded-3xl bg-[#f7f6f2] text-[#0a1020] dark:bg-[#090d18] dark:text-white">
        <div className="mx-auto w-full max-w-7xl ">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-white/75 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-600 shadow-sm backdrop-blur dark:border-blue-400/20 dark:bg-white/5 dark:text-blue-300">
                Our focusable services
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 text-4xl font-bold leading-[1.08] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
                How we work to help you
                <br className="hidden sm:block" />{" "}
                <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                  build what&apos;s next.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
                From the first idea to the systems that keep it running, we
                bring strategy, design, and technology together around your
                goals.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Reveal
                  key={service.title}
                  delay={index * 0.06}
                  className="h-full"
                >
                  <Link
                    href={service.href}
                    className="group relative flex h-full min-h-[285px] flex-col overflow-hidden border border-slate-200/80 bg-white/80 p-7 shadow-[0_12px_45px_rgba(30,64,175,0.06)] backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_55px_rgba(30,64,175,0.15)] dark:border-white/10 dark:bg-white/[0.045] dark:hover:border-blue-400/30 dark:hover:shadow-[0_22px_55px_rgba(0,0,0,0.25)]"
                  >
                    {/* Slide-up Blue Background Overlay */}
                    <div className="absolute inset-0 z-0 translate-y-full bg-blue-700 transition-transform duration-500 ease-in-out group-hover:translate-y-0" />

                    {/* Content Wrapper - z-index applied so it sits above the blue overlay */}
                    <div className="relative z-10 flex h-full flex-col">
                      {/* Icon (Transitions to white) */}
                      <div className="grid size-14 place-items-center text-blue-600 transition-colors duration-300 group-hover:text-white">
                        <Icon size={30} strokeWidth={1.8} />
                      </div>

                      <div className="mt-8 flex flex-1 flex-col">
                        {/* Title (Transitions to white) */}
                        <h2 className="max-w-[15rem] text-xl font-bold leading-snug tracking-[-0.035em] text-slate-950 transition-colors duration-300 group-hover:text-white dark:text-white">
                          {service.title}
                        </h2>

                        {/* Description (Transitions to light blue/white) */}
                        <p className="mt-3 text-sm leading-7 text-slate-500 transition-colors duration-300 group-hover:text-blue-100 dark:text-slate-400 dark:group-hover:text-blue-100">
                          {service.description}
                        </p>

                        {/* Explore Button & Arrow */}
                        <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-blue-600 transition-colors duration-300 group-hover:text-white dark:text-blue-300 dark:group-hover:text-white">
                          <span className="transition-opacity duration-300 group-hover:opacity-100">
                            Explore service
                          </span>
                          <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>


       <Section className="bg-white py-24 dark:bg-[#0a0a0f] p-6 lg:p-8">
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
