"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Code2,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

/* ---------- Reusable wrappers ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });

  return (
    <motion.div
      aria-hidden="true"
      className="home-scroll-progress"
      style={{ scaleX, transformOrigin: "0% 50%" }}
    />
  );
}

function HeroAtmosphere() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 45, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 45, damping: 20 });
  const orbX = useTransform(smoothX, (value) => value * 0.45);
  const orbY = useTransform(smoothY, (value) => value * 0.45);
  const frameRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!frameRef.current || event.pointerType === "touch") return;
    const bounds = frameRef.current.getBoundingClientRect();
    pointerX.set(event.clientX - (bounds.left + bounds.width / 2));
    pointerY.set(event.clientY - (bounds.top + bounds.height / 2));
  }

  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div
      ref={frameRef}
      className="pointer-events-auto absolute inset-0 z-0 overflow-hidden"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-hidden="true"
    >
      <motion.div className="home-ambient-orb home-ambient-orb-one" style={{ x: orbX, y: orbY }} />
      <motion.div className="home-ambient-orb home-ambient-orb-two" style={{ x: useTransform(smoothX, (value) => value * -0.2), y: useTransform(smoothY, (value) => value * -0.2) }} />
      <div className="home-hero-noise" />
      <div className="home-hero-scanline" />
      <div className="home-hero-ring home-hero-ring-one" />
      <div className="home-hero-ring home-hero-ring-two" />
    </div>
  );
}

function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-6 ${className}`}>
      {children}
    </div>
  );
}

function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
      {children}
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
}) {
  return (
    <div className="max-w-xl">
      <span className="mb-4 inline-block text-xs uppercase tracking-[0.22em] text-[#7c5cff]">
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-[#0a0a0f] dark:text-[#f7f6f2] md:text-5xl">
        {title}
      </h2>
      {text && (
        <p className="mt-6 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          {text}
        </p>
      )}
    </div>
  );
}

/* ---------- Site config ---------- */
const siteConfig = {
  stats: [
    { value: "50", suffix: "+", label: "Projects shipped" },
    { value: "12", suffix: "+", label: "Platform partners" },
    { value: "98", suffix: "%", label: "Client retention" },
    { value: "8", suffix: "yrs", label: "In the field" },
  ],
};

