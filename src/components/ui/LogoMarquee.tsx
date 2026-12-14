"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { focusRing } from "../sections/home-ui";

type MarqueeProps<T> = {
  items: T[];
  /** Render one item. `hidden` is true for the repeated copies, which should be aria-hidden. */
  renderItem: (item: T, index: number, hidden: boolean) => ReactNode;
  /** Auto-scroll speed in px per second. */
  speed?: number;
  /** Which way the strip drifts. */
  direction?: "left" | "right";
  /** How far one arrow click moves the strip, in px. */
  step?: number;
  /** Classes for the clipping viewport around the track (border, mask, ...). */
  viewportClassName?: string;
  /** Classes for the track itself (gap, padding, alignment). */
  trackClassName?: string;
};

/* One half of the track must be wider than the widest screen, or the strip
   runs out before it loops. Repeat the items until a half holds at least this
   many, then render that half twice. */
const MIN_ITEMS_PER_HALF = 12;

/* An infinite strip driven by requestAnimationFrame, so the arrows can push it
   forward or back and the auto-scroll carries on from there.
   Pauses on hover and focus; no auto-scroll for reduced motion. */
export function LogoMarquee<T>({
  items,
  renderItem,
  speed = 40,
  direction = "left",
  step = 260,
  viewportClassName = "",
  trackClassName = "",
}: MarqueeProps<T>) {
  const trackRef = useRef<HTMLUListElement>(null);
  const offset = useRef(0);
  const nudge = useRef(0);
  const paused = useRef(false);

  const half = Array.from({
    length: Math.ceil(MIN_ITEMS_PER_HALF / Math.max(1, items.length)),
  }).flatMap(() => items);
  const track = [...half, ...half];

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let halfWidth = el.scrollWidth / 2;
    const ro = new ResizeObserver(() => {
      halfWidth = el.scrollWidth / 2;
    });
    ro.observe(el);

    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      if (!paused.current && !reduce.matches) offset.current += (direction === "right" ? -speed : speed) * dt;

      // Ease the remaining arrow nudge in, a fraction per frame.
      if (nudge.current !== 0) {
        const d =
          Math.abs(nudge.current) < 0.5 ? nudge.current : nudge.current * Math.min(1, dt * 8);
        offset.current += d;
        nudge.current -= d;
      }

      if (halfWidth > 0) {
        offset.current = ((offset.current % halfWidth) + halfWidth) % halfWidth;
      }
      el.style.transform = `translate3d(${-offset.current}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [speed, direction]);

  const arrow = `group/arrow grid size-12 shrink-0 place-items-center rounded-full border border-line bg-sheet/80 text-fg shadow-sm backdrop-blur transition-[background-color,border-color,color,transform] duration-200 hover:border-fg hover:bg-fg hover:text-sheet active:scale-95 ${focusRing}`;

  return (
    <div
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className={`overflow-hidden ${viewportClassName}`}>
        {/* Wrapping the offset at half the track width lands exactly on the
            second copy, so the loop has no jump. */}
        <ul ref={trackRef} className={`flex w-max will-change-transform ${trackClassName}`}>
          {track.map((item, i) => renderItem(item, i, i >= items.length))}
        </ul>
      </div>

      {/* <div className="mt-8 flex justify-center gap-3">
        <button
          type="button"
          aria-label="Scroll back"
          className={arrow}
          onClick={() => (nudge.current -= step)}
        >
          <ArrowLeft
            size={18}
            strokeWidth={1.75}
            className="transition-transform duration-200 group-hover/arrow:-translate-x-0.5"
          />
        </button>
        <button
          type="button"
          aria-label="Scroll forward"
          className={arrow}
          onClick={() => (nudge.current += step)}
        >
          <ArrowRight
            size={18}
            strokeWidth={1.75}
            className="transition-transform duration-200 group-hover/arrow:translate-x-0.5"
          />
        </button>
      </div> */}
    </div>
  );
}
