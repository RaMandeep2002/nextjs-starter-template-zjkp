"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
/* The one accent marks progress through the steps. */
const ACCENT = "var(--srg-brand)";

/* Each step lights up in turn, then the rail fills toward the next one.
   Plays once when the list scrolls into view. */
const STEP = 0.3; // seconds between steps

const nodeFill: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * STEP, duration: 0.3, ease: EASE },
  }),
};

const railX: Variants = {
  hidden: { scaleX: 0 },
  show: (i: number) => ({
    scaleX: 1,
    transition: { delay: i * STEP + 0.15, duration: STEP, ease: EASE },
  }),
};

const railY: Variants = {
  hidden: { scaleY: 0 },
  show: (i: number) => ({
    scaleY: 1,
    transition: { delay: i * STEP + 0.15, duration: STEP, ease: EASE },
  }),
};

const card: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * STEP, duration: 0.4, ease: EASE },
  }),
};

export function ProcessSteps({
  steps,
}: {
  steps: { title: string; text: string }[];
}) {
  const reduce = useReducedMotion();
  const n = steps.length;

  return (
    <motion.ol
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      style={{ "--steps": n } as CSSProperties}
      className="grid gap-4 xl:gap-6 xl:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]"
    >
      {steps.map((step, i) => {
        const last = i === n - 1;
        return (
          <li
            key={`${step.title}-${i}`}
            className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 xl:flex xl:flex-col"
          >
            {/* Rail to the next step: down on small screens, across on xl */}
            {!last && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-4 left-[19px] top-12 w-0.5 overflow-hidden rounded-full bg-line xl:hidden"
                >
                  <motion.span
                    custom={i}
                    variants={railY}
                    className="block size-full origin-top"
                    style={{ backgroundColor: ACCENT }}
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -right-6 left-12 top-[19px] hidden h-0.5 overflow-hidden rounded-full bg-line xl:block"
                >
                  <motion.span
                    custom={i}
                    variants={railX}
                    className="block size-full origin-left"
                    style={{ backgroundColor: ACCENT }}
                  />
                </span>
              </>
            )}

            {/* Node: neutral ring underneath, accent fill on top */}
            <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-line bg-sheet font-mono text-sm tabular-nums text-fg-3">
              {String(i + 1).padStart(2, "0")}
              <motion.span
                aria-hidden="true"
                custom={i}
                variants={nodeFill}
                className="absolute inset-[-1px] grid place-items-center rounded-full font-mono text-sm font-medium tabular-nums text-white"
                style={{ backgroundColor: ACCENT }}
              >
                {String(i + 1).padStart(2, "0")}
              </motion.span>
            </span>

            {/* Card */}
            <motion.div
              custom={i}
              variants={card}
              className="rounded-2xl border border-line bg-sheet p-5 transition-colors duration-200 hover:border-blue-900 sm:p-6 xl:mt-6 xl:flex-1 xl:p-7"
            >
              <p className="font-mono text-xs text-fg-3">
                Step {String(i + 1).padStart(2, "0")}
                <span className="text-fg-3/60"> / {String(n).padStart(2, "0")}</span>
              </p>
              <h3 className="mt-3 text-lg font-medium leading-snug text-fg">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-fg-2">{step.text}</p>
            </motion.div>
          </li>
        );
      })}
    </motion.ol>
  );
}
