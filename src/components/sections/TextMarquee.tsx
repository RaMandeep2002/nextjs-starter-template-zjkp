"use client";

import Image from "next/image";
import { AppsMark, WebMark, type IconLike } from "@/components/ui/ServiceMarks";

/* A strip of what we work on, scrolling between homepage sections.
   Each item carries its mark on a white chip: the platform's own logo, or
   our own drawn mark in brand blue for our build work.
   Items are joined by a small connector
   (node, wire, node), since connecting systems is the job. One slow linear
   loop; it pauses on hover and the hovered item lights up. Static for
   reduced motion. */

type TextMarqueeProps = {
  items?: string[];
  direction?: "left" | "right";
  /** Seconds for one full loop (higher = slower) */
  speed?: number;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS = ["Zoho", "Salesforce", "Web development", "Custom apps"];

/* Marks for known labels. Anything else shows text only. */
const logos: Record<string, string> = {
  Zoho: "/assets/img/zoho.svg",
  Salesforce: "/assets/img/salesforce-original.svg",
};
const marks: Record<string, IconLike> = {
  "Web development": WebMark,
  "Custom apps": AppsMark,
};

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* White chip in light and dark mode alike, so logos and marks match. */
const chip = `flex h-14 items-center rounded-2xl border border-black/5 bg-white shadow-[0_6px_20px_-6px_rgba(15,23,42,0.25)] ring-1 ring-black/5 transition-[transform,box-shadow] duration-300 ${ease} group-hover/item:-translate-y-0.5 group-hover/item:shadow-[0_10px_28px_-8px_rgba(15,23,42,0.35)] sm:h-16`;

function Mark({ label }: { label: string }) {
  const logo = logos[label];
  const Drawn = marks[label];
  if (logo) {
    return (
      <span className={`${chip} px-4 sm:px-5`}>
        <Image
          src={logo}
          alt=""
          width={96}
          height={36}
          className="h-7 w-auto sm:h-9"
        />
      </span>
    );
  }
  if (Drawn) {
    return (
      <span className={`${chip} w-14 justify-center sm:w-16`}>
        <Drawn className="size-11 text-brand sm:size-12" />
      </span>
    );
  }
  return null;
}

export default function TextMarquee({
  items = DEFAULT_ITEMS,
  direction = "left",
  speed = 60,
  ariaLabel,
  className = "",
}: TextMarqueeProps) {
  /* Repeat until one half comfortably fills a wide screen, then render the
     half twice so translating by -50% loops without a jump. */
  const half = Array.from({
    length: Math.max(2, Math.ceil(12 / items.length)),
  }).flatMap(() => items);
  const track = [...half, ...half];

  return (
    <section
      aria-label={ariaLabel ?? items.join(", ")}
      className={`group/marquee overflow-hidden border-y border-line py-8 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] lg:py-10 ${className}`}
    >
      <ul
        className={`marquee-strip flex w-max items-center group-hover/marquee:[animation-play-state:paused] ${
          direction === "right" ? "marquee-strip-right" : ""
        }`}
        style={{ animationDuration: `${speed}s` }}
      >
        {track.map((label, i) => (
          <li
            key={`${label}-${i}`}
            aria-hidden={i >= items.length || undefined}
            className="group/item flex shrink-0 items-center"
          >
            <span className="flex items-center gap-4">
              <Mark label={label} />
              <span
                className={`whitespace-nowrap text-[1.75rem] font-medium leading-none tracking-[-0.02em] text-fg transition-colors duration-300 ${ease} group-hover/item:text-brand sm:text-[2.25rem] dark:group-hover/item:text-brand-ink`}
              >
                {label}
              </span>
            </span>

            {/* Connector to the next item: node, wire, node. The wire
                fills with brand blue from the hovered item. */}
            <span aria-hidden="true" className="mx-6 flex items-center sm:mx-8">
              <span className="size-1.5 rounded-full border border-fg-3/60" />
              <span className="relative h-px w-10 overflow-hidden bg-line sm:w-14">
                <span
                  className={`absolute inset-0 origin-left scale-x-0 bg-brand transition-transform duration-500 ${ease} group-hover/item:scale-x-100 motion-reduce:transition-none`}
                />
              </span>
              <span className="size-1.5 rounded-full border border-fg-3/60" />
            </span>
          </li>
        ))}
      </ul>

      <style jsx global>{`
        @keyframes marquee-strip {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .marquee-strip {
          animation: marquee-strip linear infinite;
        }
        .marquee-strip-right {
          animation-direction: reverse;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-strip {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
