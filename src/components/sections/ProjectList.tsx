"use client";

import { useState } from "react";
import Link from "@/components/ui/Link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE, focusRing } from "@/components/sections/home-ui";
import {
  categoryColor,
  exampleProjects,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", ...projectCategories];

const categoryDot = categoryColor;

const countFor = (f: Filter) =>
  f === "All"
    ? exampleProjects.length
    : exampleProjects.filter((p) => p.category === f).length;

/* Per-step delay for the hover "current": each step lights up in turn, so it
   reads as data moving through the system. Kept in one place so the pills and
   the connectors stay in step. */
const STEP_MS = 90;

/* Project cards with a platform filter. Each card shows the path a record
   takes; on hover a blue current runs along that path. */
export function ProjectList() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduce = useReducedMotion();
  const shown = exampleProjects.filter(
    (p) => filter === "All" || p.category === filter,
  );

  return (
    <>
      <div
        role="group"
        aria-label="Filter examples by platform"
        className="mt-10 inline-flex flex-wrap gap-1 rounded-full border border-line p-1"
      >
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`flex h-10 cursor-pointer items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors duration-150 ${focusRing} ${
                active
                  ? "bg-brand text-white"
                  : "text-fg-2 hover:bg-raised hover:text-fg"
              }`}
            >
              {f !== "All" && (
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full ${active ? "ring-2 ring-white/60" : ""}`}
                  style={{ backgroundColor: categoryDot[f] }}
                />
              )}
              {f}
              <span
                className={`font-mono text-xs tabular-nums ${
                  active ? "text-white/70" : "text-fg-3"
                }`}
              >
                {countFor(f)}
              </span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        {shown.length} examples shown
      </p>

      <motion.ul
        layout={!reduce}
        className="mt-8 grid gap-4 md:grid-cols-2 lg:gap-6"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => {
            const index = exampleProjects.indexOf(p) + 1;
            return (
              <motion.li
                key={p.slug}
                layout={reduce ? false : "position"}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <Link
                  href={`/case-studies/${p.slug}`}
                  className={`group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_28px_56px_-30px_rgba(63,86,241,0.55)] focus-visible:border-brand/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 ${focusRing}`}
                >
                  {/* Blue light rising from the top edge on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-[radial-gradient(80%_100%_at_50%_0%,rgba(63,86,241,0.16),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-[radial-gradient(80%_100%_at_50%_0%,rgba(99,120,255,0.28),transparent_70%)]"
                  />
                  {/* Hairline of light along the top edge */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-brand to-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                  />

                  {/* Category, number, arrow */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas/60 px-3 py-1 text-sm text-fg-2">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: categoryDot[p.category] }}
                      />
                      {p.category}
                      <span className="text-fg-3">· Example</span>
                    </span>
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-hover:text-brand dark:group-hover:text-brand-ink"
                      >
                        {String(index).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid size-10 place-items-center rounded-full border border-line text-fg-2 transition-[background-color,border-color,color] duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white motion-reduce:transition-none"
                      >
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.75}
                          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                        />
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-8 text-balance text-2xl font-medium leading-tight tracking-[-0.02em] text-fg">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-fg-2">
                    {p.summary}
                  </p>

                  {/* The path a record takes. On hover a blue current runs
                      through it: each step lights up in turn and the
                      connectors fill from left to right. */}
                  <div className="mt-auto pt-8">
                    <p className="text-xs font-medium text-fg-3">How it connects</p>
                    <ol className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-sm">
                      {p.flow.map((s, i) => (
                        <li key={`${s.name}-${i}`} className="flex items-center gap-1.5">
                          <span
                            title={s.does}
                            className="rounded-full border border-line bg-raised px-3 py-1 text-fg transition-[background-color,border-color,color] duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white group-focus-visible:border-brand group-focus-visible:bg-brand group-focus-visible:text-white motion-reduce:transition-none"
                            style={{ transitionDelay: `${i * 2 * STEP_MS}ms` }}
                          >
                            {s.name}
                          </span>
                          {i < p.flow.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="relative h-px w-4 overflow-hidden bg-line"
                            >
                              <span
                                className="absolute inset-0 origin-left scale-x-0 bg-brand transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                                style={{ transitionDelay: `${(i * 2 + 1) * STEP_MS}ms` }}
                              />
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
