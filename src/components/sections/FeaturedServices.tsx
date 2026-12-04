"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Code2, Compass, Plug, Rocket } from "lucide-react";

const icons: LucideIcon[] = [Compass, Code2, Plug, Rocket];

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* Featured services as one path, first call to go-live. One card is always
   active (the first by default); hovering, focusing or tapping another
   makes it the active one and it stays that way. A rail above the cards
   fills up to the active step. */
export function FeaturedServices({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  const [active, setActive] = useState(0);
  const count = items.length;

  return (
    <div className="mt-12 lg:mt-16">
      {/* Progress rail: one segment per step, filled up to the active one */}
      <div aria-hidden="true" className="hidden gap-6 lg:flex">
        {items.map((f, i) => (
          <span key={f.title} className="relative h-px flex-1 overflow-hidden bg-line">
            <span
              className={`absolute inset-0 origin-left bg-brand transition-transform duration-500 ${ease} motion-reduce:transition-none ${
                i <= active ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: `${(i <= active ? i : count - i) * 60}ms` }}
            />
          </span>
        ))}
      </div>

      <ul className="grid gap-4 md:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:gap-6">
        {items.map((f, i) => {
          const Icon = icons[i % icons.length];
          const on = i === active;
          return (
            <li
              key={f.title}
              tabIndex={0}
              aria-current={on ? "step" : undefined}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`group relative flex cursor-default flex-col overflow-hidden rounded-3xl border p-6 outline-none transition-[background-color,border-color,color] duration-300 ${ease} focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none sm:p-8 ${
                on
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-sheet text-fg hover:border-brand/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-sm tabular-nums transition-colors duration-300 ${
                    on ? "text-white/70" : "text-fg-3"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                  <span className={on ? "text-white/40" : "text-fg-3/60"}>
                    {" "}/ {String(count).padStart(2, "0")}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-12 place-items-center rounded-full border transition-[background-color,border-color,color] duration-300 ${ease} ${
                    on
                      ? "border-white bg-white text-brand"
                      : "border-line text-fg-2 group-hover:border-brand/40 group-hover:text-brand dark:group-hover:text-brand-ink"
                  }`}
                >
                  <Icon size={20} strokeWidth={1.5} />
                </span>
              </div>

              {/* Title sits at the top under the number, text right below,
                  so every card's heading lines up across the row */}
              <div className="pt-10">
                <h3 className="text-2xl font-medium tracking-[-0.02em]">
                  {f.title}
                </h3>
                <p
                  className={`mt-3 text-[15px] leading-[24px] transition-colors duration-300 ${
                    on ? "text-white/80" : "text-fg-2"
                  }`}
                >
                  {f.text}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
