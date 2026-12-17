"use client";

import Link from "@/components/ui/Link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  GitBranch,
  Globe,
  Layers,
  Play,
  Puzzle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
  Users,
  Zap,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ReactNode, useEffect, useState } from "react";
import { siteConfig } from "@/data/site-config";

/* =========================================================================
   REUSABLE MOTION & SPOTLIGHT WRAPPERS
   ========================================================================= */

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
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.2,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-100 h-0.75 bg-linear-to-r from-[#16068f] via-[#7c5cff] to-[#a3ff12] shadow-[0_0_12px_rgba(124,92,255,0.6)]"
      style={{ scaleX, transformOrigin: "0% 50%" }}
    />
  );
}

function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(124, 92, 255, 0.15)",
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-[26px] border border-black/[0.06] bg-white/70 p-7 shadow-[0_12px_32px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-black/[0.12] hover:shadow-[0_22px_45px_rgba(0,0,0,0.08)] dark:border-white/[0.08] dark:bg-[#0c1022]/70 dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] dark:hover:border-white/[0.2] dark:hover:shadow-[0_22px_50px_rgba(0,0,0,0.55)] ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[26px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-linear(
              450px circle at ${mouseX}px ${mouseY}px,
              ${spotlightColor},
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-10">{children}</div>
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
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 ${className}`}>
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
    <section id={id} className={`py-20 md:py-32 ${className}`}>
      {children}
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
  centered = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  centered?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <span className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#7c5cff]/20 bg-[#7c5cff]/[0.08] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5536e2] dark:border-[#a3ff12]/20 dark:bg-[#a3ff12]/[0.08] dark:text-[#a3ff12]">
        <Sparkles size={12} />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0a0a0f] dark:text-[#f7f6f2] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {text && (
        <p className="mt-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-lg">
          {text}
        </p>
      )}
    </div>
  );
}

/* =========================================================================
   1. HERO SECTION WITH INTERACTIVE OPS CONSOLE
   ========================================================================= */

export function Hero() {
  const [activeTab, setActiveTab] = useState<"zoho" | "salesforce" | "web">("zoho");
  const [simulating, setSimulating] = useState(false);
  const [simStep, setSimStep] = useState(0);

  function handleStartSimulation() {
    setSimulating(true);
    setSimStep(1);
  }

  // Auto-step simulation when triggered
  useEffect(() => {
    if (!simulating) return;
    const t1 = setTimeout(() => setSimStep(2), 650);
    const t2 = setTimeout(() => setSimStep(3), 1300);
    const t3 = setTimeout(() => setSimStep(4), 1950);
    const t4 = setTimeout(() => {
      setSimulating(false);
    }, 2600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [simulating]);

  const workflows = {
    zoho: {
      name: "Zoho One Enterprise Flow",
      tag: "Live Pipeline",
      metrics: { latency: "14ms", sync: "100%", throughput: "8.4k evt/m" },
      steps: [
        { title: "Inbound Lead Ingestion", desc: "Web form webhook & enrich data", status: "ok" },
        { title: "Zoho CRM Deduplication", desc: "Matched against 42k existing accounts", status: "ok" },
        { title: "AI Lead Score Assigned", desc: "Priority: Tier 1 (Score: 94/100)", status: "ok" },
        { title: "Automated Deal Dispatch", desc: "Dispatched to Regional Director + WhatsApp sent in 3.4s", status: "ok" },
      ],
    },
    salesforce: {
      name: "Salesforce CPQ & Cloud Architecture",
      tag: "Enterprise Core",
      metrics: { latency: "22ms", sync: "99.98%", throughput: "14.2k evt/m" },
      steps: [
        { title: "Opportunity Stage Update", desc: "Stage changed: Proposal / Price Quote", status: "ok" },
        { title: "Salesforce CPQ Calculation", desc: "Auto-applied volume discount & multi-currency rules", status: "ok" },
        { title: "Contract PDF Generation", desc: "Formatted via DocuSign REST webhook", status: "ok" },
        { title: "ERP & NetSuite Synchronisation", desc: "Ledger updated and finance team alerted", status: "ok" },
      ],
    },
    web: {
      name: "Next.js High-Performance Frontend",
      tag: "Edge Speed",
      metrics: { latency: "8ms", sync: "100%", throughput: "32.1k req/s" },
      steps: [
        { title: "Edge Cache Verification", desc: "Global edge hit at nearest PoP", status: "ok" },
        { title: "Zero Layout Shift Rendering", desc: "Sub-second FCP (0.34s) & 100 Lighthouse score", status: "ok" },
        { title: "Real-time Telemetry Stream", desc: "Session analytics forwarded to CRM pipeline", status: "ok" },
        { title: "Conversion Hook Triggered", desc: "Instant booking modal initiated with pre-fill", status: "ok" },
      ],
    },
  };

  const currentWf = workflows[activeTab];

  return (
    <section className="relative flex min-h-[95vh] w-full flex-col items-center justify-center overflow-hidden bg-[#f8fafc] pt-28 pb-20 transition-colors duration-500 dark:bg-[#070a14]">
      <ScrollProgressBar />

      {/* Atmospheric Background Mesh */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage:
            "radial-linear(circle at 50% 15%, rgba(124, 92, 255, 0.22) 0%, transparent 60%), radial-linear(circle at 85% 65%, rgba(163, 255, 18, 0.12) 0%, transparent 45%), radial-linear(circle at 15% 75%, rgba(22, 6, 143, 0.18) 0%, transparent 50%)",
        }}
      />

      {/* Modern Fine Dot Grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-50 dark:opacity-20"
        style={{
          backgroundImage:
            "radial-linear(rgba(124, 92, 255, 0.25) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-linear(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage: "radial-linear(ellipse at center, black 40%, transparent 80%)",
        }}
      />

      {/* Side Ambient Light Glows */}
      <div className="pointer-events-none absolute -left-20 top-1/4 h-[550px] w-96 rounded-full bg-[#16068f]/12 blur-[110px] dark:bg-[#7c5cff]/15" />
      <div className="pointer-events-none absolute -right-20 top-1/3 h-[550px] w-96 rounded-full bg-[#a3ff12]/10 blur-[110px] dark:bg-[#a3ff12]/12" />

      {/* Left Vertical Architectural Rail */}
      <div className="hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 flex-col items-center gap-4 text-[9px] font-mono tracking-[0.25em] text-neutral-400 dark:text-neutral-500 select-none pointer-events-none z-10">
        <div className="h-20 w-[1px] bg-linear-to-b from-transparent via-[#16068f]/40 to-transparent dark:via-[#a3ff12]/40" />
        <span className="[writing-mode:vertical-lr] uppercase">ZOHO ENTERPRISE ARCHITECTURE</span>
        <div className="h-20 w-[1px] bg-linear-to-b from-transparent via-[#16068f]/40 to-transparent dark:via-[#a3ff12]/40" />
      </div>

      {/* Right Vertical Architectural Rail */}
      <div className="hidden 2xl:flex absolute right-5 top-1/2 -translate-y-1/2 flex-col items-center gap-4 text-[9px] font-mono tracking-[0.25em] text-neutral-400 dark:text-neutral-500 select-none pointer-events-none z-10">
        <div className="h-20 w-[1px] bg-linear-to-b from-transparent via-[#5a3bff]/40 to-transparent dark:via-[#71d7ff]/40" />
        <span className="[writing-mode:vertical-lr] uppercase">SALESFORCE CLOUD &amp; CPQ</span>
        <div className="h-20 w-[1px] bg-linear-to-b from-transparent via-[#5a3bff]/40 to-transparent dark:via-[#71d7ff]/40" />
      </div>

      {/* Architectural Crosshair Accents */}
      <span className="hidden lg:block absolute left-8 top-28 font-mono text-sm text-neutral-300 dark:text-neutral-700 select-none pointer-events-none">+</span>
      <span className="hidden lg:block absolute right-8 top-28 font-mono text-sm text-neutral-300 dark:text-neutral-700 select-none pointer-events-none">+</span>
      <span className="hidden lg:block absolute left-8 bottom-32 font-mono text-sm text-neutral-300 dark:text-neutral-700 select-none pointer-events-none">+</span>
      <span className="hidden lg:block absolute right-8 bottom-32 font-mono text-sm text-neutral-300 dark:text-neutral-700 select-none pointer-events-none">+</span>

      {/* =========================================================================
          LEFT FLANK: FLOATING INTERACTIVE DESIGN CARDS (ELIMINATES BLANK SPACE)
          ========================================================================= */}
      
      {/* Left Card 1: Zoho Cloud Pipeline */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.15 },
          x: { duration: 0.8, delay: 0.15 },
          y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
        }}
        whileHover={{ scale: 1.04, y: -14 }}
        className="hidden xl:flex absolute left-4 2xl:left-10 top-32 z-20 w-64 flex-col gap-2.5 rounded-2xl border border-black/[0.08] bg-white/85 p-4 shadow-[0_20px_45px_rgba(22,6,143,0.1)] backdrop-blur-xl transition-all dark:border-white/10 dark:bg-[#0c1226]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.55)] text-left"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#16068f]/10 text-[#16068f] dark:bg-[#a3ff12]/15 dark:text-[#a3ff12]">
              <Layers size={15} />
            </div>
            <span className="text-[12px] font-bold text-neutral-900 dark:text-white">Zoho Ecosystem</span>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-[#a3ff12]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Sync
          </span>
        </div>
        <div className="rounded-lg bg-slate-50/80 p-2 font-mono text-[11px] text-neutral-600 dark:bg-white/[0.03] dark:text-neutral-300">
          <span className="text-[#16068f] dark:text-[#a3ff12] font-semibold">CRM</span> ⇄ <span className="text-[#5a3bff] dark:text-[#71d7ff] font-semibold">Books</span> ⇄ <span className="text-emerald-600 dark:text-[#a3ff12] font-semibold">Creator</span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400">
          <span>Deluge Automations</span>
          <span className="font-semibold text-neutral-800 dark:text-neutral-200">0 Manual Steps</span>
        </div>
      </motion.div>

      {/* Left Card 2: Enterprise Rating & Delivery */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.35 },
          x: { duration: 0.8, delay: 0.35 },
          y: { repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.4 },
        }}
        whileHover={{ scale: 1.04, y: 6 }}
        className="hidden xl:flex absolute left-6 2xl:left-14 bottom-24 z-20 w-60 flex-col gap-2 rounded-2xl border border-black/[0.08] bg-white/85 p-4 shadow-[0_20px_45px_rgba(22,6,143,0.1)] backdrop-blur-xl transition-all dark:border-white/10 dark:bg-[#0c1226]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.55)] text-left"
      >
        <div className="flex items-center gap-1 text-amber-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={13} className="fill-current" />
          ))}
          <span className="ml-1 text-[11px] font-bold text-neutral-800 dark:text-neutral-200">4.9 / 5.0</span>
        </div>
        <p className="text-[12px] font-semibold text-neutral-800 dark:text-neutral-200 leading-snug">
          120+ custom enterprise deployments shipped with zero downtime.
        </p>
        <div className="flex items-center justify-between pt-1 border-t border-black/[0.06] dark:border-white/[0.06] text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-[#a3ff12]">
          <span>98% Retention</span>
          <span>✦ Certified</span>
        </div>
      </motion.div>

      {/* =========================================================================
          RIGHT FLANK: FLOATING INTERACTIVE DESIGN CARDS (ELIMINATES BLANK SPACE)
          ========================================================================= */}

      {/* Right Card 1: Salesforce CPQ Architecture */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0, y: [0, -9, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.25 },
          x: { duration: 0.8, delay: 0.25 },
          y: { repeat: Infinity, duration: 6.5, ease: "easeInOut", delay: 0.2 },
        }}
        whileHover={{ scale: 1.04, y: -13 }}
        className="hidden xl:flex absolute right-4 2xl:right-10 top-32 z-20 w-64 flex-col gap-2.5 rounded-2xl border border-black/[0.08] bg-white/85 p-4 shadow-[0_20px_45px_rgba(22,6,143,0.1)] backdrop-blur-xl transition-all dark:border-white/10 dark:bg-[#0c1226]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.55)] text-left"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:bg-blue-400/15 dark:text-blue-400">
              <Cloud size={15} />
            </div>
            <span className="text-[12px] font-bold text-neutral-900 dark:text-white">Salesforce CPQ</span>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold text-blue-600 dark:text-blue-400">
            <ShieldCheck size={11} /> Verified
          </span>
        </div>
        <div className="flex items-baseline justify-between rounded-lg bg-slate-50/80 p-2 text-xs dark:bg-white/[0.03]">
          <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">Pipeline Velocity</span>
          <span className="font-display font-black text-[#16068f] dark:text-[#a3ff12] text-sm">+42% Speed</span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400">
          <span>Apex &amp; Multi-Cloud</span>
          <span className="text-emerald-600 dark:text-[#a3ff12] font-semibold">SOC 2 Compliant</span>
        </div>
      </motion.div>

      {/* Right Card 2: Live Telemetry Dispatch */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0, y: [0, 9, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.4 },
          x: { duration: 0.8, delay: 0.4 },
          y: { repeat: Infinity, duration: 7.2, ease: "easeInOut", delay: 0.6 },
        }}
        whileHover={{ scale: 1.04, y: 5 }}
        className="hidden xl:flex absolute right-6 2xl:right-14 bottom-24 z-20 w-64 flex-col gap-2 rounded-2xl border border-black/[0.08] bg-white/85 p-4 shadow-[0_20px_45px_rgba(22,6,143,0.1)] backdrop-blur-xl transition-all dark:border-white/10 dark:bg-[#0c1226]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.55)] text-left"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-neutral-800 dark:text-neutral-200">
            <Terminal size={13} className="text-[#16068f] dark:text-[#a3ff12]" />
            <span>Live Dispatch Engine</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-600 dark:text-[#a3ff12] font-bold">12ms</span>
        </div>
        <div className="rounded-lg bg-neutral-900 text-emerald-400 p-2 font-mono text-[10px] leading-relaxed dark:bg-black/60">
          <div className="truncate text-slate-300">POST /webhook/dispatch</div>
          <div className="text-[#a3ff12]">✓ WhatsApp routed in 3.4s</div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-medium text-neutral-500 dark:text-neutral-400">
          <span>Webhook Pipeline</span>
          <span className="font-semibold text-emerald-600 dark:text-[#a3ff12]">100% Accuracy</span>
        </div>
      </motion.div>

      {/* =========================================================================
          CENTER HERO CONTENT
          ========================================================================= */}

      <Container className="relative z-10 flex flex-col items-center text-center max-w-6xl">
        {/* Floating Status Pill */}
        <Reveal delay={0.05}>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-black/[0.08] bg-white/80 px-4 py-2 text-[12px] font-semibold tracking-wide text-neutral-800 shadow-[0_8px_20px_rgba(0,0,0,0.04)] backdrop-blur-md transition-all hover:border-[#7c5cff]/40 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a3ff12] opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10b981] dark:bg-[#a3ff12]" />
            </span>
            <span className="font-bold uppercase text-[#16068f] dark:text-[#a3ff12]">SRG Digi World</span>
            <span className="h-3 w-[1px] bg-neutral-300 dark:bg-neutral-700" />
            <span className="text-neutral-600 dark:text-neutral-300">
              Enterprise Cloud &amp; Web Systems
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-[#a3ff12]">
              ✦ Certified Partners
            </span>
          </div>
        </Reveal>

        {/* Hero Headline */}
        <Reveal delay={0.12}>
          <div className="relative mx-auto max-w-4xl">
            <h1 className="font-display text-4xl font-black tracking-tight text-[#0a0a0f] dark:text-[#f8fafc] sm:text-6xl md:text-7xl lg:text-8xl">
              Engineering clarity into{" "}
              <span className="relative inline-block bg-linear-to-r from-[#16068f] via-[#5a3bff] to-[#7c5cff] bg-clip-text text-transparent dark:from-[#a3ff12] dark:via-[#71d7ff] dark:to-[#b783ff]">
                digital complexity.
              </span>
            </h1>
          </div>
        </Reveal>

        {/* Subtitle */}
        <Reveal delay={0.18}>
          <p className="mx-auto mt-7 max-w-2xl text-base font-normal leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg md:text-xl">
            We architect, integrate, and scale enterprise Zoho &amp; Salesforce ecosystems, high-performance web platforms, and automated pipelines that convert operational friction into measurable momentum.
          </p>
        </Reveal>

        {/* Dual High-Impact Action Buttons */}
        <Reveal delay={0.24}>
          <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
            {/* Primary Action Button */}
            <Link
              href="/contact"
              className="group relative inline-flex h-14 w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-full bg-linear-to-r from-[#16068f] via-[#2f1cb0] to-[#5a3bff] px-8 text-[15px] font-bold text-white shadow-[0_10px_25px_rgba(22,6,143,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_16px_35px_rgba(22,6,143,0.5)] active:scale-[0.99] dark:from-[#a3ff12] dark:via-[#8ce800] dark:to-[#10b981] dark:text-[#080b16] dark:shadow-[0_10px_25px_rgba(163,255,18,0.25)]"
            >
              <span>Get a free consultation</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1 dark:bg-black/10">
                <ArrowRight size={15} strokeWidth={2.5} />
              </span>
            </Link>

            {/* Secondary Action Button */}
            <Link
              href="#services"
              className="group inline-flex h-14 w-full sm:w-auto items-center justify-center gap-3 rounded-full border border-black/[0.1] bg-white/80 px-7 text-[15px] font-semibold text-neutral-800 shadow-[0_4px_16px_rgba(0,0,0,0.04)] backdrop-blur-md transition-all duration-300 hover:border-[#7c5cff]/40 hover:bg-white hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] active:scale-[0.99] dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-200 dark:hover:bg-white/[0.1]"
            >
              <span>Explore Capabilities</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 transition-transform duration-300 group-hover:rotate-45 dark:bg-white/10">
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </span>
            </Link>
          </div>
        </Reveal>

        {/* Quick Highlights Strip */}
        <Reveal delay={0.28}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-500 dark:text-[#a3ff12]" />
              120+ Systems Deployed
            </span>
            <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-neutral-400 dark:bg-neutral-600" />
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-500 dark:text-[#a3ff12]" />
              98% Retention Rate
            </span>
            <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-neutral-400 dark:bg-neutral-600" />
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-500 dark:text-[#a3ff12]" />
              Certified Cloud Architects
            </span>
          </div>
        </Reveal>

        {/* Modern Interactive Ops Console Mockup */}
        <Reveal delay={0.34} className="mt-14 w-full max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl border border-black/[0.08] bg-white/70 shadow-[0_30px_90px_rgba(22,6,143,0.12)] backdrop-blur-2xl transition-all dark:border-white/10 dark:bg-[#0c1022]/90 dark:shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
            {/* Window Topbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] bg-slate-50/70 px-5 py-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
              {/* Window Controls */}
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                  srg-orchestrator // v4.8.2
                </span>
              </div>

              {/* Mode Tabs */}
              <div className="flex items-center gap-1 rounded-full border border-black/[0.06] bg-white/80 p-1 dark:border-white/10 dark:bg-white/[0.05]">
                {(["zoho", "salesforce", "web"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setSimStep(0);
                      setSimulating(false);
                    }}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition-all ${
                      activeTab === tab
                        ? "bg-[#16068f] text-white shadow-sm dark:bg-[#a3ff12] dark:text-[#080b16]"
                        : "text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white"
                    }`}
                  >
                    {tab === "zoho" ? "Zoho One" : tab === "salesforce" ? "Salesforce" : "Web Engine"}
                  </button>
                ))}
              </div>

              {/* Telemetry pill */}
              <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Telemetry: <strong className="text-emerald-600 dark:text-[#a3ff12]">Healthy</strong></span>
              </div>
            </div>

            {/* Console Content Body */}
            <div className="grid gap-6 p-6 lg:grid-cols-[1fr_320px] lg:p-8">
              {/* Left Column: Live Steps */}
              <div className="flex flex-col justify-between text-left">
                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#5536e2] dark:text-[#a3ff12]">
                        {currentWf.tag}
                      </span>
                      <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white sm:text-xl">
                        {currentWf.name}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={handleStartSimulation}
                      disabled={simulating}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 shadow-sm transition hover:border-[#7c5cff] disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.08] dark:text-neutral-200"
                    >
                      {simulating ? (
                        <>
                          <RefreshCw size={13} className="animate-spin text-[#7c5cff] dark:text-[#a3ff12]" />
                          <span>Simulating...</span>
                        </>
                      ) : (
                        <>
                          <Play size={13} className="fill-current text-[#16068f] dark:text-[#a3ff12]" />
                          <span>Run Live Pipeline</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Steps List */}
                  <div className="mt-5 space-y-2.5">
                    {currentWf.steps.map((step, idx) => {
                      const isActive = simulating && simStep === idx + 1;
                      const isDone = simulating ? simStep > idx + 1 : true;

                      return (
                        <div
                          key={step.title}
                          className={`flex items-start gap-3 rounded-xl border p-3 font-mono text-xs transition-all ${
                            isActive
                              ? "border-[#7c5cff] bg-[#7c5cff]/10 dark:border-[#a3ff12] dark:bg-[#a3ff12]/10"
                              : isDone
                              ? "border-black/[0.04] bg-white/50 dark:border-white/[0.04] dark:bg-white/[0.02]"
                              : "border-transparent opacity-40"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                              isDone
                                ? "bg-emerald-500/10 text-emerald-600 dark:bg-[#a3ff12]/20 dark:text-[#a3ff12]"
                                : "bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                            }`}
                          >
                            ✓
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-neutral-900 dark:text-neutral-200">
                                {step.title}
                              </span>
                              <span className="text-[10px] text-neutral-400">
                                {isActive ? "Processing..." : "0.08s"}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between border-t border-black/[0.06] pt-3 text-[11px] font-mono text-neutral-500 dark:border-white/[0.06] dark:text-neutral-400">
                  <span>Architecture: <strong>Event-Driven Microservices</strong></span>
                  <span className="text-emerald-600 dark:text-[#a3ff12]">Zero Data Loss Guaranteed</span>
                </div>
              </div>

              {/* Right Column: Live Metric Gauges */}
              <div className="flex flex-col justify-between rounded-2xl border border-black/[0.05] bg-slate-50/60 p-4 text-left dark:border-white/[0.06] dark:bg-white/[0.02]">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    Live System Telemetry
                  </span>

                  <div className="mt-4 space-y-4">
                    <div className="rounded-xl border border-black/[0.04] bg-white p-3 dark:border-white/[0.06] dark:bg-[#11172e]">
                      <div className="flex items-center justify-between text-xs text-neutral-500">
                        <span>Roundtrip Latency</span>
                        <Zap size={14} className="text-amber-500" />
                      </div>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
                          {currentWf.metrics.latency}
                        </span>
                        <span className="text-[10px] text-emerald-600 dark:text-[#a3ff12] font-semibold">
                          -35% vs target
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-black/[0.04] bg-white p-3 dark:border-white/[0.06] dark:bg-[#11172e]">
                      <div className="flex items-center justify-between text-xs text-neutral-500">
                        <span>Sync Reliability</span>
                        <ShieldCheck size={14} className="text-emerald-500" />
                      </div>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
                          {currentWf.metrics.sync}
                        </span>
                        <span className="text-[10px] text-neutral-400">
                          SLA Tier 1
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-black/[0.04] bg-white p-3 dark:border-white/[0.06] dark:bg-[#11172e]">
                      <div className="flex items-center justify-between text-xs text-neutral-500">
                        <span>Event Throughput</span>
                        <BarChart3 size={14} className="text-[#7c5cff] dark:text-[#a3ff12]" />
                      </div>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
                          {currentWf.metrics.throughput}
                        </span>
                        <span className="text-[10px] text-emerald-600 dark:text-[#a3ff12] font-semibold">
                          Auto-scaled
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-lg bg-emerald-500/10 p-2.5 text-center text-xs font-semibold text-emerald-700 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                  ✓ All endpoints fully synchronised
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* =========================================================================
   2. PLATFORM ECOSYSTEM MARQUEE (TRUST STRIP)
   ========================================================================= */

export function TrustStrip() {
  const partners = [
    { name: "Zoho One", desc: "Advanced Partner", icon: Layers },
    { name: "Salesforce", desc: "Certified Architecture", icon: Cloud },
    { name: "Next.js", desc: "Production Frontend", icon: Globe },
    { name: "React.js", desc: "Production Frontend", icon: Globe },

    { name: "Twilio & WhatsApp", desc: "Omnichannel Comms", icon: RefreshCw },
  ];

  return (
    <div className="relative w-full border-y border-black/[0.06] bg-slate-50/70 py-9 backdrop-blur-md transition-colors dark:border-white/[0.06] dark:bg-[#070b16]">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="shrink-0 text-center md:text-left">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#16068f] dark:text-[#a3ff12]">
              Connected Platforms
            </span>
            <p className="font-display text-sm font-bold text-neutral-900 dark:text-neutral-200">
              Trusted ecosystems we architect &amp; scale
            </p>
          </div>

          {/* Scrolling Badges Row */}
          <div className="flex w-full flex-wrap items-center justify-center gap-3 md:w-auto md:justify-end">
            {partners.map((partner) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.name}
                  className="group flex items-center gap-2.5 rounded-full border border-black/[0.06] bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 shadow-sm transition-all duration-300 hover:border-[#7c5cff]/40 hover:bg-neutral-50 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-neutral-200 dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
                >
                  <Icon size={16} className="text-[#16068f] transition-transform duration-300 group-hover:scale-110 dark:text-[#a3ff12]" />
                  <span>{partner.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </div>
  );
}

/* =========================================================================
   3. ABOUT & STRATEGIC ADVANTAGE
   ========================================================================= */

export function AboutSnapshot() {
  const advantages = [
    {
      icon: Zap,
      title: "THE WORLD OF DIGITAL INNOVATION",
      desc: "We live at the forefront of digital change — helping your brand harness emerging tech, trends, and tools to stay ahead in a fast-moving world.",
    },
    {
      icon: Code2,
      title: "Befriend The Right Technology",
      desc: "Not every tool fits every team. We help you identify, adopt, and integrate the right technologies — ones that actually align with your goals and grow with you.",
    },
    {
      icon: BarChart3,
      title: "Learn The New Language of Business",
      desc: "Data, automation, and digital strategy are today's business fluency. We translate complex concepts into practical actions your team can own and act on.",
    },
  ];

  return (
    <Section className="relative overflow-hidden bg-white dark:bg-[#070b16]">
      {/* Decorative Glow */}
      <div className="pointer-events-none absolute -left-20 top-20 h-96 w-96 rounded-full bg-[#16068f]/[0.06] blur-3xl dark:bg-[#7c5cff]/10" />

      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="A Clear Modern Edge"
              title="Technology should feel like momentum, not maintenance."
              text="With SRG Digi World you choose inventiveness, clarity and productive outcome. Our team analyses your brand closely, studies the depths of it and formulates a plan of action that works the best for you. Each project is handled with utmost care and innovation so that you leave with a pleasant experience. We simplify technology and make it seem like cakewalk! "
            />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#16068f] transition hover:gap-3 hover:text-[#5a3bff] dark:text-[#a3ff12] dark:hover:text-white"
              >
                <span>About US</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-1">
            {advantages.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.1}>
                  <SpotlightCard className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#16068f]/10 text-[#16068f] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                        <Icon size={22} strokeWidth={2.2} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* =========================================================================
   4. CORE CAPABILITIES (BENTO GRID SERVICES)
   ========================================================================= */
export function ServicesSection() {
  return (
    <Section id="services" className="relative overflow-hidden bg-slate-50/70 py-28 dark:bg-[#090d1c]">
      {/* Ambient background mesh */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-[#7c5cff]/[0.08] blur-3xl dark:bg-[#a3ff12]/[0.05]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-500/[0.06] blur-3xl dark:bg-blue-400/[0.04]" />

      <Container>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Core Capabilities"
            title="Engineered for scale. Built for momentum."
            text="From mission-critical CRM implementations to sub-second digital storefronts, we deliver unified solutions built on resilient architecture."
          />

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-black/[0.1] bg-white px-5 py-2.5 text-sm font-semibold text-neutral-800 shadow-sm transition hover:border-[#7c5cff] dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-200 md:self-auto"
          >
            <span>Custom Architecture Audit</span>
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {/* Card 1: Zoho Ecosystem (Wide) */}
          <Reveal className="lg:col-span-6">
            <SpotlightCard className="group relative h-full overflow-hidden p-8 lg:p-10">
              <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#16068f]/[0.03] via-transparent to-transparent dark:from-[#a3ff12]/[0.03]" />

              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
                <div className="max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16068f]/10 text-[#16068f] ring-1 ring-inset ring-[#16068f]/10 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12] dark:ring-[#a3ff12]/20">
                      <Layers size={24} strokeWidth={2.2} />
                    </span>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                        01 — Unified Ecosystem
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold text-[#16068f] dark:text-[#a3ff12]">
                        Flagship Service
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
                    Zoho One &amp; Custom Creator Architecture
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                    Transform disconnected operational silos into an automated machine. We configure custom Deluge scripts, Zoho CRM, Zoho Books, Analytics, and Creator applications tailored to your exact business blueprint.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Zoho CRM", "Zoho Creator", "Zoho Books", "Zoho Analytics", "Deluge Automation"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/[0.06] bg-white/60 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metric Panel */}
                <div className="w-full shrink-0 rounded-2xl border border-black/[0.06] bg-white/70 p-5 shadow-sm backdrop-blur dark:border-white/[0.08] dark:bg-[#070b16] lg:w-72">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    Live Impact Metric
                  </span>
                  <div className="mt-2">
                    <span className="font-display text-3xl font-black text-[#16068f] dark:text-[#a3ff12]">
                      25+ hrs
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      Average weekly administrative manual labor saved per sales team.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 rounded-lg bg-emerald-500/[0.08] px-2.5 py-1.5 text-xs font-bold text-emerald-600 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                    <CheckCircle2 size={14} />
                    100% Data Integrity
                  </div>
                </div>
              </div>

              <div className="relative mt-8 flex items-center justify-between border-t border-black/[0.06] pt-6 dark:border-white/[0.06]">
                <Link
                  href="/zoho/zoho-one"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#16068f] transition-all hover:gap-3 dark:text-[#a3ff12]"
                >
                  Explore Zoho Implementation Services <ArrowRight size={15} />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 2: Salesforce Cloud */}
          <Reveal className="lg:col-span-3">
            <SpotlightCard className="group flex h-full flex-col justify-between p-8">
              <div>
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 ring-1 ring-inset ring-blue-500/10 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/20">
                    <Cloud size={24} strokeWidth={2.2} />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-300 dark:text-neutral-600">
                    02
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                  Salesforce Cloud &amp; CPQ
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Certified Sales Cloud, Service Cloud, and CPQ engineering. We build resilient Apex triggers, custom LWC interfaces, and complex enterprise quoting pipelines.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {["Sales Cloud", "Service Cloud", "Salesforce CPQ", "Apex & LWC"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-black/[0.06] bg-neutral-100/70 px-2.5 py-0.5 text-[11px] font-medium text-neutral-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-neutral-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-black/[0.06] pt-5 dark:border-white/[0.06]">
                <Link
                  href="/salesforce/sales-cloud"
                  className="inline-flex items-center gap-2 text-sm font-bold text-neutral-900 transition-all hover:gap-3 dark:text-white"
                >
                  Salesforce Solutions <ArrowRight size={15} />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 3: Modern Web */}
          <Reveal className="lg:col-span-3">
            <SpotlightCard className="group flex h-full flex-col justify-between p-8">
              <div>
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 ring-1 ring-inset ring-indigo-500/10 dark:bg-indigo-400/10 dark:text-indigo-400 dark:ring-indigo-400/20">
                    <Code2 size={24} strokeWidth={2.2} />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-300 dark:text-neutral-600">
                    03
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                  Modern Web &amp; Applications
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Sub-second loading digital experiences built with Next.js, TypeScript, and modern headless CMS backends designed for extreme conversion and polish.
                </p>

                <div className="mt-5 flex items-center gap-3 rounded-xl border border-black/[0.06] bg-neutral-100/60 p-3 dark:border-white/[0.06] dark:bg-white/[0.03]">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                    <Zap size={18} />
                  </div>
                  <div className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    <strong className="block font-bold">100 / 100 Speed Score</strong>
                    Edge-rendered &amp; SEO-optimised
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-black/[0.06] pt-5 dark:border-white/[0.06]">
                <Link
                  href="/website-development"
                  className="inline-flex items-center gap-2 text-sm font-bold text-neutral-900 transition-all hover:gap-3 dark:text-white"
                >
                  Web Engineering <ArrowRight size={15} />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 4: Custom Development */}
          <Reveal className="md:col-span-2 lg:col-span-6">
            <SpotlightCard className="group flex h-full flex-col justify-between p-8 lg:p-10">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 ring-1 ring-inset ring-violet-500/10 dark:bg-violet-400/10 dark:text-violet-400 dark:ring-violet-400/20">
                      <Puzzle size={24} strokeWidth={2.2} />
                    </span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                      04 — Bespoke Engineering
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
                    Custom Development &amp; Integrations
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                    Bespoke applications, API middleware, and third-party integrations engineered around your workflow. From Node.js microservices to iPaaS connectors, we build what off-the-shelf tools can&apos;t.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {["REST & GraphQL APIs", "Node.js", "Microservices", "iPaaS Connectors", "Legacy Migration"].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-black/[0.06] bg-white/60 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Feature Panel */}
                <div className="w-full shrink-0 rounded-2xl border border-black/[0.06] bg-white/70 p-5 shadow-sm backdrop-blur dark:border-white/[0.08] dark:bg-[#070b16] lg:w-72">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:bg-violet-400/10 dark:text-violet-400">
                      <GitBranch size={18} />
                    </div>
                    <div className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                      <strong className="block font-bold">Built to Fit</strong>
                      Zero vendor lock-in
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-violet-500/[0.08] px-2.5 py-1.5 text-xs font-bold text-violet-600 dark:bg-violet-400/10 dark:text-violet-400">
                    <CheckCircle2 size={14} />
                    Fully documented &amp; owned
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-black/[0.06] pt-6 dark:border-white/[0.06]">
                <Link
                  href="/custom-development"
                  className="inline-flex items-center gap-2 text-sm font-bold text-neutral-900 transition-all hover:gap-3 dark:text-white"
                >
                  Custom Engineering <ArrowRight size={15} />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* =========================================================================
   5. LIVE SYSTEM ARCHITECTURE SIMULATOR (ENHANCED SYSTEM SHOWCASE)
   ========================================================================= */

export function SystemShowcase() {
  const [selectedCase, setSelectedCase] = useState<0 | 1 | 2>(0);

  const useCases = [
    {
      title: "Omnichannel Lead to Deal",
      subtitle: "Website Form → Zoho CRM → AI Score → WhatsApp Rep Alert",
      speed: "3.8s total",
      logs: [
        { label: "POST /v1/lead", val: "Payload received from landing page", ok: true },
        { label: "zoho.crm.upsert", val: "Created Contact & Lead #9842", ok: true },
        { label: "model.classify", val: "Fit score: 92/100 · Industry: SaaS", ok: true },
        { label: "wa.message.send", val: "Sent interactive quote via WhatsApp", ok: true },
        { label: "slack.alert", val: "Notified #enterprise-deals channel", ok: true },
      ],
    },
    {
      title: "Salesforce CPQ & Billing",
      subtitle: "Opportunity Closed Won → CPQ Rules → DocuSign → Ledger Sync",
      speed: "4.1s total",
      logs: [
        { label: "salesforce.event", val: "Opportunity updated: Closed-Won", ok: true },
        { label: "cpq.engine", val: "Tiered volume pricing + tax applied", ok: true },
        { label: "docusign.envelope", val: "Generated PDF e-sign envelope", ok: true },
        { label: "quickbooks.sync", val: "Invoice #INV-2026-88 dispatched", ok: true },
        { label: "portal.provision", val: "User seats unlocked in client app", ok: true },
      ],
    },
    {
      title: "Global Edge Web Performance",
      subtitle: "Next.js 16 Edge Route → Redis Cache → Instant Paint",
      speed: "18ms total",
      logs: [
        { label: "edge.request", val: "Inbound visitor geolocation: US-West", ok: true },
        { label: "redis.cache", val: "Hit key: landing:personalized_v3", ok: true },
        { label: "stream.render", val: "React 19 Server Components rendered", ok: true },
        { label: "analytics.ping", val: "Sub-second session beacon tracked", ok: true },
      ],
    },
  ];

  const current = useCases[selectedCase];

  return (
    <Section className="relative overflow-hidden bg-white py-24 dark:bg-[#070a14]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Interactive Proof"
              title="Workflows that run without human babysitting."
              text="See how our architectures handle multi-system handoffs in real-time. No delayed spreadsheets, no missed notifications, and zero manual data copy-pasting."
            />

            {/* Scenario Selector Pills */}
            <div className="mt-8 space-y-3">
              {useCases.map((uc, i) => (
                <button
                  key={uc.title}
                  type="button"
                  onClick={() => setSelectedCase(i as 0 | 1 | 2)}
                  className={`w-full text-left rounded-2xl border p-4 transition-all duration-300 ${
                    selectedCase === i
                      ? "border-[#16068f] bg-[#16068f]/[0.05] shadow-sm dark:border-[#a3ff12] dark:bg-[#a3ff12]/[0.07]"
                      : "border-black/[0.06] bg-white hover:border-black/[0.12] dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-neutral-900 dark:text-white">
                      {uc.title}
                    </span>
                    <span
                      className={`text-xs font-mono font-bold ${
                        selectedCase === i
                          ? "text-[#16068f] dark:text-[#a3ff12]"
                          : "text-neutral-400"
                      }`}
                    >
                      {uc.speed}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    {uc.subtitle}
                  </p>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Terminal Display */}
          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-3xl border border-black/[0.08] bg-[#0c1022] shadow-[0_24px_60px_rgba(22,6,143,0.2)] dark:border-white/10">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 flex items-center gap-2 font-mono text-xs text-slate-400">
                    <Terminal size={13} />
                    orchestration / {current.title.toLowerCase().replace(/\s+/g, "-")}
                  </span>
                </div>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#a3ff12]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a3ff12]" />
                  Live Sync
                </span>
              </div>

              <div className="space-y-2 p-6 font-mono text-xs">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedCase}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-2"
                  >
                    {current.logs.map((log) => (
                      <div
                        key={log.label}
                        className="flex items-start gap-3 rounded-lg bg-white/[0.03] px-3 py-2 text-slate-300 transition-colors hover:bg-white/[0.06]"
                      >
                        <span className="text-[#a3ff12]">✓</span>
                        <span className="w-36 shrink-0 font-semibold text-[#8290ff]">
                          {log.label}
                        </span>
                        <span className="truncate text-slate-300">{log.val}</span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-slate-400">
                  <span>Execution: <strong>{current.speed}</strong></span>
                  <span className="font-semibold text-[#a3ff12]">0 Manual Touchpoints</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* =========================================================================
   6. STATS & MEASURABLE OUTCOMES
   ========================================================================= */

export function StatsSection() {
  const stats = [
    { value: "120", suffix: "+", label: "Enterprise Projects Shipped", desc: "Across 14 industries worldwide" },
    { value: "98", suffix: "%", label: "Client Retention Rate", desc: "Long-term architecture partners" },
    { value: "3.4", suffix: "x", label: "Average Pipeline Velocity", desc: "Through workflow orchestration" },
    { value: "8", suffix: "+ yrs", label: "Proven Enterprise Track Record", desc: "Certified cloud practitioners" },
  ];

  return (
    <Section className="relative overflow-hidden bg-slate-50/70 py-24 dark:bg-[#080b16]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_2.2fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="The Proof Behind The Code"
              title="Small enough to care. Experienced enough to deliver."
              text="We measure success not in line counts, but in reduced cycle times, eliminated manual errors, and high-velocity revenue systems."
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <SpotlightCard className="p-6">
                  <div className="font-display text-4xl font-black tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
                    <span>{stat.value}</span>
                    <span className="text-[#16068f] dark:text-[#a3ff12]">{stat.suffix}</span>
                  </div>
                  <h4 className="mt-2 text-sm font-bold text-neutral-800 dark:text-neutral-200">
                    {stat.label}
                  </h4>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    {stat.desc}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* =========================================================================
   7. 4-STAGE METHODOLOGY (PROCESS)
   ========================================================================= */

export function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Discover & Audit",
      desc: "We diagnose your current data bottlenecks, software spend, and operational pain points to design a clear, prioritised architectural plan.",
      deliverable: "Architecture Blueprint & Scope",
    },
    {
      num: "02",
      title: "Blueprint & System Design",
      desc: "Schema definition, API contract drafting, and integration mapping so every stakeholder understands the workflow before code is committed.",
      deliverable: "Data Models & Wireframes",
    },
    {
      num: "03",
      title: "Agile Build & Rigorous QA",
      desc: "Sprint delivery with weekly demos, test-driven validation, and automated sandbox migrations to prevent operational downtime.",
      deliverable: "Staging Testing & Verification",
    },
    {
      num: "04",
      title: "Zero-Downtime Launch & SLA",
      desc: "Cutover management, staff training workshops, documentation, and continuous monitoring to ensure compounding long-term ROI.",
      deliverable: "24/7 Priority Support SLA",
    },
  ];

  return (
    <Section className="relative overflow-hidden bg-white py-24 dark:bg-[#070a14]">
      <Container>
        <div className="text-center">
          <SectionHeading
            centered
            eyebrow="Proven Methodology"
            title="A clear, zero-ambiguity path from problem to production."
            text="Enterprise projects fail when handoffs are sloppy. Our 4-step framework ensures alignment, rapid delivery, and zero disruption to your daily operations."
          />
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <SpotlightCard className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-black text-[#16068f] dark:text-[#a3ff12]">
                      {step.num}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#16068f] dark:bg-[#a3ff12]" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-neutral-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 border-t border-black/[0.06] pt-4 dark:border-white/[0.06]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Key Outcome
                  </span>
                  <p className="mt-0.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                    {step.deliverable}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* =========================================================================
   8. CERTIFICATIONS & ACCREDITATIONS
   ========================================================================= */

export function CertificationSection() {
  const certs = [
    { title: "Salesforce Certified", subtitle: "Administrator", icon: Cloud },
    { title: "Salesforce Certified", subtitle: "Platform Developer I", icon: Code2 },
    { title: "Salesforce Certified", subtitle: "Platform Developer II", icon: Users },
    { title: "Salesforce Certified", subtitle: "CPQ Specialist", icon: Award },
    { title: "Zoho Advanced Partner", subtitle: "Implementation Specialist", icon: ShieldCheck },
    { title: "Enterprise Security", subtitle: "SOC 2 & Cloud Compliance", icon: ShieldCheck },
  ];

  return (
    <Section className="relative overflow-hidden bg-slate-50/70 py-24 dark:bg-[#080b16]">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] border border-black/[0.08] bg-white/70 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0c1022]/70 dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)] md:p-12 lg:grid lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-12">
          {/* Decorative Backdrops */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#16068f]/[0.08] blur-3xl dark:bg-[#a3ff12]/[0.05]" />

          <div className="relative z-10">
            <span className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#16068f]/20 bg-[#16068f]/[0.06] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#16068f] dark:border-[#a3ff12]/20 dark:bg-[#a3ff12]/[0.08] dark:text-[#a3ff12]">
              <ShieldCheck size={13} />
              Enterprise Verification
            </span>

            <h2 className="font-display text-3xl font-extrabold leading-tight text-neutral-900 dark:text-white sm:text-4xl">
              Proven credentials.
              <br />
              <span className="bg-linear-to-r from-[#16068f] to-[#7c5cff] bg-clip-text text-transparent dark:from-[#a3ff12] dark:to-[#71d7ff]">
                Zero guesswork.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
              We maintain active certifications with Salesforce, Zoho, and cloud infrastructure bodies so every architecture we recommend adheres to enterprise security, performance, and maintainability standards.
            </p>
          </div>

          <div className="relative z-10 mt-8 grid gap-3.5 sm:grid-cols-2 lg:mt-0">
            {certs.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.subtitle}
                  className="group flex items-center gap-3.5 rounded-2xl border border-black/[0.06] bg-white/90 p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#16068f]/30 hover:shadow-md dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/20"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16068f]/10 text-[#16068f] transition-transform duration-300 group-hover:scale-105 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                    <Icon size={20} strokeWidth={2} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-bold text-neutral-900 dark:text-white">
                      {c.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                      {c.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* =========================================================================
   9. TESTIMONIALS & SOCIAL PROOF
   ========================================================================= */

export function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "SRG unified our chaotic Salesforce CPQ workflows and connected them directly to QuickBooks and WhatsApp. Our quote generation turnaround dropped from 48 hours to under 3 minutes.",
      name: "Amit Sharma",
      role: "VP of Operations",
      company: "Northstar Technologies",
      metric: "94% faster deal turnaround",
    },
    {
      quote:
        "Their Deluge and Zoho One expertise is unmatched. We eliminated three full-time manual data entry roles by letting SRG automate our lead scoring, dispatch, and contract provisioning.",
      name: "Rachel Morgan",
      role: "Chief Operating Officer",
      company: "Field & Form International",
      metric: "Save 30+ hours/week per rep",
    },
  ];

  return (
    <Section className="relative overflow-hidden bg-white py-24 dark:bg-[#070a14]">
      <Container>
        <div className="text-center">
          <SectionHeading
            centered
            eyebrow="Client Endorsements"
            title="Built on trust. Measured by tangible progress."
            text="Here is how forward-thinking leadership teams describe working alongside our engineering squad."
          />
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, idx) => (
            <Reveal key={t.name} delay={idx * 0.1}>
              <SpotlightCard className="flex h-full flex-col justify-between p-8">
                <div>
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-current" />
                    ))}
                  </div>

                  <blockquote className="mt-5 font-display text-base font-semibold leading-relaxed text-neutral-900 dark:text-neutral-100 sm:text-lg">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8 border-t border-black/[0.06] pt-5 dark:border-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#16068f] text-sm font-bold text-white dark:bg-[#a3ff12] dark:text-[#080b16]">
                        {t.name[0]}
                      </div>
                      <div>
                        <strong className="block text-sm font-bold text-neutral-900 dark:text-white">
                          {t.name}
                        </strong>
                        <small className="text-xs text-neutral-500 dark:text-neutral-400">
                          {t.role} · {t.company}
                        </small>
                      </div>
                    </div>

                    <span className="hidden sm:inline-block rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                      {t.metric}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* =========================================================================
   10. INTERACTIVE FAQ ACCORDION
   ========================================================================= */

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
      a: "We offer tailored SLA support packages including 24/7 emergency error monitoring, ongoing feature additions, periodic schema optimisations, and quarterly workflow audits.",
    },
    {
      q: "Can you build custom web applications that integrate bi-directionally with our CRM?",
      a: "Absolutely. We specialise in building Next.js web applications, client portals, and e-commerce storefronts that communicate in real-time with your CRM and backend databases via secure REST APIs and webhooks.",
    },
  ];

  return (
    <Section className="relative overflow-hidden bg-slate-50/70 py-24 dark:bg-[#080b16]">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            centered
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
                        isOpen ? "rotate-180 text-[#16068f] dark:text-[#a3ff12]" : "text-neutral-400"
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
    </Section>
  );
}

/* =========================================================================
   11. HIGH-CONVERSION FINAL CALL TO ACTION
   ========================================================================= */

export function FinalCta() {
  return (
    <Section className="relative overflow-hidden bg-white py-24 dark:bg-[#070a14]">
      <Container>
        <div className="relative overflow-hidden rounded-[36px] bg-linear-to-br from-[#16068f] via-[#20108a] to-[#4522b0] p-8 text-white shadow-[0_30px_90px_rgba(22,6,143,0.35)] dark:from-[#0f142e] dark:via-[#090d1f] dark:to-[#171038] md:p-16 lg:p-20">
          {/* Subtle Grid Backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-linear(rgba(255,255,255,0.15) 1px, transparent 1px), linear-linear(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-linear(circle at center, black 40%, transparent 80%)",
              WebkitMaskImage: "radial-linear(circle at center, black 40%, transparent 80%)",
            }}
          />

          {/* Decorative Glowing Orbs */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/10 blur-3xl dark:bg-[#a3ff12]/15" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#7c5cff]/30 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#a3ff12] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#a3ff12] animate-pulse" />
              Now Accepting Q2 Partnerships
            </span>

            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Ready to eliminate friction &amp;{" "}
              <span className="text-[#a3ff12]">scale with clarity?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              Book a complimentary 30-minute discovery call directly with a solutions architect. We&apos;ll diagnose your systems, identify quick wins, and map a clear engineering plan.
            </p>

            {/* Benefit Checkmarks */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-blue-100 sm:gap-6">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#a3ff12]" /> Direct Senior Engineer Access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#a3ff12]" /> Custom Architecture Outline
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#a3ff12]" /> Strict NDA Protection
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex h-14 w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#a3ff12] px-8 text-sm font-extrabold text-[#080b16] shadow-[0_10px_25px_rgba(163,255,18,0.3)] transition-all duration-300 hover:scale-[1.02] hover:bg-white active:scale-[0.99]"
              >
                <span>Get a free consultation</span>
                <ArrowRight size={16} strokeWidth={2.5} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-14 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <span>Instant WhatsApp Enquiry</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* =========================================================================
   HOMEPAGE ROOT EXPORT
   ========================================================================= */

export default function HomePage() {
  return (
    <main className="bg-[#f8fafc] text-neutral-900 transition-colors duration-500 dark:bg-[#070a14] dark:text-neutral-100">
      <Hero />
      <TrustStrip />
      <AboutSnapshot />
      <ServicesSection />
      {/* <SystemShowcase /> */}
      <StatsSection />
      <ProcessSection />
      <CertificationSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCta />
    </main>
  );
}
