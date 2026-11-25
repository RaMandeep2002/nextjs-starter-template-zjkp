"use client";

/* A small, quiet strip of words that scrolls between homepage sections.
   One slow linear loop, pauses on hover, static for reduced motion.
   Every other item is set in the serif italic, the page's signature. */

type TextMarqueeProps = {
  items?: string[];
  direction?: "left" | "right";
  /** Seconds for one full loop (higher = slower) */
  speed?: number;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS = ["Zoho", "Salesforce", "Web development", "Custom apps"];

export default function TextMarquee({
  items = DEFAULT_ITEMS,
  direction = "left",
  speed = 60,
  ariaLabel,
  className = "",
}: TextMarqueeProps) {
  /* Repeat until one half comfortably fills a wide screen, then render the
     half twice so translating by -50% loops without a jump. */
  const half = Array.from({ length: Math.max(2, Math.ceil(12 / items.length)) }).flatMap(
    () => items,
  );
  const track = [...half, ...half];

  return (
    <section
      aria-label={ariaLabel ?? items.join(", ")}
      className={`group/marquee overflow-hidden border-t border-line py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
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
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            <span
              className={`whitespace-nowrap text-2xl leading-none text-fg-2 sm:text-[2rem] ${
                (i % half.length) % 2 === 1
                  ? "font-serif text-[1.08em] italic"
                  : "font-medium tracking-[-0.02em]"
              }`}
            >
              {label}
            </span>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-fg-3" />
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
