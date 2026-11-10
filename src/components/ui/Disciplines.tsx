"use client";

import { useEffect, useState } from "react";
import { Asterisk } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const disciplines = [
  { n: "01", label: "Strategy" },
  { n: "02", label: "Design" },
  { n: "03", label: "Solution Development" },
];

/**
 * Drop-in replacement for the single <h3>.
 * Must be rendered inside <HeroItem>/<HeroStagger> so the mask-reveal
 * inherits the hero's hidden/show state (and waits for the splash).
 *
 * - Rows slide up from behind a mask.
 * - A lime line glides between rows (layoutId) and auto-cycles every 2.4s.
 * - Hovering a row takes over and pauses the cycle.
 */
export function Disciplines() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % disciplines.length),
      2400,
    );
    return () => clearInterval(id);
  }, [reduce, paused]);

  const rowMask: Variants = reduce
    ? { hidden: { y: "0%" }, show: { y: "0%" } }
    : {
        hidden: { y: "110%" },
        show: (i: number) => ({
          y: "0%",
          transition: { duration: 0.8, ease: EASE, delay: 0.15 + i * 0.12 },
        }),
      };

  return (
    <div onMouseLeave={() => setPaused(false)} className="w-full max-w-sm">
      {/* Label with slowly rotating asterisk */}
      <p className="flex items-center gap-2 text-sm font-semibold text-slate-300">
        <motion.span
          aria-hidden="true"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 12, ease: "linear", repeat: Infinity }}
          className="inline-flex"
        >
          <Asterisk size={18} strokeWidth={3} className="text-[#a3ff12]" />
        </motion.span>
        What we do
      </p>

      <ul className="mt-4">
        {disciplines.map((d, i) => {
          const on = active === i;
          return (
            <li
              key={d.n}
              onMouseEnter={() => {
                setPaused(true);
                setActive(i);
              }}
              className="relative py-4"
            >
              <div className="flex items-baseline gap-4">
                <span
                  className={`text-sm font-bold tabular-nums transition-colors duration-300 ${
                    on ? "text-[#a3ff12]" : "text-white/40"
                  }`}
                >
                  {d.n}
                </span>

                <span
                  className={`block overflow-hidden transition-transform duration-300 ${
                    on ? "translate-x-2" : "translate-x-0"
                  }`}
                >
                  <motion.span
                    variants={rowMask}
                    custom={i}
                    className={`block text-xl font-bold leading-tight tracking-tight transition-colors duration-300 sm:text-2xl ${
                      on ? "text-white" : "text-white/55"
                    }`}
                  >
                    {d.label}
                  </motion.span>
                </span>
              </div>

              {/* Base line */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-white/15"
              />

              {/* Gliding active line */}
              {on && (
                <motion.span
                  aria-hidden="true"
                  layoutId="discipline-line"
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 260, damping: 30 }
                  }
                  className="absolute inset-x-0 bottom-0 h-px bg-[#a3ff12] shadow-[0_0_12px_rgba(163,255,18,0.6)]"
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}