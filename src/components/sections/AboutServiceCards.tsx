"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { focusRing } from "./home-ui";

export type AboutService = { title: string; text: string; href: string };

/* "What we do" cards on the About page.
   One card is always open (brand blue, white text) so visitors see at once
   that the cards are interactive. The first starts open; the open state
   follows the pointer or keyboard focus and stays on the last card reached. */
export function AboutServiceCards({ services }: { services: AboutService[] }) {
  const [active, setActive] = useState(0);

  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:gap-6 xl:grid-cols-4">
      {services.map((s, i) => {
        const open = active === i;
        return (
          <li key={s.title}>
            <Link
              href={s.href}
              data-open={open}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border bg-sheet p-8 transition-colors duration-300 ${
                open ? "border-transparent" : "border-line"
              } ${focusRing}`}
            >
              {/* Open colour: brand blue with soft blurred light */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-brand opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]:opacity-100 motion-reduce:transition-none"
              >
                <span className="absolute -right-16 -top-16 size-48 rounded-full bg-sky-300/50 blur-3xl" />
                <span className="absolute -bottom-20 -left-12 size-56 rounded-full bg-indigo-900/60 blur-3xl" />
                <span className="absolute bottom-6 right-4 size-24 rounded-full bg-white/20 blur-2xl" />
              </span>

              <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-data-[open=true]:text-white/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-12 text-2xl font-medium tracking-[-0.02em] text-fg transition-colors duration-300 group-data-[open=true]:text-white">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-data-[open=true]:text-white/85">
                {s.text}
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors duration-300 group-data-[open=true]:text-white">
                Learn more
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-fg-3 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-data-[open=true]:text-white motion-reduce:transition-none"
                />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
