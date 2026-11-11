"use client";

import { BadgeCheck, ShieldCheck } from "lucide-react";
import { Container } from "../layout/layoutsection";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Brand = "zoho" | "salesforce";

const certs: {
  title: string;
  subtitle: string;
  image: string;
  brand: Brand;
}[] = [
  {
    title: "Zoho",
    subtitle: "Advanced Partner",
    image:
      "https://personal1234-development.zohostratus.in/advancedpartner.png",
    brand: "zoho",
  },
  {
    title: "Zoho",
    subtitle: "AI Enabled Partner",
    image:
      "https://personal1234-development.zohostratus.in/zoho-ai-enabled-partner-badge.png",
    brand: "zoho",
  },
  {
    title: "Salesforce",
    subtitle: "Platform Administrator",
    image: "https://personal1234-development.zohostratus.in/pa%20%281%29.png",
    brand: "salesforce",
  },
  {
    title: "Zoho CRM",
    subtitle: "Certified Administrator",
    image:
      "https://personal1234-development.zohostratus.in/crm-removebg-preview%20%281%29.png",
    brand: "zoho",
  },
  {
    title: "Salesforce",
    subtitle: "Platform Dev I",
    image:
      "https://personal1234-development.zohostratus.in/salefore%20paltform%20dev%201.png",
    brand: "salesforce",
  },
  {
    title: "Zoho Creator",
    subtitle: "Certified Developer",
    image:
      "https://personal1234-development.zohostratus.in/certified-associate-user-medal.png",
    brand: "zoho",
  },
  {
    title: "Salesforce",
    subtitle: "Platform Dev II",
    image:
      "https://personal1234-development.zohostratus.in/salefore%20paltform%20dev%202.png",
    brand: "salesforce",
  },
  {
    title: "Salesforce",
    subtitle: "Advanced Administrator",
    image:
      "https://personal1234-development.zohostratus.in/image_1_-removebg-preview.png",
    brand: "salesforce",
  },
];

const brandMeta: Record<Brand, { label: string; dot: string; glow: string }> = {
  zoho: { label: "Zoho", dot: "#E42527", glow: "rgba(228,37,39,0.20)" },
  salesforce: {
    label: "Salesforce",
    dot: "#00A1E0",
    glow: "rgba(0,161,224,0.24)",
  },
};

type Filter = "all" | Brand;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "zoho", label: "Zoho" },
  { id: "salesforce", label: "Salesforce" },
];

