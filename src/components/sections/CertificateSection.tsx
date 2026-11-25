"use client";

import { BadgeCheck, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  useMotionValue,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Brand = "zoho" | "salesforce";

type Cert = {
  title: string;
  subtitle: string;
  image: string;
  brand: Brand;
};

/* The two most important credentials. Always shown large, at the top. */
const featuredCerts: Cert[] = [
  {
    title: "Zoho",
    subtitle: "Advanced Partner",
    image: "https://personal1234-development.zohostratus.in/advancedpartner.png",
    brand: "zoho",
  },
  {
    title: "Zoho",
    subtitle: "AI Enabled Partner",
    image:
      "https://personal1234-development.zohostratus.in/zoho-ai-enabled-partner-badge%20%281%29.png",
    brand: "zoho",
  },
];

/* Everything else, shown smaller and filterable. */
const otherCerts: Cert[] = [
  {
    title: "Salesforce",
    subtitle: "Platform Administrator",
    image: "https://personal1234-development.zohostratus.in/pa%20%281%29.png",
    brand: "salesforce",
  },
  {
    title: "Zoho CRM",
    subtitle: "Certified Administrator",
    image: "https://personal1234-development.zohostratus.in/crm%20%281%29.png",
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
      "https://personal1234-development.zohostratus.in/image%281%29%20%281%29.png",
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

/* ---------------- Tilt + spotlight wrapper (featured cards only) ---------------- */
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

    el.style.setProperty("--mx", `${mx}px`);
    el.style.setProperty("--my", `${my}px`);

    if (reduce) return;
    rotateY.set((mx / rect.width - 0.5) * 8);
    rotateX.set((my / rect.height - 0.5) * -8);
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
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Featured card: large badge, strong presence ---------------- */
function FeaturedCert({ cert, index }: { cert: Cert; index: number }) {
  const reduce = useReducedMotion();
  const meta = brandMeta[cert.brand];

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: EASE, delay: index * 0.1 }}
    >
      <TiltCard className="group relative flex h-full flex-col items-center gap-8 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-[0_30px_60px_-34px_rgba(15,23,42,0.3)] dark:border-white/[0.1] dark:bg-white/[0.045] dark:shadow-[0_30px_60px_-34px_rgba(0,0,0,0.8)] sm:flex-row sm:p-10">
        {/* Brand accent bar */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1"
          style={{ backgroundColor: meta.dot }}
        />

        {/* Cursor spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${meta.glow}, transparent 65%)`,
          }}
        />

        {/* Badge */}
        <div className="relative grid shrink-0 place-items-center">
          <div
            aria-hidden="true"
            className="absolute size-64 rounded-full blur-2xl"
            style={{
              background: `radial-gradient(circle, ${meta.glow}, transparent 70%)`,
            }}
          />
          <div className="relative size-52 sm:size-48 xl:size-56">
            <Image
              src={cert.image}
              alt={`${cert.title} ${cert.subtitle}`}
              fill
              sizes="(min-width: 1280px) 224px, (min-width: 640px) 192px, 208px"
              className="object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.25)]"
            />
          </div>
        </div>

        {/* Text */}
        <div className="relative text-center sm:text-left">
          <div className="flex items-center justify-center gap-3 sm:justify-start">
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

          <h3 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-950 dark:text-white xl:text-4xl">
            {cert.subtitle}
          </h3>
          <p className="mt-2 text-base font-medium text-slate-500 dark:text-slate-400">
            {cert.title} partner program
          </p>
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* ---------------- Compact card: smaller badge, quieter ---------------- */
function CompactCert({ cert }: { cert: Cert }) {
  const reduce = useReducedMotion();
  const meta = brandMeta[cert.brand];

  return (
    <motion.div
      layout={reduce ? false : "position"}
      initial={reduce ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={
        reduce
          ? undefined
          : { opacity: 0, scale: 0.95, transition: { duration: 0.15 } }
      }
      transition={{ duration: 0.35, ease: EASE }}
      className="flex items-center gap-5 rounded-[1.5rem] border border-slate-200/80 bg-white/80 p-5 backdrop-blur-sm transition-colors hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/20"
    >
      <div className="relative size-20 shrink-0">
        <Image
          src={cert.image}
          alt={`${cert.title} ${cert.subtitle}`}
          fill
          sizes="80px"
          className="object-contain drop-shadow-[0_8px_12px_rgba(15,23,42,0.2)]"
        />
      </div>
      <div className="min-w-0">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span
            className="size-1.5 rounded-full"
            style={{ backgroundColor: meta.dot }}
          />
          {meta.label}
        </span>
        <h3 className="mt-1 text-base font-bold leading-snug text-slate-950 dark:text-white">
          {cert.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {cert.subtitle}
        </p>
      </div>
    </motion.div>
  );
}

/* ---------------- Main Section ---------------- */
export function CertificationSection() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all" ? otherCerts : otherCerts.filter((c) => c.brand === filter);
  const countFor = (f: Filter) =>
    f === "all" ? otherCerts.length : otherCerts.filter((c) => c.brand === f).length;

  return (
    <div className="relative scroll-mt-4 p-3 sm:p-5">
      <section className="relative isolate mx-auto my-8 overflow-hidden rounded-[2.5rem] bg-[#f7f5f0] py-16 dark:bg-[#080d1a] sm:py-20 lg:py-28">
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
          <div className="mx-auto mb-12 max-w-7xl text-center lg:mb-16">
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
          </div>

          {/* Featured: the two key partner credentials */}
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            {featuredCerts.map((c, i) => (
              <FeaturedCert key={c.subtitle} cert={c} index={i} />
            ))}
          </div>

          {/* Everything else */}
          <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-slate-200/80 pt-10 dark:border-white/[0.08] sm:flex-row">
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
                Technical certifications
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Role-based credentials held by our consultants and developers.
              </p>
            </div>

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

          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((c) => (
                <CompactCert key={`${c.title}-${c.subtitle}`} cert={c} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}