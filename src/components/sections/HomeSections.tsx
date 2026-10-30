"use client";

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
  Award,
  Terminal,
  Zap,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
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
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.2,
  });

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
      <motion.div
        className="home-ambient-orb home-ambient-orb-one"
        style={{ x: orbX, y: orbY }}
      />
      <motion.div
        className="home-ambient-orb home-ambient-orb-two"
        style={{
          x: useTransform(smoothX, (value) => value * -0.2),
          y: useTransform(smoothY, (value) => value * -0.2),
        }}
      />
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
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#f5f7fb] pt-20 transition-colors duration-500 dark:bg-[#080b16]">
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
          {/* Eyebrow badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/75 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-sm backdrop-blur-md transition-colors dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7c5cff] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7c5cff]" />
            </span>
            SRG DIGI WORLD
          </div>

          {/* Main Giant Text + Glow */}
          <div className="relative flex items-center justify-center">
            {/* Soft gradient glow behind heading */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 blur-3xl opacity-40 dark:opacity-30"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 50%, rgba(124,92,255,0.45), transparent 70%)",
              }}
            />

            <h1 className="home-hero-title relative font-sans text-[16vw] font-bold leading-[0.9] tracking-tighter sm:text-[10vw] md:text-[7.5vw] lg:text-[160px]">
              <span className="block bg-gradient-to-r from-[#16068f] via-[#5a3bff] to-[#7c5cff] bg-clip-text text-transparent dark:from-[#a3ff12] dark:via-[#7c5cff] dark:to-[#5a3bff]">
                Build the future
              </span>
              <span
                className="block bg-gradient-to-r from-[#16068f] via-[#5a3bff] to-[#7c5cff] bg-clip-text text-transparent dark:from-[#a3ff12] dark:via-[#7c5cff] dark:to-[#5a3bff]"
                style={{
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                with clarity.
              </span>

              {/* Animated accent underline */}
              <span
                aria-hidden="true"
                className="absolute -bottom-3 left-1/2 h-[3px] w-24 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-[#7c5cff] to-transparent opacity-70"
              />
            </h1>
          </div>

          {/* Subtitle */}
          <p className="mx-auto mt-10 max-w-xl text-center text-[15px] font-medium leading-relaxed text-[#1a1a1a]/80 transition-colors dark:text-neutral-300/90 md:text-lg">
            We turn ideas into timeless digital experiences
            <br className="hidden sm:block" />
            through thoughtful strategy and refined aesthetics.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            {['Strategy', 'Systems', 'Experiences'].map((item, index) => (
              <span key={item} className="inline-flex items-center gap-2">
                {index > 0 && <span className="h-1 w-1 rounded-full bg-[#7c5cff]" />}
                {item}
              </span>
            ))}
          </div>

          {/* Buttons - NEUMORPHIC */}
          <div className="mt-12 flex w-full flex-col items-center justify-center gap-5 sm:flex-row">
            {/* Explore Services */}
            <Link
              href="/services"
              className="group inline-flex h-16 w-full max-w-60 items-center justify-between gap-4 rounded-full
    border border-[black/10] bg-[#111b4b] px-3 pl-6
    text-[15px] font-semibold text-white
    shadow-[0_7px_0px_rgba(0,0,0,0.2),0_12px_20px_rgba(0,0,0,0.15),inset_0_2px_5px_rgba(255,255,255,0.08)]
    transition-all duration-300 ease-out
    hover:-translate-y-1
    hover:shadow-[0_10px_0px_rgba(0,0,0,0.15),0_16px_24px_rgba(0,0,0,0.2)]
    active:translate-y-0
    dark:border-white/90 dark:bg-[#f4f4f5] dark:text-[#73737d]
    dark:shadow-[0_7px_0px_rgba(0,0,0,0.06),0_12px_20px_rgba(0,0,0,0.09),inset_0_2px_5px_rgba(255,255,255,0.95)]
    sm:w-auto"
            >
              <span className="whitespace-nowrap tracking-tight">
                Explore Services
              </span>

              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full
      bg-[#a3ff12] text-[#1a1a1a]
      shadow-[inset_0_-3px_5px_rgba(0,0,0,0.12),inset_0_3px_5px_rgba(255,255,255,0.65),0_3px_6px_rgba(0,0,0,0.08)]
      transition-transform duration-300
      group-hover:rotate-45"
              >
                <ArrowUpRight size={21} strokeWidth={2.5} />
              </span>
            </Link>

            {/* Free Consultation */}
            <Link
              href="/contact"
              className="group inline-flex h-16 w-full max-w-60 items-center justify-between gap-3 rounded-full
      border border-white/90 bg-[#f4f4f5] px-5
      text-[15px] font-semibold text-[#73737d]
      shadow-[0_7px_0px_rgba(0,0,0,0.06),0_12px_20px_rgba(0,0,0,0.09),inset_0_2px_5px_rgba(255,255,255,0.95)]
      transition-all duration-300 ease-out
      hover:-translate-y-1
      hover:shadow-[0_10px_0px_rgba(0,0,0,0.05),0_16px_24px_rgba(0,0,0,0.12)]
      active:translate-y-0
      dark:border-white/10 dark:bg-[#111b4b] dark:text-[#e5e5e7]
      dark:shadow-[0_7px_0px_rgba(0,0,0,0.3),0_12px_20px_rgba(0,0,0,0.2)]
      sm:w-auto"
            >
              <span className="whitespace-nowrap tracking-tight">
               Get a Free Consultation
              </span> 

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#a3ff12] text-[#1a1a1a] shadow-[inset_0_-2px_4px_rgba(0,0,0,0.12),inset_0_2px_4px_rgba(255,255,255,0.6)] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} strokeWidth={2.5} />
              </span>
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
                  <Icon
                    size={28}
                    className="text-[#1a1a1a] dark:text-[#f7f6f2]"
                    strokeWidth={2.5}
                  />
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

export function SystemShowcase() {
  const lines = [
    { t: "lead.created", v: "Website form → Zoho CRM", ok: true },
    { t: "score.calculated", v: "Fit score 87 / 100", ok: true },
    { t: "owner.assigned", v: "Routed to Sales team (IN)", ok: true },
    { t: "salesforce.sync", v: "Opportunity created", ok: true },
    { t: "whatsapp.sent", v: "Follow-up delivered in 4s", ok: true },
  ];
 
  return (
    <Section className="bg-[#f5f7fb] dark:bg-[#080b16]">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Automation that runs itself"
              title="Every lead, routed and followed up before you open your inbox."
              text="We connect your website, Zoho, Salesforce and messaging channels into one workflow, so nothing waits on a manual copy-paste."
            />
            <ul className="mt-8 space-y-3 text-sm text-neutral-600 dark:text-neutral-300">
              {[
                "Two-way sync between CRM, billing and support",
                "Rules, scoring and approvals configured around your sales process",
                "Alerts when a sync fails, with the fix in the message",
              ].map((x) => (
                <li key={x} className="flex gap-3">
                  <Zap size={16} className="mt-0.5 shrink-0 text-[#7c5cff]" />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
 
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0d1224] shadow-[0_30px_80px_rgba(22,6,143,0.25)] dark:border-white/10">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 flex items-center gap-2 font-mono text-xs text-slate-400">
                  <Terminal size={13} /> workflow / new-lead
                </span>
                <span className="ml-auto flex items-center gap-1.5 text-xs text-[#a3ff12]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a3ff12]" />
                  Live
                </span>
              </div>
              <div className="space-y-1 p-5 font-mono text-[13px]">
                {lines.map((l, i) => (
                  <motion.div
                    key={l.t}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.35, duration: 0.4 }}
                    className="flex items-center gap-3 rounded-md px-2 py-1.5 hover:bg-white/5"
                  >
                    <span className="text-[#a3ff12]">✓</span>
                    <span className="w-36 shrink-0 text-[#8290ff]">{l.t}</span>
                    <span className="truncate text-slate-300">{l.v}</span>
                  </motion.div>
                ))}
                <div className="mt-4 flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-400">
                  <span>5 steps · 4.2s total</span>
                  <span className="text-[#a3ff12]">0 manual actions</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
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
          {/* <Section className="bg-[#f5f7fb] py-24 dark:bg-[#080b16]"></Section> */}
      {/* NEUMORPHIC CARD */}
      <div
        className="h-full rounded-[24px] bg-[#f5f7fb] p-8 transition-all duration-300 ease-out
        shadow-[8px_8px_16px_rgba(0,0,0,0.06),-8px_-8px_16px_rgba(255,255,255,1)] 
        hover:-translate-y-1 hover:shadow-[12px_12px_24px_rgba(0,0,0,0.08),-12px_-12px_24px_rgba(255,255,255,1)] 
        dark:bg-[#080b16] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.03)] 
        dark:hover:shadow-[12px_12px_24px_rgba(0,0,0,0.5),-12px_-12px_24px_rgba(255,255,255,0.04)]"
      >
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
       <Section className="bg-[#f5f7fb] py-24 dark:bg-[#080b16]">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="A better way forward"
              title="Technology should feel like momentum."
              text="With SRG DiGi World you choose inventiveness, clarity and productive outcome. Our team analyses your brand closely, studies the depths of it and formulates a plan of action that works the best for you. Each project is handled with utmost care and innovation so that you leave with a pleasant experience. We simplify technology and make it seem like cakewalk! "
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
              icon={Zap}
              title="THE WORLD OF DIGITAL INNOVATION"
              text="We live at the forefront of digital change — helping your brand harness emerging tech, trends, and tools to stay ahead in a fast-moving world."
            />
            <ValueCard
              icon={Code2}
              title="Befriend The Right Technology"
              text="Not every tool fits every team. We help you identify, adopt, and integrate the right technologies — ones that actually align with your goals and grow with you."
            />
            <ValueCard
              icon={BarChart3}
              title="Learn The New Language of Business"
              text="Data, automation, and digital strategy are today's business fluency. We translate complex concepts into practical actions your team can own and act on."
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
    },  {
      title: "Custom development",
      description: "Purpose-built digital products designed around your goals.",
      href: "/website-development-3",
      icon: Code2,
      tag: "04",
    },
  ];

  return (
    <Section id="services" className="relative overflow-hidden bg-gradient-to-br from-[#3548d9] via-[#3f56f1] to-[#5f43c7] py-24 text-[#f7f6f2] dark:from-[#11183f] dark:via-[#080b16] dark:to-[#241747]">
      <Container>
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-white/10 blur-3xl dark:bg-[#a3ff12]/[0.07]" />
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div>
            {/* Changed to amber/yellow for better contrast against blue */}
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C518]">
              What we do
            </span>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
              The connected advantage.
            </h2>
            {/* Changed to a softer white/blue text for readability */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-blue-100">
              From the platform beneath your business to the story you share
              with the world, we connect the pieces that create momentum.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 border-b border-current pb-0.5 text-sm font-medium text-[#f7f6f2] transition hover:gap-3 hover:text-[#F5C518] hover:border-[#F5C518]"
          >
            Let&apos;s work together <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map(({ title, description, href, icon: Icon, tag }, i) => (
            <Reveal key={href} delay={i * 0.08}>
              {/* LIGHT CARD inside the BLUE section */}
              <div
                // href={href}
                className="group relative block overflow-hidden rounded-[24px] border border-white/70 bg-[#f7f6f2] p-8 transition-all duration-300 ease-out
                  shadow-[0_8px_30px_rgb(0,0,0,0.12)]
                  hover:-translate-y-1 hover:shadow-[0_20px_40px_rgb(0,0,0,0.2)]
                  dark:border-white/10 dark:bg-[#1a2142] dark:shadow-[0_12px_30px_rgba(0,0,0,0.24)] dark:hover:bg-[#202951]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-blue-500/50">
                    {tag}
                  </span>
                  {/* Icon Box */}
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#3F56F1]/10 text-[#3F56F1] transition-all duration-300 group-hover:bg-[#3F56F1] group-hover:text-[#f7f6f2]">
                    <Icon size={21} strokeWidth={2.5} />
                  </span>
                </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#171a2b] dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-slate-300">
                  {description}
                </p>
                <span className="absolute bottom-8 right-8 text-neutral-400 transition-colors duration-300 group-hover:text-[#3F56F1] dark:group-hover:text-[#a3ff12]">
                  <ArrowUpRight size={18} />
                </span>
              </div>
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
     <Section className="bg-[#f5f7fb] py-24 dark:bg-[#080b16]">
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
  <Section className="relative overflow-hidden bg-white  bg-gradient-to-br  py-24 text-[#f7f6f2] dark:from-[#11183f] dark:via-[#080b16] dark:to-[#241747]">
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
                <div
                  className="rounded-[24px] bg-[#f7f6f2] p-7 transition-all duration-300 ease-out
                  shadow-[8px_8px_16px_rgba(0,0,0,0.06),-8px_-8px_16px_rgba(255,255,255,1)] 
                  hover:-translate-y-1 hover:shadow-[12px_12px_24px_rgba(0,0,0,0.08),-12px_-12px_24px_rgba(255,255,255,1)]
                  dark:bg-[#080b16] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.03)] 
                  dark:hover:shadow-[12px_12px_24px_rgba(0,0,0,0.5),-12px_-12px_24px_rgba(255,255,255,0.04)]"
                >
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
  const certifications = [
    {
      id: "01",
      title: "Salesforce Certified",
      subtitle: "Administrator",
      icon: Cloud,
    },
    {
      id: "02",
      title: "Salesforce Certified",
      subtitle: "Platform Developer I",
      icon: Code2,
    },
    {
      id: "03",
      title: "Advanced Partner",
      subtitle: "Salesforce",
      icon: ShieldCheck,
    },
    {
      id: "04",
      title: "Salesforce Certified",
      subtitle: "Platform Developer II",
      icon: Users,
    },
    {
      id: "05",
      title: "Salesforce Certified",
      subtitle: "CPQ Specialist",
      icon: Award,
    },
  ];
  return (
    <Section className="bg-[#f5f7fb] py-24 dark:bg-[#080b16]">
      <Container>
        <div
          className="relative grid gap-14 overflow-hidden rounded-[32px] border border-slate-200/80
      bg-white/70 p-8 backdrop-blur-sm
      shadow-[0_24px_70px_rgba(25,35,70,0.08)]
      dark:border-white/10 dark:bg-[#11162a] dark:shadow-[0_24px_70px_rgba(0,0,0,0.28)]
      md:p-12 lg:grid-cols-2 lg:items-center lg:gap-10"
        >
          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#3F56F1]/[0.06] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-[40%] h-72 w-72 rounded-full bg-[#3F56F1]/[0.05] blur-3xl" />

          {/* LEFT CONTENT */}
          <div className="relative z-10">
            <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#3F56F1]">
              Proof in Practice
            </span>

            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#171a2b] dark:text-white md:text-5xl">
              Good partners
              <br />
              <span className="bg-gradient-to-r from-[#3F56F1] to-[#8290FF] bg-clip-text text-transparent">
                keep learning.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-500 dark:text-slate-300">
              We stay close to the platforms we work with so our advice stays
              practical, current, and genuinely useful.
            </p>
          </div>

          {/* RIGHT CERTIFICATIONS */}
          {/* RIGHT CERTIFICATIONS */}
          <div className="relative z-10 grid gap-4 sm:grid-cols-2">
            {certifications.map((certification) => {
              const Icon = certification.icon;

              return (
                <div
                  key={certification.id}
                  className="group flex items-center gap-4 rounded-[24px] border border-slate-200/80 bg-white/80 p-4
          shadow-[0_12px_24px_rgba(25,35,70,0.06)]
          transition-all duration-300
          hover:-translate-y-1
          hover:shadow-[0_16px_28px_rgba(63,86,241,0.14)]
          dark:border-white/10 dark:bg-white/[0.045] dark:shadow-[0_12px_24px_rgba(0,0,0,0.18)] dark:hover:bg-white/[0.07]"
                >
                  {/* Icon */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#3F56F1]/10 text-[#3F56F1]">
                    <Icon size={23} strokeWidth={2} />
                  </div>

                  {/* Certification Details */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-[#252525] dark:text-white">
                      {certification.title}
                    </h3>

                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                      {certification.subtitle}
                    </p>
                  </div>

                  {/* Arrow */}
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-[#3F56F1] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              );
            })}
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
      <Section className="relative overflow-hidden bg-white  bg-gradient-to-br  py-24 text-[#f7f6f2] dark:from-[#11183f] dark:via-[#080b16] dark:to-[#241747]">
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
              <figure
                className="h-full rounded-[24px] bg-[#f7f6f2] p-8 transition-all duration-300 ease-out
                shadow-[8px_8px_16px_rgba(0,0,0,0.06),-8px_-8px_16px_rgba(255,255,255,1)] 
                hover:-translate-y-1 hover:shadow-[12px_12px_24px_rgba(0,0,0,0.08),-12px_-12px_24px_rgba(255,255,255,1)]
                dark:bg-[#080b16] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.03)] 
                dark:hover:shadow-[12px_12px_24px_rgba(0,0,0,0.5),-12px_-12px_24px_rgba(255,255,255,0.04)]"
              >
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
       <Section className="bg-[#f5f7fb] py-24 dark:bg-[#080b16]">
      <Container>
        {/* NEUMORPHIC CTA WRAPPER */}
        <div
          className="relative overflow-hidden rounded-[32px]
          bg-[#3F56F1] p-10 text-white
          shadow-[12px_12px_24px_rgba(63,86,241,0.18),-12px_-12px_24px_rgba(255,255,255,0.8)]
          transition-colors duration-300
          dark:bg-[#151625] dark:text-[#f7f6f2]
          dark:shadow-[12px_12px_24px_rgba(0,0,0,0.5),-12px_-12px_24px_rgba(255,255,255,0.02)]
          md:p-20"
        >
          {/* GRID BACKGROUND */}
          <div
            className="pointer-events-none absolute inset-0 opacity-100"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage:
                "radial-gradient(circle at 50% 40%, black 30%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 40%, black 30%, transparent 75%)",
            }}
          />

          {/* DECORATIVE GLOW */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl dark:bg-[#3F56F1]/20" />

          <div className="relative z-10">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-white/80 dark:text-[#8290FF]">
              Ready when you are
            </span>

            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Let&apos;s make
              <br />
              <span className="text-[#dce1ff] dark:text-[#8290FF]">
                something matter.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-white/75 dark:text-neutral-400">
              Bring us the challenge, the ambition, or just the question.
              We&apos;ll bring a practical way forward.
            </p>

            {/* CTA BUTTON */}
            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-full
              border border-white/30 bg-white px-6 py-3.5
              text-sm font-semibold text-[#3F56F1]
              shadow-[0_7px_0px_rgba(0,0,0,0.08),0_10px_18px_rgba(0,0,0,0.12),inset_0_2px_4px_rgba(255,255,255,1)]
              transition-all duration-300
              hover:-translate-y-1 hover:shadow-[0_10px_0px_rgba(0,0,0,0.08),0_16px_24px_rgba(0,0,0,0.18)]
              active:translate-y-0
              dark:border-white/10 dark:bg-[#3F56F1] dark:text-white
              dark:shadow-[0_7px_0px_rgba(0,0,0,0.3),0_10px_18px_rgba(0,0,0,0.2)]"
            >
              Start a conversation
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3F56F1]/10 text-[#3F56F1] transition-all duration-300 group-hover:rotate-45 dark:bg-white/15 dark:text-white">
                <ArrowUpRight size={18} strokeWidth={2.5} />
              </span>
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
      {/* <SystemShowcase /> */}
      <StatsSection />
      <ProcessSection />
      <CertificationSection />
      <TestimonialsSection />
      <FinalCta />
    </main>
  );
}