export function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#f7f6f2] pt-20 transition-colors duration-500 dark:bg-[#0a0a0f]">
      <ScrollProgress />
      <HeroAtmosphere />
      
      {/* Background Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-100 dark:opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Neon Blue Pixel Blocks - Top Left */}
      <div className="absolute left-0 top-0 z-0 scale-50 origin-top-left blur-[1.5px] sm:scale-75 md:scale-100 md:blur-0">
        <div className="relative h-64 w-64">
          <div className="absolute left-[80px] top-0 h-[80px] w-[160px] bg-[#16068f]" />
          <div className="absolute left-[80px] top-[80px] h-[80px] w-[80px] bg-[#16068f]" />
          <div className="absolute left-[0px] top-[160px] h-[80px] w-[80px] bg-[#16068f]" />
          <div className="absolute left-[80px] top-[160px] h-[80px] w-[80px] bg-[#16068f]" />
        </div>
      </div>

      {/* Neon Blue Pixel Blocks - Bottom Right */}
      <div className="absolute bottom-0 right-0 z-0 scale-50 origin-bottom-right blur-[1.5px] sm:scale-75 md:scale-100 md:blur-0">
        <div className="relative h-64 w-64">
          <div className="absolute bottom-[80px] right-0 h-[80px] w-[80px] bg-[#16068f]" />
          <div className="absolute bottom-[0px] right-0 h-[80px] w-[80px] bg-[#16068f]" />
          <div className="absolute bottom-[0px] right-[80px] h-[80px] w-[80px] bg-[#16068f]" />
          <div className="absolute bottom-[0px] right-[160px] h-[80px] w-[80px] bg-[#16068f]" />
        </div>
      </div>

      {/* Dotted Arrows - Left & Right */}
      <div className="absolute left-4 top-1/2 flex -translate-y-1/2 gap-1 opacity-20 blur-[1px] sm:left-6 sm:gap-2 sm:opacity-30 md:left-10 md:blur-0">
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="text-base font-light text-neutral-500 dark:text-neutral-400 sm:text-lg md:text-2xl"
          >
            {">"}
          </span>
        ))}
      </div>
      <div className="absolute right-4 top-1/2 flex -translate-y-1/2 gap-1 opacity-20 blur-[1px] sm:right-6 sm:gap-2 sm:opacity-30 md:right-10 md:blur-0">
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="text-base font-light text-neutral-500 dark:text-neutral-400 sm:text-lg md:text-2xl"
          >
            {"<"}
          </span>
        ))}
      </div>

      <Container className="relative z-10 flex flex-col items-center text-center">
        <Reveal>
          {/* Main Giant Text + Logo */}
          <div className="flex items-center justify-center">
            <h1 className="home-hero-title font-sans text-[11vw] font-bold leading-[0.95] tracking-tighter text-[#1a1a1a] transition-colors dark:text-[#f7f6f2] md:text-[8vw] lg:text-[110px]">
              Build the future{" "}
              <span className="bg-gradient-to-r from-[#16068f] to-[#7c5cff] bg-clip-text text-transparent dark:from-[#a3ff12] dark:to-[#7c5cff]">
                with clarity.
              </span>
            </h1>
          </div>
          {/* Subtitle */}
          <p className="mx-auto mt-12 max-w-lg text-center text-[15px] font-medium leading-relaxed text-[#1a1a1a] transition-colors dark:text-neutral-300 md:text-lg">
            We turn ideas into timeless digital experiences
            <br />
            through thoughtful strategy and refined aesthetics.
          </p>

          {/* Buttons - NEUMORPHIC */}
          <div className="mt-12 flex flex-col items-center justify-center sm:flex-row">
            <Link
              href="/services"
              className="group inline-flex h-14 w-full max-w-60 items-center justify-center gap-3 rounded-[16px] bg-[#1a1a1a] px-3 pr-8 text-[15px] font-medium text-white transition-all duration-200 ease-out 
              shadow-[0_8px_16px_-4px_rgba(0,0,0,0.3),inset_0_2px_4px_rgba(255,255,255,0.15)] 
              hover:-translate-y-1 hover:shadow-[0_12px_24px_-4px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.2)] 
              active:translate-y-0 active:shadow-[inset_0_4px_8px_rgba(0,0,0,0.6)] 
              dark:bg-white dark:text-[#1a1a1a] dark:shadow-[0_8px_16px_-4px_rgba(255,255,255,0.1),inset_0_2px_4px_rgba(255,255,255,0.8)]
              dark:hover:shadow-[0_12px_24px_-4px_rgba(255,255,255,0.15),inset_0_2px_4px_rgba(255,255,255,0.9)]
              dark:active:shadow-[inset_0_4px_8px_rgba(0,0,0,0.2)]
              sm:w-auto"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#a3ff12] text-[#1a1a1a] shadow-[inset_0_-2px_4px_rgba(0,0,0,0.2),inset_0_2px_4px_rgba(255,255,255,0.5)]">
                <ArrowUpRight size={20} strokeWidth={2.5} />
              </span>
              Explore Services
            </Link>
          </div>
        </Reveal>
      </Container>
      <div className="home-hero-cue" aria-hidden="true">
        <span>Scroll to explore</span>
        <i />
      </div>
    </section>
  );
}

/* ---------- TRUST STRIP ---------- */
import { Cloud, Layers } from "lucide-react";

