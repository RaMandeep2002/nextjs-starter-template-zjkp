"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqGroup } from "@/data/faqs";
import { focusRing } from "./home-ui";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Topic tabs over a list of question cards. One card open at a time;
   the + square turns into a dark × when its card is open. */
export function FaqAccordion({ groups }: { groups: FaqGroup[] }) {
  const reduce = useReducedMotion();
  const uid = useId();
  const [groupId, setGroupId] = useState("all");
  const [open, setOpen] = useState<string | null>(groups[0]?.faqs[0]?.q ?? null);

  const tabs = [{ id: "all", title: "All" }, ...groups];
  const visible =
    groupId === "all"
      ? groups.flatMap((g) => g.faqs)
      : (groups.find((g) => g.id === groupId)?.faqs ?? []);

  return (
    <div>
      {/* Topic filter */}
      <div
        role="group"
        aria-label="Filter questions by topic"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((t) => {
          const active = t.id === groupId;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => setGroupId(t.id)}
              className={`h-9 shrink-0 cursor-pointer rounded-full border px-4 text-sm transition-colors duration-150 ${focusRing} ${
                active
                  ? "border-fg bg-fg text-canvas"
                  : "border-line text-fg-2 hover:border-fg/30 hover:text-fg"
              }`}
            >
              {t.title}
            </button>
          );
        })}
      </div>

      <ul className="mt-6 space-y-3">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((faq, i) => {
            const isOpen = open === faq.q;
            const btnId = `${uid}-q-${i}`;
            const panelId = `${uid}-a-${i}`;
            return (
              <motion.li
                key={faq.q}
                layout={reduce ? false : "position"}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className={`rounded-[20px] border bg-white transition-[border-color,box-shadow] duration-300 dark:bg-sheet ${
                  isOpen
                    ? "border-fg/15 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)]"
                    : "border-line hover:border-fg/15"
                }`}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : faq.q)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-[20px] p-3.5 pl-4 text-left sm:gap-4 sm:p-5 sm:pl-6 ${focusRing}`}
                  >
                    <span className="flex-1 text-[15px] font-medium leading-snug text-fg sm:text-lg">
                      {faq.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid size-9 shrink-0 place-items-center rounded-xl border sm:size-10 transition-[background-color,border-color,color,box-shadow] duration-300 ${
                        isOpen
                          ? "border-transparent bg-fg text-canvas shadow-[0_6px_16px_-4px_rgba(0,0,0,0.35)]"
                          : "border-line bg-white text-fg shadow-[0_2px_6px_-2px_rgba(0,0,0,0.08)] dark:bg-raised"
                      }`}
                    >
                      <Plus
                        size={18}
                        strokeWidth={1.75}
                        className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-3.5 pb-3.5 sm:px-5 sm:pb-5">
                        <div className="border-t border-line pt-4">
                          <p className="rounded-xl bg-canvas px-3.5 py-3 text-[15px] leading-7 sm:px-4 sm:py-3.5 text-fg-2">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
