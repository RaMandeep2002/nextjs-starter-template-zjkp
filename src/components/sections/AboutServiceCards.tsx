"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/Link";
import {
  ArrowUpRight,
  Blocks,
  Bot,
  Cloud,
  CodeXml,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { focusRing } from "./home-ui";
import { AppsMark, WebMark, type IconLike } from "@/components/ui/ServiceMarks";

/* The page is a server component, so the icon travels as a name and is
   looked up here. `logo` (a /public path) takes priority over `icon`. */
const icons = { globe: WebMark, code: AppsMark, bot: Bot } satisfies Record<
  string,
  IconLike
>;

/* Large faint line icons for the card backgrounds, as on the industry
   cards. Named here for the same reason as `icons`. */
const watermarks = {
  zoho: Blocks,
  salesforce: Cloud,
  globe: Globe,
  code: CodeXml,
  bot: Bot,
} satisfies Record<string, LucideIcon>;

export type AboutService = {
  title: string;
  text: string;
  href: string;
  logo?: string;
  icon?: keyof typeof icons;
  /** What the service covers, shown as chips. */
  tags?: string[];
  /** Large faint icon in the bottom-right corner. */
  watermark?: keyof typeof watermarks;
};

/* "What we do" cards on the About page.
   Bento layout: the first two (the platforms) run wide across the top, the
   rest share the row below; on two columns an odd last card spans the row.
   One card is always open (brand blue, white text) so visitors see at once
   that the cards are interactive. The first starts open; the open state
   follows the pointer or keyboard focus and stays on the last card reached. */
export function AboutServiceCards({ services }: { services: AboutService[] }) {
  const [active, setActive] = useState(0);

  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
      {services.map((s, i) => {
        const open = active === i;
        const wide = i < 2;
        const Icon = s.icon ? icons[s.icon] : null;
        const Watermark = s.watermark ? watermarks[s.watermark] : null;
        return (
          <li
            key={s.title}
            className={`${wide ? "lg:col-span-3" : "lg:col-span-2"} sm:[&:last-child:nth-child(odd)]:col-span-2`}
          >
            <Link
              href={s.href}
              data-open={open}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border bg-sheet p-6 transition-colors duration-300 sm:p-8 ${
                wide ? "lg:p-10" : ""
              } ${open ? "border-transparent" : "border-line"} ${focusRing}`}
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

              {/* Large faint icon in the corner; turns white when the card
                  is open and tilts on hover */}
              {Watermark && (
                <Watermark
                  aria-hidden="true"
                  size={wide ? 184 : 148}
                  strokeWidth={1}
                  className="pointer-events-none absolute -bottom-10 -right-10 -z-10 text-fg opacity-[0.05] transition-[rotate,scale,opacity,color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 group-hover:scale-110 group-data-[open=true]:text-white group-data-[open=true]:opacity-15 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100"
                />
              )}

              {/* Mark (logo on a white tile, or a line icon) + number */}
              <div className="flex items-start justify-between gap-4">
                {s.logo ? (
                  <span className="flex h-14 items-center rounded-2xl border border-line bg-white px-4 transition-colors duration-300 group-data-[open=true]:border-transparent dark:border-transparent">
                    <Image
                      src={s.logo}
                      alt=""
                      width={96}
                      height={36}
                      className="h-7 w-auto object-contain"
                    />
                  </span>
                ) : (
                  Icon && (
                    <span className="grid size-14 place-items-center rounded-2xl border border-line bg-white text-brand transition-colors duration-300 group-data-[open=true]:border-transparent group-data-[open=true]:bg-white/15 group-data-[open=true]:text-white dark:border-transparent">
                      <Icon size={32} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  )
                )}
                <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-data-[open=true]:text-white/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3
                className={`mt-10 font-medium tracking-[-0.02em] text-fg transition-colors duration-300 group-data-[open=true]:text-white ${
                  wide ? "text-2xl lg:text-[2rem] lg:leading-tight" : "text-2xl"
                }`}
              >
                {s.title}
              </h3>
              <p
                className={`mt-3 text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-data-[open=true]:text-white/85 ${
                  wide ? "max-w-lg lg:text-base lg:leading-[26px]" : ""
                }`}
              >
                {s.text}
              </p>

              {s.tags && s.tags.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line px-3 py-1 text-[13px] text-fg-2 transition-colors duration-300 group-data-[open=true]:border-white/25 group-data-[open=true]:text-white/85"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-fg transition-colors duration-300 group-data-[open=true]:text-white">
                Learn more
                <span className="sr-only"> about {s.title}</span>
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
