"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { focusRing } from "./home-ui";

export type MoreService = {
  title: string;
  description: string;
  points: string[];
  href: string;
  /** Background photo shown when the row is open. */
  image: string;
};

/**
 * Numbered service list where one row is always open: expanded, with its
 * photo behind it. The first row starts open so visitors see the effect
 * straight away; hovering, focusing or tapping another row opens that one.
 */
/* Rows rise in one after another the first time the list scrolls into view. */
const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function MoreServicesList({ services }: { services: MoreService[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <motion.ol
      className="mt-12 border-t border-line lg:mt-16"
      variants={listVariants}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {services.map((s, i) => (
        <motion.li
          key={s.title}
          variants={rowVariants}
          data-open={active === i}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onClick={() => setActive(i)}
          className="group/row relative isolate grid gap-4 overflow-hidden border-b border-line px-4 py-8 transition-[padding,border-radius,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[open=true]:rounded-3xl data-[open=true]:border-transparent data-[open=true]:py-14 motion-reduce:transition-none lg:grid-cols-[64px_1.1fr_1.4fr_1fr] lg:gap-8 lg:px-8 lg:py-10 lg:data-[open=true]:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-data-[open=true]/row:opacity-100 motion-reduce:transition-none"
          >
            <Image
              src={s.image}
              alt=""
              fill
              sizes="(min-width: 1600px) 1600px, 100vw"
              // The first photo is visible on load, so fetch it eagerly.
              loading={i === 0 ? "eager" : "lazy"}
              className="scale-110 object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]/row:scale-100 motion-reduce:transition-none"
            />
            {/* Scrim keeps the white text readable on any photo. */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/45" />
          </div>

          <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-data-[open=true]/row:text-white/70">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg transition-[color,font-size] duration-300 group-data-[open=true]/row:text-white lg:group-data-[open=true]/row:text-3xl">
            {s.title}
          </h3>
          <p className="text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-data-[open=true]/row:text-white/80">
            {s.description}
          </p>
          <div className="flex flex-col gap-4 lg:items-end">
            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {s.points.map((p) => (
                <li
                  key={p}
                  className="flex h-8 items-center rounded-full border border-line px-3 text-sm text-fg-2 transition-colors duration-300 group-data-[open=true]/row:border-white/30 group-data-[open=true]/row:bg-white/10 group-data-[open=true]/row:text-white"
                >
                  {p}
                </li>
              ))}
            </ul>
            <Link
              href={s.href}
              className={`group inline-flex items-center gap-2 rounded text-sm font-medium text-fg transition-colors duration-300 group-data-[open=true]/row:text-white ${focusRing}`}
            >
              Learn more
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="text-fg-3 transition-[color,transform] duration-300 group-hover:text-fg group-data-[open=true]/row:-translate-y-0.5 group-data-[open=true]/row:translate-x-0.5 group-data-[open=true]/row:text-white"
              />
            </Link>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
