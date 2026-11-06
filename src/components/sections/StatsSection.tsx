"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, BarChart3, Code2, Globe2, Settings } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const stats = [
  { value: 35, suffix: "+", label: "Countries represented", icon: Globe2 },
  { value: 853, suffix: "+", label: "Projects completed", icon: Settings },
  { value: 55, suffix: "+", label: "Revenue per year", icon: BarChart3 },
  { value: 35, suffix: "+", label: "Experienced team members", icon: Code2 },
];

/* Number counter: counts up once when scrolled into view */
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

const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const child: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const still: Variants = { hidden: { opacity: 1 }, show: { opacity: 1 } };

export default function StatsSection() {
  const reduce = useReducedMotion();
  const p = reduce ? still : parent;
  const c = reduce ? still : child;

  return (
    <section
      aria-labelledby="stats-heading"
      className="relative isolate mx-auto my-8 w-[calc(100%-2rem)] max-w-560 overflow-hidden rounded-[2.5rem] bg-[#0b1220] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#3F56F1]/30 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-[24rem] w-[24rem] rounded-full bg-[#a3ff12]/10 blur-[120px]"
      />

      <motion.div
        variants={p}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_1.3fr] lg:gap-24 lg:px-14"
      >
        {/* LEFT: text */}
        <div>
          <motion.p variants={c} className="text-sm font-semibold text-[#a3ff12]">
            Our impact
          </motion.p>
          <motion.h2
            id="stats-heading"
            variants={c}
            className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-5xl"
          >
            Numbers that reflect the work we do.
          </motion.h2>
          <motion.p
            variants={c}
            className="mt-6 max-w-md text-base leading-7 text-slate-300 sm:text-lg"
          >
            From first strategy call to long-term support, we measure ourselves
            by the results our clients see.
          </motion.p>
          <motion.div variants={c} className="mt-9">
            <Link
              href="/about"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-white py-1 pl-7 pr-1 text-sm font-bold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3ff12]"
            >
              More about us
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3F56F1] text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT: stat grid */}
        <dl className="grid gap-4 sm:grid-cols-2">
          {stats.map((s, i) => {
            const featured = i === 0;
            return (
              <motion.div
                key={s.label}
                variants={c}
                className={`group relative overflow-hidden rounded-3xl p-7 transition-colors duration-300 sm:p-8 ${
                  featured
                    ? "bg-[#3F56F1] text-white"
                    : "border border-white/10 bg-white/[0.04] hover:bg-white/[0.08]"
                }`}
              >
                <span
                  className={`grid size-12 place-items-center rounded-2xl ${
                    featured ? "bg-white/20" : "bg-white/10 text-[#a3ff12]"
                  }`}
                >
                  <s.icon size={22} strokeWidth={1.75} />
                </span>

                <dd className="mt-8 flex items-baseline text-5xl font-bold tracking-tight sm:text-6xl">
                  <Counter to={s.value} />
                  <span className={featured ? "text-white" : "text-[#a3ff12]"}>
                    {s.suffix}
                  </span>
                </dd>
                <dt
                  className={`mt-2 text-sm font-medium ${
                    featured ? "text-blue-100" : "text-slate-300"
                  }`}
                >
                  {s.label}
                </dt>
              </motion.div>
            );
          })}
        </dl>
      </motion.div>
    </section>
  );
}