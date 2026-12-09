"use client";

import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* Four (or however many) identical step cards, in the same style as the
   site's other card rows (Why us, industries, mission): number tile, a
   progress bar showing how far through the process the step is, title and
   text. On hover a card fills brand blue, lifts and draws an amber line.
   Cards rise in one after another when the list scrolls into view, and each
   card's progress bar fills as it lands. Arrows between cards from xl up. */
const STEP = 0.15; // seconds between cards

const card: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * STEP, duration: 0.6, ease: EASE },
  }),
};

const bar: Variants = {
  hidden: { scaleX: 0 },
  show: (i: number) => ({
    scaleX: 1,
    transition: { delay: i * STEP + 0.35, duration: 0.6, ease: EASE },
  }),
};

export function ProcessSteps({
  steps,
}: {
  steps: { title: string; text: string }[];
}) {
  const reduce = useReducedMotion();
  const n = steps.length;
  const pad = (k: number) => String(k).padStart(2, "0");

  return (
    <motion.ol
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      style={{ "--steps": n } as CSSProperties}
      className="grid gap-4 sm:grid-cols-2 xl:gap-6 xl:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]"
    >
      {steps.map((step, i) => {
        const last = i === n - 1;
        return (
          <motion.li
            key={`${step.title}-${i}`}
            custom={i}
            variants={card}
            className="relative flex"
          >
            <div
              className={`group relative isolate flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 transition-[border-color,translate,box-shadow] duration-500 ${ease} hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_28px_56px_-28px_rgba(63,86,241,0.6)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8`}
            >
              {/* Hover fill: brand blue with two soft lights */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 -z-10 bg-brand opacity-0 transition-opacity duration-500 ${ease} group-hover:opacity-100 motion-reduce:transition-none`}
              >
                <span
                  className={`absolute -right-24 -top-24 size-48 rounded-full bg-sky-300/50 blur-3xl transition-[translate] duration-700 ${ease} group-hover:-translate-x-8 group-hover:translate-y-8 motion-reduce:transition-none`}
                />
                <span
                  className={`absolute -bottom-28 -left-20 size-56 rounded-full bg-indigo-900/60 blur-3xl transition-[translate] duration-700 ${ease} group-hover:translate-x-8 group-hover:-translate-y-8 motion-reduce:transition-none`}
                />
              </span>

              {/* Number tile + "Step 01 / 04" */}
              <div className="flex items-center justify-between gap-4">
                <span
                  aria-hidden="true"
                  className={`grid size-12 place-items-center rounded-2xl bg-brand font-mono text-sm font-medium tabular-nums text-white transition-[background-color,color,rotate,scale] duration-500 ${ease} group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-white group-hover:text-brand motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100`}
                >
                  {pad(i + 1)}
                </span>
                <span className="font-mono text-xs tabular-nums text-fg-3 transition-colors duration-300 group-hover:text-white/70">
                  Step {pad(i + 1)} / {pad(n)}
                </span>
              </div>

              {/* Progress through the process: this step and the ones
                  before it are filled */}
              <div aria-hidden="true" className="mt-6 flex gap-1.5">
                {steps.map((_, k) => (
                  <span
                    key={k}
                    className="h-1 flex-1 overflow-hidden rounded-full bg-line transition-colors duration-300 group-hover:bg-white/20"
                  >
                    {k <= i && (
                      <motion.span
                        custom={i}
                        variants={bar}
                        className="block size-full origin-left bg-brand transition-colors duration-300 group-hover:bg-white"
                      />
                    )}
                  </span>
                ))}
              </div>

              <h3
                className={`mt-10 text-xl font-medium leading-snug tracking-[-0.01em] text-fg transition-[color,translate] duration-500 ${ease} group-hover:translate-x-1 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 lg:text-2xl`}
              >
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-hover:text-white/85">
                {step.text}
              </p>

              {/* Amber line that draws along the bottom edge */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber-300 transition-[scale] duration-700 ${ease} group-hover:scale-x-100 motion-reduce:transition-none`}
              />
            </div>

            {/* Arrow to the next step, centred in the gap (xl, one row) */}
            {!last && (
              <span
                aria-hidden="true"
                className="absolute -right-[2rem] top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-canvas text-brand shadow-sm xl:grid dark:text-brand-ink"
              >
                <ArrowRight size={16} strokeWidth={2} />
              </span>
            )}
          </motion.li>
        );
      })}
    </motion.ol>
  );
}
