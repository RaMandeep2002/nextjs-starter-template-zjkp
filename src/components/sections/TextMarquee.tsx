"use client";

/* ---------- Types ---------- */
type Variant = "solid" | "outline";
type Direction = "left" | "right";

type TextMarqueeProps = {
  /** Items to scroll across the row */
  items?: string[];
  /** "left" or "right" */
  direction?: Direction;
  /** "solid" filled text or "outline" stroked text */
  variant?: Variant;
  /** Base duration in seconds (lower = faster) */
  speed?: number;
  /** Show the star separator between items */
  showStar?: boolean;
  /** Extra classes for the outer <section> */
  className?: string;
  /** Accessible label; falls back to a joined list of items */
  ariaLabel?: string;
};

const DEFAULT_ITEMS = ["Zoho", "Salesforce", "Web Development", "Custom Apps"];

/* Eight-point asterisk separator (spins slowly) */
function Star({
  className = "",
  size = "default",
}: {
  className?: string;
  size?: "default" | "sm" | "lg";
}) {
  const sizeClass =
    size === "sm"
      ? "size-5 sm:size-6 md:size-8"
      : size === "lg"
        ? "size-9 sm:size-12 md:size-14"
        : "size-7 sm:size-9 md:size-11";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${sizeClass} shrink-0 animate-[spin_12s_linear_infinite] text-[#3F56F1] motion-reduce:animate-none dark:text-[#a3ff12] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
    </svg>
  );
}

function Row({
  items,
  direction,
  variant,
  speed,
  showStar,
}: {
  items: string[];
  direction: Direction;
  variant: Variant;
  speed: number;
  showStar: boolean;
}) {
  /* One half is long enough to fill very wide screens. The track is the half
     repeated twice, so translating by -50% loops with no visible jump. */
  const half = [...items, ...items];
  const track = [...half, ...half];

  return (
    <div className="group/row flex overflow-hidden">
      <ul
        className={`flex w-max items-center group-hover/row:[animation-play-state:paused] ${
          direction === "left" ? "tm-left" : "tm-right"
        }`}
        style={{ animationDuration: `${speed}s` }}
      >
        {track.map((label, i) => (
          <li
            key={`${variant}-${label}-${i}`}
            aria-hidden={i >= items.length || variant === "outline" || undefined}
            className="group/item flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
          >
            <span
              className={`cursor-default select-none whitespace-nowrap text-5xl font-extrabold uppercase italic leading-none tracking-[-0.04em] transition-all duration-300 md:text-7xl lg:text-[5.5rem] ${
                variant === "solid"
                  ? "text-slate-950 group-hover/item:text-[#3F56F1] dark:text-white dark:group-hover/item:text-[#a3ff12]"
                  : "text-transparent [-webkit-text-stroke:1.5px_rgba(15,23,42,0.55)] group-hover/item:text-[#3F56F1] group-hover/item:[-webkit-text-stroke:1.5px_#3F56F1] dark:[-webkit-text-stroke:1.5px_rgba(255,255,255,0.5)] dark:group-hover/item:text-[#a3ff12] dark:group-hover/item:[-webkit-text-stroke:1.5px_#a3ff12]"
              }`}
            >
              {label}
            </span>
            {showStar && <Star />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TextMarquee({
  items = DEFAULT_ITEMS,
  direction = "right",
  variant = "outline",
  speed = 70,
  showStar = true,
  className = "",
  ariaLabel,
}: TextMarqueeProps) {
  const label = ariaLabel ?? `Our expertise: ${items.join(", ")}`;

  return (
    <section
      aria-label={label}
      className={`relative isolate w-full overflow-hidden border-y border-slate-200 bg-white py-14 dark:border-white/[0.06] dark:bg-[#070a14] sm:py-20 ${className}`}
    >
      {/* Infinite dot-grid pattern, faded toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(15,23,42,0.14)_1px,transparent_1.5px)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse_80%_90%_at_50%_50%,black,transparent)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.10)_1px,transparent_1.5px)]"
      />
      {/* Soft color glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/2 -z-10 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3F56F1]/10 blur-[100px] dark:bg-[#3F56F1]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/2 -z-10 h-64 w-96 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#a3ff12]/10 blur-[100px] dark:bg-[#a3ff12]/[0.07]"
      />

      {/* Rows, with a mask fade so the edges always match the background */}
      <div className="flex flex-col gap-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:gap-6">
        <Row
          items={items}
          direction={direction}
          variant={variant}
          speed={speed}
          showStar={showStar}
        />
      </div>

      <style jsx>{`
        @keyframes tm-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes tm-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        :global(.tm-left) {
          animation: tm-left linear infinite;
        }
        :global(.tm-right) {
          animation: tm-right linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          :global(.tm-left),
          :global(.tm-right) {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}