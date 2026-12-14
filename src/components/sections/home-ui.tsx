import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/* Shared homepage styles.
   Paper and graphite: the token ramp from globals.css (fg, fg-2, fg-3,
   line, canvas, sheet, raised) carries every surface; #3F56F1 (brand) is
   the one accent and only marks the primary action and focus.
   Headlines are large, 500 weight, tight; one word per headline is set in
   Instrument Serif italic. That serif word is the page's signature. */

export const EASE = [0.22, 1, 0.36, 1] as const;

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export const btnPrimary = `btn-swap inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-[15px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.98] ${focusRing}`;

export const btnSecondary = `btn-swap inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-[15px] font-medium text-fg transition-[background-color,transform] duration-150 hover:bg-raised active:scale-[0.98] ${focusRing}`;

/* Section rhythm: generous, editorial spacing that grows with the
   screen; one content width. */
export const sectionY = "py-24 md:py-32 lg:py-40";
export const wrap = "mx-auto w-full max-w-[1600px] px-6 lg:px-8";

export const h2 =
  "text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl lg:text-[3.75rem]";

/** The one serif italic word in a headline. */
export function Serif({
  children,
  tone = "text-brand dark:text-brand-ink",
  glow = false,
}: {
  children: ReactNode;
  /** Colour classes. Brand blue by default; pass "text-inherit" on dark or blue panels. */
  tone?: string;
  /** Neon glow and flicker. Off everywhere; kept only as an opt-in. */
  glow?: boolean;
}) {
  return (
    <span className={`${glow ? "neon-text " : ""}font-serif text-[1.08em] font-normal italic tracking-[-0.01em] ${tone}`}>
      {children}
    </span>
  );
}

/** The site's main call to action: a text pill with a separate amber arrow
    circle. On hover the circle slides from the right end to the left while
    padding carries the pill right, so the two swap places; the arrow inside
    swaps too. The width never changes (3.375rem = 48px circle + 6px gap).
    `tone="inverse"` puts a white pill on a brand-blue surface. */
export function SwapCta({
  href,
  children,
  tone = "brand",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "brand" | "inverse";
  className?: string;
}) {
  const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
  // bg-[#fff], not bg-white: globals.css turns bg-white navy in dark mode,
  // and this pill sits on brand blue in both themes
  const pill =
    tone === "inverse"
      ? "bg-[#fff] text-neutral-900 group-hover/cta:bg-neutral-100"
      : "bg-brand text-white group-hover/cta:bg-brand-hover";
  const ring =
    tone === "inverse"
      ? "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      : focusRing;
  return (
    <Link
      href={href}
      className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.375rem] transition-[padding] duration-500 ${ease} hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${ring} ${className}`}
    >
      <span
        className={`inline-flex h-12 items-center whitespace-nowrap rounded-full px-6 text-base font-medium transition-[background-color,transform] duration-150 group-active/cta:scale-[0.98] ${pill}`}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`absolute top-0 left-[calc(100%-3rem)] grid size-12 place-items-center overflow-hidden rounded-full bg-amber-300 text-neutral-900 transition-[left,background-color] duration-500 ${ease} group-hover/cta:left-0 group-hover/cta:bg-amber-400 group-focus-visible/cta:left-0 motion-reduce:transition-none`}
      >
        <ArrowUpRight
          size={18}
          strokeWidth={1.75}
          className={`transition-transform duration-300 ${ease} group-hover/cta:translate-x-6 group-hover/cta:-translate-y-6 motion-reduce:transition-none`}
        />
        <ArrowUpRight
          size={18}
          strokeWidth={1.75}
          className={`absolute -translate-x-6 translate-y-6 transition-transform duration-300 ${ease} group-hover/cta:translate-x-0 group-hover/cta:translate-y-0 motion-reduce:transition-none`}
        />
      </span>
    </Link>
  );
}

/** Section label: a brand dot, an optional mono index (the section's
    number on the home page) and the label in sentence case. */
export function Label({
  children,
  index,
}: {
  children: ReactNode;
  index?: string;
}) {
  return (
    <p className="flex items-center gap-3 text-sm font-medium text-fg-2">
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand dark:bg-brand-ink" />
      {index && (
        <span className="font-mono text-xs tabular-nums text-fg-3">{index}</span>
      )}
      <span>{children}</span>
    </p>
  );
}

/* Forms: one field style for every form on the site. */
export const inputBase =
  "block w-full rounded-[10px] border border-line bg-sheet px-4 py-3 text-[15px] text-fg placeholder:text-fg-3 transition-colors duration-150 hover:border-fg/20 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 aria-[invalid=true]:border-red-500 dark:aria-[invalid=true]:border-red-400";

export const fieldLabel = "text-sm font-medium text-fg";
