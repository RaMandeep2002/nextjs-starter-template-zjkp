"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, BarChart3, Code2, Globe2, Settings } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------------- Data ---------------- */
const stats = {
  countries: { value: 35, suffix: "+", label: "Countries represented", icon: Globe2 },
  projects: { value: 853, suffix: "+", label: "Projects completed", icon: Settings },
  revenue: { value: 55, suffix: "+", label: "Revenue per year", icon: BarChart3 },
  team: { value: 35, suffix: "+", label: "Experienced team members", icon: Code2 },
};

/* ---------------- Counter ---------------- */
/* Counts up once when scrolled into view */
function Counter({ to, duration = 2.2 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduce) {
      node.textContent = String(to);
      return;
    }
    if (!inView) return;

    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate(v) {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [to, duration, inView, reduce]);

  return <span ref={ref}>0</span>;
}

/* ---------------- Variants ---------------- */
const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const child: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const still: Variants = { hidden: { opacity: 1 }, show: { opacity: 1 } };

/* ---------------- Spotlight card ----------------
   A soft light follows the cursor across the card surface. */
function StatCard({
  children,
  className = "",
  variants,
  featured = false,
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  featured?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-[1.75rem] border p-7 transition-colors duration-300 sm:p-8 ${
        featured
          ? "border-white/20 bg-gradient-to-br from-[#4b62f5] via-[#3F56F1] to-[#2a3bbf]"
          : "border-white/[0.08] bg-white/[0.035] hover:border-white/[0.16]"
      } ${className}`}
    >
      {/* Cursor spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: featured
            ? "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.16), transparent 60%)"
            : "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(163,255,18,0.09), transparent 60%)",
        }}
      />
      {/* Top edge highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
      <div className="relative flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

function IconChip({
  icon: Icon,
  featured = false,
}: {
  icon: typeof Globe2;
  featured?: boolean;
}) {
  return (
    <span
      className={`grid size-11 place-items-center rounded-2xl border ${
        featured
          ? "border-white/25 bg-white/15 text-white"
          : "border-white/10 bg-white/[0.06] text-[#a3ff12]"
      }`}
    >
      <Icon size={20} strokeWidth={1.75} />
    </span>
  );
}

function Figure({
  value,
  suffix,
  label,
  featured = false,
  large = false,
}: {
  value: number;
  suffix: string;
  label: string;
  featured?: boolean;
  large?: boolean;
}) {
  return (
    <div className="mt-auto flex flex-col pt-10">
      <dd
        className={`order-1 flex items-baseline font-bold leading-none tracking-[-0.04em] ${
          large ? "text-7xl sm:text-8xl" : "text-5xl sm:text-6xl"
        }`}
      >
        <Counter to={value} />
        <span className={featured ? "text-white/80" : "text-[#a3ff12]"}>{suffix}</span>
      </dd>
      <dt
        className={`order-2 mt-3 text-sm font-medium ${
          featured ? "text-blue-100" : "text-slate-400"
        }`}
      >
        {label}
      </dt>
    </div>
  );
}

/* ---------------- Section ---------------- */
export default function StatsSection() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);

  const p = reduce ? still : parent;
  const c = reduce ? still : child;

  /* Mobile check */
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* Wrapper scroll animation (desktop only) */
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
    isMobile ? [1, 1, 1] : [0.94, 1, 0.94],
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    isMobile ? [1, 1, 1, 1] : [0.6, 1, 1, 0.6],
  );
  const shouldAnimate = isMobile === false;

  /* Decorative chart data */
  const bars = [38, 52, 44, 66, 58, 82, 100];
  const avatars = [
    "from-[#3F56F1] to-[#7b8cff]",
    "from-[#a3ff12] to-[#4ade80]",
    "from-[#f472b6] to-[#fb923c]",
    "from-[#22d3ee] to-[#3F56F1]",
    "from-[#facc15] to-[#f97316]",
  ];

  return (
    <div 
    // ref={sectionRef} 
    className="relative m-3">
      <motion.section
        aria-labelledby="stats-heading"
        // style={shouldAnimate ? { scale, opacity } : undefined}
        className="relative isolate overflow-hidden rounded-[2.5rem] bg-[#080d1a] px-6 py-20 text-white sm:px-12 sm:py-28 lg:px-20 lg:py-32"
      >

         <div className="pointer-events-none absolute top-5 left-0 -z-10 select-none text-[8rem] font-black leading-none tracking-tight text-black/[0.03] dark:text-white/[0.03] sm:text-[18rem] md:text-[24rem] mt-4">
          Impact
        </div>
        {/* Background: fading grid + glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 -top-28 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#3F56F1]/35 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 right-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#a3ff12]/[0.09] blur-[130px]"
        />

        <motion.div
          variants={p}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-[1400px] items-center gap-14 sm:px-4 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20"
        >
          {/* LEFT: text */}
          <div>
            <motion.span
              variants={c}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] py-1.5 pl-3 pr-4 text-sm font-semibold text-slate-200 backdrop-blur"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#a3ff12] opacity-70 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-[#a3ff12]" />
              </span>
              Our impact
            </motion.span>

            <motion.h2
              id="stats-heading"
              variants={c}
              className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]"
            >
              Numbers that reflect the work we do.
            </motion.h2>

            <motion.p
              variants={c}
              className="mt-6 max-w-md text-base leading-7 text-slate-400 sm:text-lg"
            >
              From first strategy call to long-term support, we measure ourselves
              by the results our clients see.
            </motion.p>

            <motion.div variants={c} className="mt-10">
              <Link
                href="/about"
                className="group/btn inline-flex h-14 items-center gap-3 rounded-full bg-white py-1 pl-7 pr-1 text-sm font-bold text-slate-950 transition-colors hover:bg-[#a3ff12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3ff12]"
              >
                More about us
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3F56F1] text-white transition-transform duration-300 group-hover/btn:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT: bento grid */}
          <dl className="grid gap-4 sm:grid-cols-2">
            {/* Countries (featured, wide) */}
            <StatCard variants={c} featured className="min-h-[15rem] sm:col-span-2">
              {/* Orbit rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-[22rem]"
              >
                {[1, 0.72, 0.46].map((s, i) => (
                  <span
                    key={s}
                    className="absolute inset-0 m-auto rounded-full border border-white/20"
                    style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
                  >
                    <span
                      className={`absolute size-2.5 rounded-full bg-[#a3ff12] shadow-[0_0_14px_3px_rgba(163,255,18,0.6)] ${
                        i === 0
                          ? "left-[14%] top-[18%]"
                          : i === 1
                            ? "bottom-[12%] right-[22%]"
                            : "right-[8%] top-[40%]"
                      }`}
                    />
                  </span>
                ))}
              </div>

              <IconChip icon={stats.countries.icon} featured />
              <Figure {...stats.countries} featured large />
            </StatCard>

            {/* Projects with mini bar chart */}
            <StatCard variants={c} className="min-h-[15rem]">
              <div className="flex items-start justify-between">
                <IconChip icon={stats.projects.icon} />
                <div
                  aria-hidden="true"
                  className="flex h-12 items-end gap-1.5"
                >
                  {bars.map((h, i) => (
                    <motion.span
                      key={i}
                      variants={
                        reduce
                          ? undefined
                          : {
                              hidden: { scaleY: 0 },
                              show: {
                                scaleY: 1,
                                transition: { duration: 0.6, ease: EASE, delay: 0.3 + i * 0.06 },
                              },
                            }
                      }
                      style={{ height: `${h}%` }}
                      className={`w-2 origin-bottom rounded-full ${
                        i === bars.length - 1 ? "bg-[#a3ff12]" : "bg-white/20"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <Figure {...stats.projects} />
            </StatCard>

            {/* Revenue with sparkline */}
            <StatCard variants={c} className="min-h-[15rem]">
              <div className="flex items-start justify-between">
                <IconChip icon={stats.revenue.icon} />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 48"
                  className="h-12 w-28 overflow-visible"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="spark" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0%" stopColor="#3F56F1" />
                      <stop offset="100%" stopColor="#a3ff12" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M2 42 C 18 40, 28 30, 44 32 S 70 20, 84 14 S 106 6, 118 4"
                    stroke="url(#spark)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    variants={
                      reduce
                        ? undefined
                        : {
                            hidden: { pathLength: 0 },
                            show: {
                              pathLength: 1,
                              transition: { duration: 1.4, ease: EASE, delay: 0.4 },
                            },
                          }
                    }
                  />
                  <circle cx="118" cy="4" r="3.5" fill="#a3ff12" />
                </svg>
              </div>
              <Figure {...stats.revenue} />
            </StatCard>

            {/* Team with avatar stack (wide) */}
            <StatCard variants={c} className="min-h-[13rem] sm:col-span-2">
              <div className="flex items-start justify-between gap-4">
                <IconChip icon={stats.team.icon} />
                <div aria-hidden="true" className="flex -space-x-3">
                  {avatars.map((g, i) => (
                    <span
                      key={i}
                      className={`size-10 rounded-full border-2 border-[#0e1424] bg-gradient-to-br ${g}`}
                    />
                  ))}
                  <span className="grid size-10 place-items-center rounded-full border-2 border-[#0e1424] bg-white/10 text-xs font-bold text-white backdrop-blur">
                    +30
                  </span>
                </div>
              </div>
              <Figure {...stats.team} />
            </StatCard>
          </dl>
        </motion.div>
      </motion.section>
    </div>
  );
}