import type { ReactNode } from "react";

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

/* Section rhythm: 96 on mobile, 128 on desktop; one content width. */
export const sectionY = "py-20 lg:py-28";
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

/** Quiet section label: sentence case, secondary text, no pill. */
export function Label({ children }: { children: ReactNode }) {
  return <p className="text-sm font-medium text-fg-2">{children}</p>;
}

/* Forms: one field style for every form on the site. */
export const inputBase =
  "block w-full rounded-[10px] border border-line bg-sheet px-4 py-3 text-[15px] text-fg placeholder:text-fg-3 transition-colors duration-150 hover:border-fg/20 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 aria-[invalid=true]:border-red-500 dark:aria-[invalid=true]:border-red-400";

export const fieldLabel = "text-sm font-medium text-fg";