/* ---------------- Tilt + spotlight card ---------------- */
function TiltCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 150, damping: 20 });
  const rotateY = useSpring(y, { stiffness: 150, damping: 20 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    // cursor spotlight position
    el.style.setProperty("--mx", `${mx}px`);
    el.style.setProperty("--my", `${my}px`);

    if (reduce) return;
    rotateY.set((mx / rect.width - 0.5) * 12);
    rotateX.set((my / rect.height - 0.5) * -12);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Single certificate card ---------------- */
function CertCard({
  cert,
  index,
}: {
  cert: (typeof certs)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const meta = brandMeta[cert.brand];

  return (
    <motion.div
      layout={reduce ? false : "position"}
      initial={reduce ? false : { opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={
        reduce
          ? undefined
          : { opacity: 0, scale: 0.94, transition: { duration: 0.2 } }
      }
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: EASE, delay: (index % 4) * 0.08 }}
    >
      <TiltCard className="group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow] duration-500 hover:border-slate-300 hover:shadow-[0_30px_60px_-28px_rgba(15,23,42,0.28)] dark:border-white/[0.08] dark:bg-white/[0.035] dark:hover:border-white/20 dark:hover:shadow-[0_30px_60px_-28px_rgba(0,0,0,0.8)] sm:p-7">
        {/* Cursor spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), ${meta.glow}, transparent 65%)`,
          }}
        />

        {/* Top row: brand chip + verified */}
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: meta.dot }}
            />
            {meta.label}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-[#a3ff12]">
            <BadgeCheck size={16} />
            Active
          </span>
        </div>

        {/* Badge image (the hero of the card) */}
        <div className="relative my-6 grid flex-1 place-items-center">
          {/* brand-tinted glow */}
          <div
            aria-hidden="true"
            className="absolute size-48 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-125 sm:size-56"
            style={{
              background: `radial-gradient(circle, ${meta.glow}, transparent 70%)`,
            }}
          />
          {/* soft ground shadow */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 h-3 w-24 rounded-full bg-slate-900/10 blur-md transition-all duration-500 group-hover:w-16 group-hover:opacity-60 dark:bg-black/50"
          />
          <motion.div
            whileHover={reduce ? undefined : { y: -6, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative size-44 sm:size-48 lg:size-44 xl:size-52"
          >
            <Image
              src={cert.image}
              alt={`${cert.title} ${cert.subtitle}`}
              fill
              sizes="(min-width: 1280px) 208px, (min-width: 640px) 192px, 176px"
              className="object-contain drop-shadow-[0_14px_22px_rgba(15,23,42,0.22)]"
            />
          </motion.div>
        </div>

        {/* Title */}
        <div className="relative border-t border-slate-200/80 pt-5 text-center dark:border-white/[0.08]">
          <h3 className="text-xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-[1.4rem]">
            {cert.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">
            {cert.subtitle}
          </p>
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* ---------------- Main Section ---------------- */
export function CertificationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? [1, 1, 1] : [0.9, 1, 0.9],
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    isMobile ? [1, 1, 1, 1] : [1, 1, 1, 0.6],
  );
  const borderRadius = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? ["2.5rem", "2.5rem", "2.5rem"] : ["3.5rem", "2.5rem", "3.5rem"],
  );
  const shouldAnimate = isMobile === false;

  const visible =
    filter === "all" ? certs : certs.filter((c) => c.brand === filter);
  const countFor = (f: Filter) =>
    f === "all" ? certs.length : certs.filter((c) => c.brand === f).length;

  return (
    <div ref={sectionRef} className="relative">
      <motion.section
        style={
          shouldAnimate
            ? { scale, opacity, borderRadius }
            : { borderRadius: "2.5rem" }
        }
        className="relative isolate mx-auto my-8 overflow-hidden bg-[#f7f5f0] py-16 dark:bg-[#080d1a] sm:py-20 lg:py-28"
      >
        {/* Background: fading dot grid + glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(15,23,42,0.13)_1px,transparent_1.5px)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_30%,black,transparent)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.09)_1px,transparent_1.5px)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#3F56F1]/10 blur-[110px] dark:bg-[#3F56F1]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[380px] w-[380px] rounded-full bg-[#a3ff12]/10 blur-[110px] dark:bg-[#a3ff12]/[0.07]"
        />

        {/* Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-6 -z-10 select-none text-center text-[6rem] font-black uppercase leading-none tracking-tighter text-slate-900/[0.035] dark:text-white/[0.03] sm:text-[12rem] lg:text-[17rem]"
        >
          Certified
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mx-auto mb-12 max-w-7xl text-center lg:mb-14"
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-widest text-blue-700 dark:border-[#a3ff12]/20 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
              <ShieldCheck size={16} />
              Enterprise Verification
            </span>

            <h2 className="font-display text-4xl font-black leading-[1.1] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-7xl">
              Proven credentials. <br />
              <span className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent dark:from-[#a3ff12] dark:to-[#71d7ff]">
                Zero guesswork.
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              We maintain active certifications with Salesforce, Zoho, and cloud
              infrastructure bodies so every architecture we recommend adheres
              to strict enterprise security, performance, and maintainability
              standards.
            </p>
          </motion.div>

          {/* Filter tabs */}
          <div className="mb-10 flex justify-center">
            <div
              role="group"
              aria-label="Filter certifications"
              className="inline-flex rounded-full border border-slate-200 bg-white/70 p-1.5 backdrop-blur dark:border-white/10 dark:bg-white/[0.05]"
            >
              {filters.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12] ${
                      active
                        ? "text-white dark:text-slate-950"
                        : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        className="absolute inset-0 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      {f.label}
                      <span
                        className={`text-xs tabular-nums ${
                          active
                            ? "opacity-80"
                            : "text-slate-400 dark:text-slate-500"
                        }`}
                      >
                        {countFor(f.id)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((c, i) => (
                <CertCard key={`${c.title}-${c.subtitle}`} cert={c} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