export function TrustStrip() {
  const partners = [
    { name: "Zoho", icon: Layers },
    { name: "Salesforce", icon: Cloud },
  ];

  return (
    // NEUMORPHIC INSET BORDER
    <div className="w-full border-y border-black/[0.04] bg-[#f7f6f2] shadow-[inset_0_4px_12px_rgba(0,0,0,0.03),inset_0_-4px_12px_rgba(255,255,255,0.8)] transition-colors dark:border-white/[0.02] dark:bg-[#0a0a0f] dark:shadow-[inset_0_4px_12px_rgba(0,0,0,0.5),inset_0_-1px_1px_rgba(255,255,255,0.05)]">
      <Container className="px-0 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-6">
          
          <div className="flex flex-col items-start justify-center border-b border-r border-black/[0.04] px-6 py-8 dark:border-white/[0.04] md:border-b-0">
            <span className="text-[10px] font-bold uppercase leading-relaxed tracking-[0.15em] text-[#1a1a1a] dark:text-[#f7f6f2]">
              {"//WE'VE"}
              <br />
              TRUSTED BY
            </span>
          </div>

          {partners.map((partner, i) => {
            const Icon = partner.icon;
            const isLastInMobileRow = (i + 1) % 2 === 0;
            const isLastInDesktop = i === partners.length - 1;
            
            return (
              <div
                key={i}
                className={`
                  group flex h-28 items-center justify-center border-b border-black/[0.04] px-6 transition-colors dark:border-white/[0.04] md:border-b-0
                  ${!isLastInMobileRow ? "border-r" : "md:border-r"} 
                  ${isLastInDesktop ? "md:border-r-0" : ""}
                  ${i === 0 ? "border-r" : ""}
                `}
              >
                <div className="flex items-center gap-2 opacity-50 transition-all duration-300 group-hover:opacity-100 dark:opacity-60 dark:group-hover:opacity-100">
                  <Icon size={28} className="text-[#1a1a1a] dark:text-[#f7f6f2]" strokeWidth={2.5} />
                  <span className="text-lg font-bold tracking-tight text-[#1a1a1a] dark:text-[#f7f6f2]">
                    {partner.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}

/* ---------- ABOUT ---------- */
function ValueCard({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof Sparkles;
  title: string;
  text: string;
}) {
  return (
    <Reveal className="h-full" delay={0.1}>
      {/* NEUMORPHIC CARD */}
      <div className="h-full rounded-[24px] bg-[#f7f6f2] p-8 transition-all duration-300 ease-out 
        shadow-[8px_8px_16px_rgba(0,0,0,0.06),-8px_-8px_16px_rgba(255,255,255,1)] 
        hover:-translate-y-1 hover:shadow-[12px_12px_24px_rgba(0,0,0,0.08),-12px_-12px_24px_rgba(255,255,255,1)] 
        dark:bg-[#0a0a0f] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.03)] 
        dark:hover:shadow-[12px_12px_24px_rgba(0,0,0,0.5),-12px_-12px_24px_rgba(255,255,255,0.04)]">
        <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[#f7f6f2] text-[#0a0a0f] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.06),inset_-2px_-2px_4px_rgba(255,255,255,1)] dark:bg-[#0a0a0f] dark:text-[#a3ff12] dark:shadow-[inset_2px_2px_4px_rgba(0,0,0,0.4),inset_-2px_-2px_4px_rgba(255,255,255,0.03)]">
          <Icon size={19} />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-[#0a0a0f] dark:text-[#f7f6f2]">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {text}
        </p>
      </div>
    </Reveal>
  );
}

export function AboutSnapshot() {
  return (
    <Section className="bg-[#f7f6f2] dark:bg-[#0a0a0f]">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="A better way forward"
              title="Technology should feel like momentum."
              text="We make complex technology feel simple. By pairing strategy with thoughtful execution, we help ambitious teams move from scattered ideas to connected, productive outcomes."
            />
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-1.5 border-b border-current pb-0.5 text-sm font-medium text-[#0a0a0f] transition hover:gap-3 hover:text-[#7c5cff] dark:text-[#f7f6f2] dark:hover:text-[#a3ff12]"
            >
              More about our approach <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <div className="grid gap-[18px]">
            <ValueCard
              icon={Sparkles}
              title="Inventiveness"
              text="Fresh thinking grounded in your real business context."
            />
            <ValueCard
              icon={ShieldCheck}
              title="Clarity"
              text="Simple systems, clear decisions, zero unnecessary noise."
            />
            <ValueCard
              icon={BarChart3}
              title="Outcomes"
              text="Technology that earns its place by moving work forward."
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- SERVICES ---------- */
export function ServicesSection() {
  const cards = [
    {
      title: "Zoho ecosystem",
      description: "Connected tools for teams that want to work smarter.",
      href: "/zoho/zoho-one",
      icon: Workflow,
      tag: "01",
    },
    {
      title: "Salesforce",
      description: "Customer relationships built for meaningful growth.",
      href: "/salesforce/sales-cloud",
      icon: Users,
      tag: "02",
    },
    {
      title: "Web development",
      description: "Digital experiences that feel unmistakably yours.",
      href: "/website-development",
      icon: Code2,
      tag: "03",
    },
  ];

  return (
    <Section id="services" className="bg-[#0a0a0f] text-[#f7f6f2]">
      <Container>
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div>
            <span className="mb-4 inline-block text-xs uppercase tracking-[0.22em] text-[#a3ff12]">
              What we do
            </span>
            <h2 className="font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              The connected advantage.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400">
              From the platform beneath your business to the story you share
              with the world, we connect the pieces that create momentum.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 border-b border-current pb-0.5 text-sm font-medium text-[#f7f6f2] transition hover:gap-3 hover:text-[#a3ff12]"
          >
            Let&apos;s work together <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map(({ title, description, href, icon: Icon, tag }, i) => (
            <Reveal key={href} delay={i * 0.08}>
              {/* DARK NEUMORPHIC CARD */}
              <Link
                href={href}
                className="group relative block overflow-hidden rounded-[24px] bg-[#0a0a0f] p-8 transition-all duration-300 ease-out 
                  shadow-[8px_8px_16px_rgba(0,0,0,0.6),-8px_-8px_16px_rgba(255,255,255,0.03)] 
                  hover:-translate-y-1 hover:shadow-[12px_12px_24px_rgba(0,0,0,0.8),-12px_-12px_24px_rgba(255,255,255,0.04)]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-neutral-500">
                    {tag}
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0a0a0f] text-[#a3ff12] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6),inset_-2px_-2px_4px_rgba(255,255,255,0.05)] transition group-hover:bg-[#a3ff12] group-hover:text-[#0a0a0f] group-hover:shadow-none">
                    <Icon size={21} />
                  </span>
                </div>
                <h3 className="font-display text-2xl tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {description}
                </p>
                <span className="absolute bottom-8 right-8 text-neutral-500 transition group-hover:text-[#a3ff12]">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- STATS ---------- */
export function StatsSection() {
  return (
    <Section className="bg-[#f1f0ea] dark:bg-[#141420]">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_2fr] lg:items-center">
          <div>
            <span className="mb-4 inline-block text-xs uppercase tracking-[0.22em] text-[#7c5cff] dark:text-[#a3ff12]">
              The numbers behind the work
            </span>
            <p className="font-display text-3xl leading-tight text-[#0a0a0f] dark:text-[#f7f6f2]">
              Small enough to care.
              <br />
              <strong className="font-semibold">
                Experienced enough to deliver.
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {siteConfig.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="border-l-2 border-[#a3ff12] pl-4">
                  <b className="font-display text-4xl font-medium text-[#0a0a0f] dark:text-[#f7f6f2]">
                    {stat.value}
                    <em className="not-italic text-[#7c5cff] dark:text-[#a3ff12]">
                      {stat.suffix}
                    </em>
                  </b>
                  <span className="mt-2 block text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-neutral-400">
                    {stat.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- PROCESS ---------- */
export function ProcessSection() {
  const steps = [
    [
      "01",
      "Discover",
      "We ask better questions to understand what will actually make a difference.",
    ],
    [
      "02",
      "Plan",
      "We turn insight into a focused roadmap with clear priorities and momentum.",
    ],
    [
      "03",
      "Build",
      "We make the system, experience, or campaign feel as good as the idea.",
    ],
    [
      "04",
      "Support",
      "We stay close, measure what matters, and help your progress compound.",
    ],
  ];

  return (
    <Section className="bg-[#f7f6f2] dark:bg-[#0a0a0f]">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            eyebrow="Our way of working"
            title="A clear path from idea to impact."
            text="The best digital work is a conversation, not a handoff. Our process keeps your people close and your outcomes in view."
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {steps.map(([number, title, text], i) => (
              <Reveal key={title} delay={i * 0.08}>
                {/* NEUMORPHIC PROCESS CARD */}
                <div className="rounded-[24px] bg-[#f7f6f2] p-7 transition-all duration-300 ease-out 
                  shadow-[8px_8px_16px_rgba(0,0,0,0.06),-8px_-8px_16px_rgba(255,255,255,1)] 
                  hover:-translate-y-1 hover:shadow-[12px_12px_24px_rgba(0,0,0,0.08),-12px_-12px_24px_rgba(255,255,255,1)]
                  dark:bg-[#0a0a0f] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.03)] 
                  dark:hover:shadow-[12px_12px_24px_rgba(0,0,0,0.5),-12px_-12px_24px_rgba(255,255,255,0.04)]">
                  <span className="font-display text-sm text-[#7c5cff] dark:text-[#a3ff12]">
                    {number}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-[#0a0a0f] dark:text-[#f7f6f2]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- CERTIFICATION ---------- */
export function CertificationSection() {
  return (
    <Section className="bg-[#0a0a0f]">
      <Container>
        <div className="grid gap-14 rounded-[32px] bg-[#0a0a0f] p-10 md:p-16 lg:grid-cols-2 lg:items-center shadow-[12px_12px_24px_rgba(0,0,0,0.8),-12px_-12px_24px_rgba(255,255,255,0.03)]">
          <div>
            <span className="mb-4 inline-block text-xs uppercase tracking-[0.22em] text-[#a3ff12]">
              Proof in practice
            </span>
            <h2 className="text-4xl leading-[1.05] tracking-tight md:text-5xl text-white">
              Good partners
              <br />
              <span className="text-[#a3ff12]">keep learning.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-400">
              We stay close to the platforms we work with so our advice stays
              practical, current, and genuinely useful.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0a0a0f] px-6 py-3 text-sm font-medium text-[#f7f6f2] shadow-[4px_4px_8px_rgba(0,0,0,0.6),-4px_-4px_8px_rgba(255,255,255,0.03)] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_12px_rgba(0,0,0,0.8),-6px_-6px_12px_rgba(255,255,255,0.04)]"
            >
              Meet the team <ArrowRight size={16} />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/5 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.6),inset_-4px_-4px_8px_rgba(255,255,255,0.03)]">
            <Image
              src="/certificate.jpg"
              alt="SRG Digi World certificate"
              width={480}
              height={340}
              className="h-auto w-full object-cover opacity-90"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- TESTIMONIALS ---------- */
export function TestimonialsSection() {
  const quotes = [
    {
      quote:
        "SRG helped us move from scattered tools to a business system our team actually trusts. The difference is felt every day.",
      name: "Amit Sharma",
      role: "Founder, Northstar Labs",
    },
    {
      quote:
        "They brought clarity to a complex project and kept the work human, focused, and commercially sharp.",
      name: "Rachel Morgan",
      role: "COO, Field & Form",
    },
  ];

  return (
    <Section className="bg-[#f7f6f2] dark:bg-[#0a0a0f]">
      <Container>
        <div className="mb-14">
          <SectionHeading
            eyebrow="Kind words"
            title="Built on trust. Measured by progress."
            text="The best partnerships show up in the work and in the way the work gets done."
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {quotes.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.1}>
              {/* NEUMORPHIC TESTIMONIAL CARD */}
              <figure className="h-full rounded-[24px] bg-[#f7f6f2] p-8 transition-all duration-300 ease-out 
                shadow-[8px_8px_16px_rgba(0,0,0,0.06),-8px_-8px_16px_rgba(255,255,255,1)] 
                hover:-translate-y-1 hover:shadow-[12px_12px_24px_rgba(0,0,0,0.08),-12px_-12px_24px_rgba(255,255,255,1)]
                dark:bg-[#0a0a0f] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.03)] 
                dark:hover:shadow-[12px_12px_24px_rgba(0,0,0,0.5),-12px_-12px_24px_rgba(255,255,255,0.04)]">
                <Quote
                  size={22}
                  className="text-[#7c5cff] dark:text-[#a3ff12]"
                />
                <blockquote className="mt-4 font-display text-xl leading-snug text-[#0a0a0f] dark:text-[#f7f6f2]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f7f6f2] font-semibold text-[#0a0a0f] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.08),inset_-2px_-2px_4px_rgba(255,255,255,1)] dark:bg-[#0a0a0f] dark:text-[#f7f6f2] dark:shadow-[inset_2px_2px_4px_rgba(0,0,0,0.4),inset_-2px_-2px_4px_rgba(255,255,255,0.03)]">
                    {item.name[0]}
                  </span>
                  <div>
                    <strong className="block text-sm text-[#0a0a0f] dark:text-[#f7f6f2]">
                      {item.name}
                    </strong>
                    <small className="text-xs text-neutral-500 dark:text-neutral-400">
                      {item.role}
                    </small>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- FINAL CTA ---------- */
export function FinalCta() {
  return (
    <Section className="bg-[#f7f6f2] dark:bg-[#0a0a0f]">
      <Container>
        {/* NEUMORPHIC CTA WRAPPER */}
        <div className="relative overflow-hidden rounded-[32px] bg-[#0a0a0f] p-12 text-[#f7f6f2] md:p-20 shadow-[12px_12px_24px_rgba(0,0,0,0.6),-12px_-12px_24px_rgba(255,255,255,0.03)]">
          <div
            className="pointer-events-none absolute inset-0 opacity-100"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage:
                "radial-gradient(circle at 50% 40%, black 30%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 40%, black 30%, transparent 75%)",
            }}
          />
          <div className="relative">
            <span className="mb-4 inline-block text-xs uppercase tracking-[0.22em] text-[#a3ff12]">
              Ready when you are
            </span>
            <h2 className="font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
              Let&apos;s make
              <br />
              <span className="text-[#a3ff12]">something matter.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-400">
              Bring us the challenge, the ambition, or just the question.
              We&apos;ll bring a practical way forward.
            </p>
            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#a3ff12] px-7 py-3.5 text-sm font-medium text-[#0a0a0f] shadow-[6px_6px_12px_rgba(0,0,0,0.6),-6px_-6px_12px_rgba(255,255,255,0.05),inset_0_-2px_4px_rgba(0,0,0,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[8px_8px_16px_rgba(0,0,0,0.8),-8px_-8px_16px_rgba(255,255,255,0.08),inset_0_-2px_4px_rgba(0,0,0,0.2)] active:translate-y-0 active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.3)]"
            >
              Start a conversation <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- PAGE ---------- */
export default function HomePage() {
  return (
    <main className="bg-[#f7f6f2] transition-colors duration-500 dark:bg-[#0a0a0f]">
      <Hero />
      <TrustStrip />
      <AboutSnapshot />
      <ServicesSection />
      <StatsSection />
      <ProcessSection />
      <CertificationSection />
      <TestimonialsSection />
      <FinalCta />
    </main>
  );
}