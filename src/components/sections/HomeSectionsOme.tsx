"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Check,
  ChevronDown,
  ChevronRight,
  Cloud,
  Code2,
  Globe2,
  Layers3,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Workflow,
  PenTool,
  Settings,
  Briefcase,
  Lightbulb,
  PieChart,
  HeadphonesIcon,
  ChevronLeft,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ReactNode, useState } from "react";
import { SectionHeading } from "../ui/SectionHeading";
import Image from "next/image";

function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}
    >
      {children}
    </div>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-300">
      <span className="h-2 w-2 rounded-full bg-lime-400" />
      {children}
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-3xl font-black leading-[1.08] tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text && (
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
          {text}
        </p>
      )}
    </div>
  );
}

const services = [
  {
    number: "01",
    icon: Layers3,
    title: "Zoho solutions",
    description:
      "Bring CRM, finance, operations, and reporting into one clear system your team can actually use.",
    href: "/zoho",
    accent: "from-blue-600 to-cyan-400",
  },
  {
    number: "02",
    icon: Cloud,
    title: "Salesforce consulting",
    description:
      "Build a more useful Salesforce experience with thoughtful architecture, automation, and adoption.",
    href: "/salesforce",
    accent: "from-violet-600 to-fuchsia-400",
  },
  {
    number: "03",
    icon: Code2,
    title: "Web development",
    description:
      "Create fast, flexible websites and applications that make your brand easier to discover and choose.",
    href: "/website-development",
    accent: "from-emerald-600 to-lime-400",
  },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[85vh] w-full items-center overflow-hidden bg-[#08101d] py-20 lg:py-28">
      {/* 1. Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-1.jpg')", // Replace with your actual image
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-black/60" aria-hidden="true" />

      {/* 2. Left Navigation Arrow */}
      {/* <button className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white/50 transition hover:border-white hover:text-white md:flex lg:left-10">
        <ChevronLeft size={24} strokeWidth={1.5} />
      </button> */}

      {/* 3. Right Navigation Arrow */}
      {/* <button className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white/50 transition hover:border-white hover:text-white md:flex lg:right-10">
        <ChevronRight size={24} strokeWidth={1.5} />
      </button> */}

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Main Content Column */}
          <div className="relative lg:col-span-9 xl:col-span-8">
            <Reveal>
              {/* Custom "Trusted" Badge */}
              <div className="mb-6 flex flex-col items-start gap-2">
                <span className="text-sm font-semibold tracking-wide text-white">
                  SRG DIGI WORLD
                </span>
                <div className="flex items-center gap-1">
                  <span className="h-[2px] w-12 bg-blue-600" />
                  <span className="h-[2px] w-2 bg-white/30" />
                </div>
              </div>

              {/* Headline */}
              <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                Make your next
                <br />
                <span className="text-blue-600"> move count</span>
              </h1>

              <Reveal delay={0.18}>
                <p className="mt-7 text-base leading-relaxed text-gray-300 dark:text-neutral-300 sm:text-lg md:text-xl">
                  We architect, integrate, and scale enterprise Zoho &amp;
                  Salesforce ecosystems, high-performance web platforms, and
                  automated pipelines that convert operational friction into
                  measurable momentum.
                </p>
              </Reveal>

              {/* Call to Action Button */}
              <div className="mt-10">
                <Link
                  href="#services"
                  className="group inline-flex items-center gap-2 rounded-full bg-blue-700 px-7 py-4 text-sm font-bold text-white shadow-lg transition-colors hover:bg-blue-800"
                >
                  Explore Our Service
                  <ChevronRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function TrustStrip() {
  return (
    <Container className="relative">
      {" "}
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-slate-200 py-7 text-sm dark:border-slate-800">
        <span className="font-semibold text-slate-500">
          Trusted by teams building what’s next
        </span>
        <div className="flex flex-wrap gap-x-8 gap-y-3 font-display text-lg font-bold tracking-tight text-slate-400">
          <span>ZOHO</span>
          <span>salesforce</span>
          <span>Next.js</span>
          <span>HubSpot</span>
        </div>
      </div>
    </Container>
  );
}

export function AboutSnapshot() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8fb] pt-30 dark:bg-[#08101d] sm:pt-36 pb-24">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/line-shape-2.png')",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 -z-10 bg-white/50 dark:bg-[#08101d]/50"
        aria-hidden="true"
      />

      <Container>
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <SectionTitle
              eyebrow="Why SRG Digi World"
              title={
                <>
                  Technology that feels{" "}
                  <span className="text-blue-700 dark:text-lime-300">
                    human.
                  </span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-2xl font-medium leading-9 tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              The best digital systems remove friction. They give your team more
              time to think, create, and serve customers.
            </p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
              With SRG DiGi World you choose inventiveness, clarity and
              productive outcome. Our team analyses your brand closely, studies
              the depths of it and formulates a plan of action that works the
              best for you. Each project is handled with utmost care and
              innovation so that you leave with a pleasant experience. We
              simplify technology and make it seem like cakewalk!
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:gap-3 dark:text-lime-300"
            >
              Meet the team <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

const brands = [
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
  { name: "Zoho", src: "/assets/img/zoho.svg" },
  { name: "Salesforce", src: "/assets/img/salesforce-original.svg" },
  // { name: "Brand 3", src: "/assets/img/brand/03.png" },
  // { name: "Brand 4", src: "/assets/img/brand/04.png" },
  // { name: "Brand 5", src: "/assets/img/brand/05.png" },
  // { name: "Brand 6", src: "/assets/img/brand/06.png" },
  // { name: "Brand 7", src: "/assets/img/brand/07.png" },
  // { name: "Brand 8", src: "/assets/img/brand/08.png" },
];

export function BrandCarousel() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-14 dark:bg-[#070a14] sm:py-16">
      {/* Soft edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-white to-transparent dark:from-[#070a14]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-white to-transparent dark:from-[#070a14]" />
      <Container>
        {" "}
        <div className="mx-auto max-w-7xl px-6">
          <h6
            // className="mb-10 text-center text-xs font-bold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400"
            className=" mb-10  text-2xl text-center  font-medium leading-9 tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            Brands Trust Us
          </h6>
        </div>
        {/* Marquee track */}
        <div className="group relative flex overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-16 pr-16 group-hover:[animation-play-state:paused]">
            {[...brands, ...brands].map((brand, i) => (
              <div
                key={`${brand.name}-${i}`}
                className="group flex h-24 w-36 shrink-0 flex-col items-center justify-center gap-3"
              >
                {/* Logo Image - Greyscale that colors on hover */}
                <div className="relative flex h-12 w-full items-center justify-center opacity-50 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 dark:opacity-40 dark:group-hover:opacity-100">
                  <Image
                    src={brand.src}
                    alt={brand.name}
                    width={140}
                    height={60}
                    className="max-h-full w-auto object-contain"
                  />
                </div>

                {/* Brand Name - Positioned at the bottom */}
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 transition-colors group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white">
                  {brand.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Marquee animation — add to globals.css if not using Tailwind config */}
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        :global(.animate-marquee) {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#f7f8fb] py-20 dark:bg-slate-950 sm:py-28"
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="What we do"
            title={
              <>
                The right tools for your{" "}
                <span className="text-blue-700 dark:text-lime-300">
                  next chapter.
                </span>
              </>
            }
            text="A focused team for the moments when your business needs more from technology."
          />
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-700 dark:text-lime-300"
          >
            Tell us what you’re building <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.08}>
                <Link
                  href={service.href}
                  className="group flex h-full min-h-[21rem] flex-col justify-between rounded-[1.75rem] border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_45px_rgba(15,23,42,.08)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-600"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br ${service.accent} text-white shadow-lg`}
                      >
                        <Icon size={22} />
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-300 dark:text-slate-600">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-9 font-display text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {service.description}
                    </p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-blue-700 group-hover:gap-3 dark:text-lime-300">
                    Learn more <ArrowRight size={16} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const stats = [
  {
    value: "35+",
    label: "Countries\nRepresented",
    icon: Globe2,
    active: false,
  },
  {
    value: "853+",
    label: "Completed\nProject",
    icon: Settings,
    active: true, // The blue middle card
  },
  {
    value: "55+",
    label: "Revenew\nIn per year", // Keeping typo from image, change to Revenue
    icon: BarChart3,
    active: false,
  },
  {
    value: "35+",
    label: "Experience\nTeam Member",
    icon: Code2,
    active: false,
  },
];

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[#f1ede6] py-24 dark:bg-slate-950 sm:py-32">
      {/* Background Flowing Lines (SVG) */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-multiply dark:opacity-10 dark:mix-blend-screen">
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-100 400 C 200 100, 400 600, 800 300 C 1100 100, 1300 400, 1600 200"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <path
            d="M-100 420 C 200 120, 400 620, 800 320 C 1100 120, 1300 420, 1600 220"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <path
            d="M-100 440 C 200 140, 400 640, 800 340 C 1100 140, 1300 440, 1600 240"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <path
            d="M-100 460 C 200 160, 400 660, 800 360 C 1100 160, 1300 460, 1600 260"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <path
            d="M-100 480 C 200 180, 400 680, 800 380 C 1100 180, 1300 480, 1600 280"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative flex flex-col items-center pt-12 transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Overlapping Circular Icon */}
              <div
                className={`absolute top-0 z-20 flex h-[84px] w-[84px] items-center justify-center rounded-full border-[6px] border-[#f1ede6] transition-colors dark:border-slate-950 ${
                  stat.active
                    ? "bg-blue-700 text-white shadow-lg shadow-blue-700/20"
                    : "bg-white text-blue-700 shadow-sm"
                }`}
              >
                <stat.icon size={32} strokeWidth={1.5} />
              </div>

              {/* Main Card Body */}
              <div
                className={`flex h-full w-full flex-col items-center rounded-sm bg-white px-6 pb-10 pt-16 text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:bg-slate-900 ${
                  stat.active ? "border-b-4 border-blue-700" : ""
                }`}
              >
                <strong className="mb-3 font-display text-5xl font-black text-slate-900 dark:text-white sm:text-6xl">
                  {stat.value}
                </strong>
                <span className="whitespace-pre-line text-[15px] font-semibold leading-relaxed text-slate-700 dark:text-slate-300">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
export function ProcessSection() {
  const steps = [
    "Listen and understand",
    "Shape the right strategy",
    "Build with care",
    "Improve as you grow",
  ];
  return (
    <section className="bg-white py-20 dark:bg-[#08101d] sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <SectionTitle
            eyebrow="How we work"
            title="A clearer path from idea to impact."
            text="No black boxes. No unnecessary layers. Just a thoughtful process and a team that keeps you in the loop."
          />
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {steps.map((step, index) => (
              <Reveal key={step} delay={index * 0.06}>
                <div className="flex items-center gap-5 py-5 first:pt-0">
                  <span className="font-mono text-sm font-bold text-blue-700 dark:text-lime-300">
                    0{index + 1}
                  </span>
                  <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                    {step}
                  </span>
                  <ArrowUpRight className="ml-auto text-slate-300" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

import { CheckCircle2 } from "lucide-react";

export function CertificationSection() {
  const certs = [
    { title: "Salesforce Certified", subtitle: "Administrator", icon: Cloud },
    {
      title: "Salesforce Certified",
      subtitle: "Platform Developer I",
      icon: Code2,
    },
    {
      title: "Salesforce Certified",
      subtitle: "Platform Developer II",
      icon: Users,
    },
    { title: "Salesforce Certified", subtitle: "CPQ Specialist", icon: Award },
    {
      title: "Zoho Advanced Partner",
      subtitle: "Implementation Specialist",
      icon: ShieldCheck,
    },
    {
      title: "Enterprise Security",
      subtitle: "SOC 2 & Cloud Compliance",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50/70 py-24 dark:bg-[#080b16]">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16068f]/[0.04] blur-3xl dark:bg-[#a3ff12]/[0.02]" />

      <Container>
        <div className="relative overflow-hidden rounded-[32px] border border-black/[0.08] bg-white/70 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0c1022]/70 dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)] md:p-12 lg:grid lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16">
          {/* Decorative Backdrops inside the card */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#16068f]/[0.08] blur-3xl dark:bg-[#a3ff12]/[0.05]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-3xl dark:bg-blue-500/[0.03]" />

          {/* LEFT COLUMN: Heading & Copy */}
          <div className="relative z-10 lg:pr-6">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#16068f]/20 bg-[#16068f]/[0.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#16068f] dark:border-[#a3ff12]/20 dark:bg-[#a3ff12]/[0.08] dark:text-[#a3ff12]">
              <ShieldCheck size={14} className="animate-pulse" />
              Enterprise Verification
            </span>

            <h2 className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl">
              Proven credentials.
              <br />
              <span className="bg-gradient-to-r from-[#16068f] to-[#7c5cff] bg-clip-text text-transparent dark:from-[#a3ff12] dark:to-[#71d7ff]">
                Zero guesswork.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
              We maintain active certifications with Salesforce, Zoho, and cloud
              infrastructure bodies so every architecture we recommend adheres
              to strict enterprise security, performance, and maintainability
              standards.
            </p>

            {/* Added Trust Indicators */}
            {/* <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2
                  size={16}
                  className="text-emerald-500 dark:text-[#a3ff12]"
                />
                Vetted Experts
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2
                  size={16}
                  className="text-emerald-500 dark:text-[#a3ff12]"
                />
                Active Badges
              </span>
            </div> */}
          </div>

          {/* RIGHT COLUMN: Grid of Certifications */}
          <div className="relative z-10 mt-10 grid gap-3.5 sm:grid-cols-2 lg:mt-0">
            {certs.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.subtitle}
                  className="group flex items-center gap-4 rounded-2xl border border-black/[0.06] bg-white/80 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16068f]/40 hover:bg-white hover:shadow-lg dark:border-white/[0.06] dark:bg-white/[0.03] dark:hover:border-[#a3ff12]/40 dark:hover:bg-white/[0.06]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#16068f]/10 text-[#16068f] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#16068f] group-hover:text-white dark:bg-[#a3ff12]/10 dark:text-[#a3ff12] dark:group-hover:bg-[#a3ff12] dark:group-hover:text-[#080b16]">
                    <Icon size={22} strokeWidth={2} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[13px] font-bold tracking-tight text-neutral-900 dark:text-white">
                      {c.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-neutral-500 transition-colors group-hover:text-neutral-700 dark:text-neutral-400 dark:group-hover:text-neutral-300">
                      {c.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

const testimonials = [
  {
    id: 1,
    quote:
      "They made a complicated transformation feel clear, collaborative, and completely manageable.",
    author: "Sarah Jenkins",
    role: "VP of Operations, TechFlow",
  },
  {
    id: 2,
    quote:
      "The new Zoho architecture saved our sales team 20+ hours a week. The ROI was visible within the first month.",
    author: "Marcus Chen",
    role: "Director of Sales, Apex Dynamics",
  },
  {
    id: 3,
    quote:
      "Our Next.js storefront loads instantly now. We saw a 34% jump in conversion rate just from the speed improvements alone.",
    author: "Elena Rodriguez",
    role: "Founder, Bloom & Co.",
  },
  {
    id: 4,
    quote:
      "The custom Salesforce CPQ integration was flawless. No more manual quotes, no more data errors. Just pure efficiency.",
    author: "David Alaba",
    role: "Enterprise Architect, NovaCorp",
  },
  {
    id: 5,
    quote:
      "Finding a partner who understands both the technical architecture and the business strategy is rare. SRG delivered on both fronts.",
    author: "Priya Sharma",
    role: "Chief Digital Officer, Horizon Group",
  },
];

// Split into two rows for the marquee effect
const row1 = [...testimonials.slice(0, 3), ...testimonials.slice(0, 3)];
const row2 = [
  ...testimonials.slice(3),
  ...testimonials.slice(3),
  ...testimonials.slice(3),
];

export function TestimonialsMarquee() {
  return (
    <section className="relative overflow-hidden bg-[#f7f8fb] py-20 dark:bg-slate-950 sm:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.04] blur-3xl dark:bg-blue-500/[0.02]" />

      <Container>
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <Eyebrow>Client perspective</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
            Trusted by teams who demand{" "}
            <span className="text-blue-700 dark:text-[#a3ff12]">
              excellence.
            </span>
          </h2>
        </div>
      </Container>

      {/* Marquee Container */}
      <div className="relative flex w-full flex-col gap-6 overflow-hidden py-4">
        {/* Left/Right linear Fades for the background color */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-[#f7f8fb] to-transparent dark:from-slate-950" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-[#f7f8fb] to-transparent dark:from-slate-950" />

        {/* Top Row - Scrolls Left */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max animate-marquee-left gap-6 pr-6 group-hover:[animation-play-state:paused]">
            {row1.map((testimonial, i) => (
              <TestimonialCard
                key={`row1-${testimonial.id}-${i}`}
                data={testimonial}
              />
            ))}
          </div>
        </div>

        {/* Bottom Row - Scrolls Right */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max animate-marquee-right gap-6 pr-6 group-hover:[animation-play-state:paused]">
            {row2.map((testimonial, i) => (
              <TestimonialCard
                key={`row2-${testimonial.id}-${i}`}
                data={testimonial}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind CSS Keyframes for the Marquee */}
      <style jsx>{`
        @keyframes marquee-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @keyframes marquee-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }
        :global(.animate-marquee-left) {
          animation: marquee-left 40s linear infinite;
        }
        :global(.animate-marquee-right) {
          animation: marquee-right 45s linear infinite;
        }
      `}</style>
    </section>
  );
}

// Sub-component for the individual cards to keep the code clean
function TestimonialCard({ data }: { data: (typeof testimonials)[0] }) {
  return (
    <div className="relative flex w-[320px] shrink-0 flex-col justify-between rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200/60 transition-all hover:-translate-y-1 hover:shadow-md dark:bg-slate-900 dark:ring-white/10 sm:w-[400px] sm:p-10">
      <Quote className="absolute right-6 top-6 h-8 w-8 text-slate-100 transition-colors group-hover:text-blue-100 dark:text-white/5 dark:group-hover:text-white/10" />

      <div>
        <div className="mb-4 flex gap-1 text-amber-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill="currentColor" />
          ))}
        </div>
        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
          “{data.quote}”
        </p>
      </div>

      <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6 dark:border-white/5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-700 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
          {data.author.charAt(0)}
        </div>
        <div>
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            {data.author}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {data.role}
          </div>
        </div>
      </div>
    </div>
  );
}
export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How quickly can SRG Digi World begin our implementation or custom build?",
      a: "Typically within 5 to 7 business days following our initial discovery call and scope alignment. We dedicate a senior architect and engineering pod from day one so there is no handoff lag.",
    },
    {
      q: "We have messy legacy data in spreadsheets or old CRMs. Can you clean and migrate it?",
      a: "Yes. Data hygiene and migration are core to our service. We build custom extraction, deduplication, and transformation scripts to ensure clean, structured imports into Zoho or Salesforce with zero data loss.",
    },
    {
      q: "Are your developers certified in Zoho and Salesforce?",
      a: "Yes, our team holds active certifications in Salesforce (Administrator, Platform Developer I & II, CPQ Specialist) and Zoho (Advanced Partner & Implementation Specialist), ensuring compliance with official best practices.",
    },
    {
      q: "What happens after our project launches? Do you provide ongoing maintenance?",
      a: "We offer tailored SLA support packages including 24/7 emergency error monitoring, ongoing feature additions, periodic schema optimizations, and quarterly workflow audits.",
    },
    {
      q: "Can you build custom web applications that integrate bi-directionally with our CRM?",
      a: "Absolutely. We specialize in building Next.js web applications, client portals, and e-commerce storefronts that communicate in real-time with your CRM and backend databases via secure REST APIs and webhooks.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50/70 py-24 dark:bg-[#080b16]">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            // centered
            eyebrow="Frequently Asked Questions"
            title="Everything you need to know about partnering with us."
            text="Have a specific challenge? Here are answers to the most common questions leaders ask before kicking off an engagement."
          />

          <div className="mt-12 space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-sm transition-all dark:border-white/[0.08] dark:bg-[#0c1022]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-neutral-900 transition hover:text-[#16068f] dark:text-neutral-100 dark:hover:text-[#a3ff12] sm:text-base"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`ml-4 shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 text-[#16068f] dark:text-[#a3ff12]"
                          : "text-neutral-400"
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="border-t border-black/[0.05] p-5 pt-3 text-xs leading-relaxed text-neutral-600 dark:border-white/[0.06] dark:text-neutral-400 sm:text-sm">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
export function FinalCta() {
  return (
    <section className="relative bg-white py-20 dark:bg-[#08101d] sm:py-28">
      <Container>
        <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#0a0f1c] px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-24 lg:px-20">
          {/* --- Background Effects --- */}
          {/* Subtle Dot Grid Pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(ellipse at center, black 40%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 40%, transparent 80%)",
            }}
          />

          {/* Glowing Orbs */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-[400px] w-[400px] rounded-full bg-blue-600/30 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-[400px] w-[400px] rounded-full bg-[#a3ff12]/20 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70" />

          {/* Top Highlight Border */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* --- Content --- */}
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-[#a3ff12]">Let's make it happen</p>

            <h2 className="mt-6 font-display text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Have a good idea? <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-blue-400 via-[#a3ff12] to-blue-400 bg-clip-text text-transparent">
                Let's give it room to grow.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Tell us where you're headed. We'll help you find the clearest way
              forward with architecture that scales with you.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group/btn relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-8 text-sm font-bold text-slate-950 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get a free consultation
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </span>
                {/* Hover Gradient Effect */}
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#a3ff12] to-emerald-400 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
              </Link>

              {/* <Link
                href="/services"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/30"
              >
                <Sparkles size={16} className="text-[#a3ff12]" />
                View our work
              </Link> */}
            </div>

            {/* Micro-copy / Trust indicator */}
            <p className="mt-8 text-xs font-medium text-slate-500">
              No commitment required. Response within 24 hours.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
const items = [
  "Zoho",
  "Zoho One",
  "Zoho CRM",
  "Zoho Creator",
  "Zoho Analytics",
  "Zoho Books",
  "Salesforce cloud",
  "Sales Cloud",
  "Service Cloud",
];

// Repeat the sequence so the track is long enough for a seamless loop
const repeated = [...items, ...items, ...items, ...items];

export function TextMarquee() {
  return (
    <div className="relative w-full overflow-hidden border-y border-black/6 bg-white py-10 dark:border-white/6 dark:bg-[#070a14]">
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-white to-transparent dark:from-[#070a14]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-white to-transparent dark:from-[#070a14]" />

      {/* Marquee track */}
      <div className="group flex overflow-hidden">
        <ul className="flex w-max animate-marquee items-center group-hover:paused">
          {repeated.map((label, i) => (
            <li
              key={`${label}-${i}`}
              className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
            >
              <span className="flex items-center">
                <Image
                  src="/assets/img/validated_svg.svg"
                  alt=""
                  width={28}
                  height={28}
                  aria-hidden
                  className="h-6 w-6 opacity-80 dark:invert sm:h-7 sm:w-7"
                />
              </span>
              <span className="whitespace-nowrap text-5xl font-bold uppercase tracking-tight text-neutral-900 dark:text-white sm:text-3xl md:text-6xl">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        :global(.animate-marquee) {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
}

const services_cu = [
  {
    id: "01",
    title: "Zoho One",
    desc: "Sed ut perspiciatis unde is voluptatem accusant",
    icon: PenTool,
    image: "/assets/01.jpg", // Replace with your actual image path
  },
  {
    id: "02",
    title: "Zoho CRM",
    desc: "Sed ut perspiciatis unde is voluptatem accusant",
    icon: Settings,
    image: "/assets/01.jpg",
  },
  {
    id: "03",
    title: "Zoho Creator",
    desc: "Sed ut perspiciatis unde is voluptatem accusant",
    icon: Briefcase,
    image: "/assets/01.jpg",
  },
];

export function ServicesCarousel() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#f1ede6] py-20 dark:bg-[#090d1c] lg:py-28">
      {/* Background Pattern (Dots) - Top Left */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/line-shape-2.png')",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 -z-10 bg-white/50 dark:bg-[#08101d]/50"
        aria-hidden="true"
      />
      {/* <div
        className="pointer-events-none absolute left-0 top-0 h-96 w-96 opacity-40 dark:opacity-10"
        style={{
          backgroundImage:
            "radial-linear(circle, #c0c0c0 2px, transparent 2px)",
          backgroundSize: "16px 16px",
          maskImage:
            "radial-linear(ellipse at top left, black 20%, transparent 70%)",
          WebkitMaskImage:
            "radial-linear(ellipse at top left, black 20%, transparent 70%)",
        }}
      /> */}

      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header Section */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-700">
              Our Most Premium Services
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.1] text-[#0f172a] dark:text-white sm:text-5xl lg:text-6xl">
              Most Experienced <br /> Our Services
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-blue-700 px-8 text-sm font-bold text-white shadow-lg transition-all hover:bg-blue-800 hover:shadow-xl dark:bg-[#a3ff12] dark:text-[#080b16]"
          >
            Explore Our Service
            <ChevronRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Services Grid/Carousel */}
        {/* Note: If you want it to actually slide like the image, you can swap this out for Embla Carousel or keep it as a horizontal scroll on mobile */}
        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 hide-scrollbar lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {services_cu.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="group relative flex h-[420px] w-[85vw] shrink-0 snap-center overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:w-[400px] lg:w-full lg:shrink dark:bg-[#111827]"
            >
              {/* Left Content Area */}
              <div className="relative z-10 flex w-[40%] flex-col justify-between py-8 pl-6 pr-2 sm:pl-8 transition-colors duration-300 group-hover:bg-slate-50 dark:group-hover:bg-[#151e31]">
                {/* Icon */}
                <div className="text-blue-700 dark:text-[#a3ff12]">
                  <service.icon size={42} strokeWidth={1.2} />
                </div>

                {/* Text Content */}
                <div>
                  <span className="mb-1 block text-sm font-bold text-blue-700 dark:text-[#a3ff12]">
                    {service.id}
                  </span>
                  <h3 className="mb-3 text-xl font-extrabold uppercase leading-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-[#a3ff12]">
                    {service.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {service.desc}
                  </p>
                </div>
              </div>

              {/* Right Image Area */}
              <div className="absolute inset-y-0 right-0 w-[55%]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out"
                />
                {/* linear Overlay to blend the image seamlessly into the white background */}
                {/* <div className="absolute inset-0 bg-linear-to-r from-white via-white/40 to-transparent dark:from-[#111827] dark:via-[#111827]/40" /> */}
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination / Progress Line */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <div className="h-1 w-12 rounded-full bg-white dark:bg-slate-700" />
          <div className="h-1 w-12 rounded-full bg-white dark:bg-slate-700" />
          <div className="h-1 w-12 rounded-full bg-white dark:bg-slate-700" />
          <div className="h-1 w-12 rounded-full bg-blue-700 dark:bg-[#a3ff12]" />
        </div>
      </div>
    </section>
  );
}

// --- Top Feature Strip Data ---
const features = [
  {
    title: "Innovative Solution\nFor Business",
    icon: Lightbulb,
    accentColor: "bg-blue-700",
    active: true,
  },
  {
    title: "Tech-Oriented\nServices",
    icon: PieChart,
    accentColor: "bg-[#d4b59b]", // Beige/Tan accent from image
    active: false,
  },
  {
    title: "World Class Support\nFor Customers",
    icon: HeadphonesIcon,
    accentColor: "bg-blue-700",
    active: true,
  },
];

// --- Bottom Checklist Data ---
const checklists = [
  "Professional Team Member",
  "Awards Winning IT Solutions Company",
  "Dedicated Tech Services",
];

export function AboutSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 dark:bg-slate-950 sm:py-28">
      {/* Top Left Subtle Diamond Pattern Background (Optional decorative touch) */}

      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/line-shape-2.png')",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 -z-10 bg-white/50 dark:bg-[#08101d]/50"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-20 -top-20 h-96 w-96 rotate-45 opacity-20">
        <div className="grid grid-cols-4 gap-2">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="h-16 w-16 rounded-md border border-slate-300 bg-slate-300"
            />
          ))}
        </div>
      </div>

      <Container className="relative z-10">
        {/* =========================================
            1. TOP FEATURE STRIP
            ========================================= */}
        <div className="mb-24 grid gap-6 md:grid-cols-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative flex h-[120px] items-center justify-between overflow-hidden bg-[#f4f5f7] px-8 py-6 dark:bg-slate-900"
            >
              <div className="relative z-10 pr-4">
                <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-500">
                  Features
                </span>
                <h3 className="whitespace-pre-line text-lg font-bold leading-tight text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
              </div>

              {/* Circular Icon overlapping the right block */}
              <div className="absolute right-6 top-1/2 z-20 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-sm dark:bg-slate-800">
                <feature.icon
                  className="text-blue-700 dark:text-blue-500"
                  size={26}
                  strokeWidth={1.5}
                />
              </div>

              {/* Colored Accent Strip on the right */}
              <div
                className={`absolute right-0 top-0 h-full w-[30%] transition-transform duration-500 group-hover:scale-x-105 group-hover:origin-right ${feature.accentColor}`}
              />
            </div>
          ))}
        </div>

        {/* =========================================
            2. MAIN CONTENT AREA (Split Layout)
            ========================================= */}
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* --- LEFT SIDE: Images & Layout --- */}
          <div className="relative mx-auto w-full max-w-lg lg:mx-0">
            {/* Blue Decorative Lines */}
            <div className="absolute -left-6 bottom-[20%] top-[10%] w-px bg-blue-600/30" />
            <div className="absolute -left-6 top-[10%] h-px w-8 bg-blue-600/30" />
            <div className="absolute bottom-[20%] left-[20%] right-0 h-px bg-blue-600/30" />

            {/* Main Image */}
            <div className="relative z-10 aspect-[4/5] w-[85%] overflow-hidden rounded-sm bg-slate-100">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                alt="Team working together"
                fill
                className="object-cover"
              />
            </div>

            {/* Secondary Overlapping Image */}
            <div className="absolute -bottom-12 right-0 z-20 aspect-square w-[45%] overflow-hidden rounded-sm border-4 border-white shadow-xl dark:border-slate-950">
              <Image
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=600"
                alt="Team collaborating"
                fill
                className="object-cover"
              />
            </div>

            {/* Custom SVG Award Badge */}
            {/* <div className="absolute -bottom-8 left-[15%] z-30 hidden sm:block">
              <AwardBadge />
            </div> */}
          </div>

          {/* --- RIGHT SIDE: Text Content --- */}
          <div className="pt-12 lg:pt-0">
            <span className="text-[13px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-500">
              SRG DIGI WORLD
            </span>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.15] tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              We Choose Inventiveness <br className="hidden sm:block" />
              Clarity &amp; Productive <br className="hidden sm:block" />
              Outcomes
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-500 dark:text-slate-400">
              We analyze your brand closely, formulate the best plan of action,
              and simplify technology so it feels like a cakewalk. Each project
              is handled with utmost care and innovation for a pleasant
              experience.
            </p>

            {/* Percentage Circles */}
            {/* <div className="mt-10 flex flex-wrap items-center gap-8 sm:gap-12">
              <CircularProgress percent={68} title="Business Strategy" />
              <CircularProgress
                percent={93}
                title="Real Technology Solutions"
              />
            </div> */}

            {/* Checklist */}
            <ul className="mt-10 space-y-4">
              {checklists.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Bottom CTA Row */}
            <div className="mt-12 flex flex-col items-start gap-8 sm:flex-row sm:items-center">
              <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-blue-700 px-8 text-sm font-bold text-white transition-colors hover:bg-blue-800">
                Explore More About
                <ChevronRight size={16} />
              </button>

              {/* Author Profile */}
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-sm dark:border-slate-800">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
                    alt="Mehedi H"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-signature text-2xl font-medium text-slate-900 dark:text-white">
                    Rahul
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-500">
                    CEO & Founder
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

// --- SUB-COMPONENT: Circular Progress ---
function CircularProgress({
  percent,
  title,
}: {
  percent: number;
  title: string;
}) {
  // Calculate stroke dasharray (r=24, circumference ~ 150.8)
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex items-center gap-4">
      <div className="relative flex h-16 w-16 items-center justify-center">
        {/* Background Circle */}
        <svg
          className="absolute inset-0 h-full w-full -rotate-90 transform"
          viewBox="0 0 56 56"
        >
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="3"
            className="text-slate-100 dark:text-slate-800"
          />
          {/* Progress Circle */}
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="text-blue-700 dark:text-blue-500"
          />
        </svg>
        <span className="text-sm font-black text-slate-900 dark:text-white">
          {percent}%
        </span>
      </div>
      <span className="whitespace-pre-line text-sm font-bold leading-tight text-slate-900 dark:text-white">
        {title}
      </span>
    </div>
  );
}

// --- SUB-COMPONENT: Award Badge SVG ---
function AwardBadge() {
  return (
    <div className="relative flex h-36 w-36 items-center justify-center drop-shadow-xl">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {/* Starburst background */}
        <polygon
          points="50,0 55,10 65,5 68,15 80,12 80,25 92,25 88,38 98,42 90,52 100,60 90,68 98,80 85,82 88,95 75,92 72,100 60,92 50,100 40,92 28,100 25,92 12,95 15,82 2,80 10,68 0,60 10,52 2,42 12,38 8,25 20,25 20,12 32,15 35,5 45,10"
          fill="#123a9e"
        />
        {/* Inner Gold Circle */}
        <circle
          cx="50"
          cy="50"
          r="32"
          fill="#1b1b1b"
          stroke="#d4af37"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center justify-center pt-1 text-white">
        <span className="font-serif text-2xl italic text-[#d4af37]">Best</span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white">
          Award
        </span>
        <div className="mt-1 flex gap-1 text-[#d4af37]">
          <span className="text-[8px]">★</span>
          <span className="text-[8px]">★</span>
          <span className="text-[8px]">★</span>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-[#08101d]">
      <Hero />
      {/* <TrustStrip /> */}
      <BrandCarousel />
      <AboutSection />
      {/* <AboutSnapshot /> */}
      <ServicesCarousel />
      {/* <ServicesSection /> */}
      <TextMarquee />
      {/* <ProcessSection /> */}
      <CertificationSection />
      <StatsSection />
      <TestimonialsMarquee />
      <FaqSection />
      <FinalCta />
    </main>
  );
}
