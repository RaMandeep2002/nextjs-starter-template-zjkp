"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type Ref } from "react";

const TITLE = "SRG Digi World";
const SHOW_MS = 1800; // when the split starts
const REMOVE_MS = 2900; // when the splash leaves the DOM

/**
 * Inline script for <head>: runs before first paint. If the splash was
 * already shown in this browser session, mark <html data-splash="seen">
 * (CSS hides the splash instantly, no flash) and tell the hero it can
 * animate straight away.
 */
export const splashSessionScript = `try{if(sessionStorage.getItem("srg-splash")){document.documentElement.dataset.splash="seen";window.__splashDone=true}else{sessionStorage.setItem("srg-splash","1")}}catch(e){}`;

const noopSubscribe = () => () => {};
const getSeen = () => document.documentElement.dataset.splash === "seen";
const getSeenServer = () => false;

/**
 * One full-screen copy of the splash content. It is rendered twice, once in
 * each half of the curtain, so the title is cut along the seam and each half
 * leaves with its own panel.
 */
function SplashContent({
  half,
  counterRef,
}: {
  half: "top" | "bottom";
  counterRef?: Ref<HTMLSpanElement>;
}) {
  return (
    <div
      aria-hidden={half === "bottom" ? true : undefined}
      className={`absolute inset-x-0 h-dvh ${half === "top" ? "top-0" : "bottom-0"}`}
    >
      {/* Title, centered on the seam */}
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center px-6">
        {/* A paragraph, not a heading: the splash sits on every page, and
            each page's own title must stay its only h1. */}
        <p
          className="flex overflow-hidden pb-[0.12em] pt-[0.04em] font-display text-[clamp(2.5rem,8vw,6rem)] font-medium leading-none tracking-[-0.03em] text-fg"
        >
          {TITLE.split("").map((ch, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="splash-letter inline-block"
              style={{ animationDelay: `${0.15 + i * 0.03}s` }}
            >
              {ch === " " ? " " : ch}
            </span>
          ))}
          {half === "top" && <span className="sr-only">{TITLE}</span>}
        </p>
      </div>

      {/* Tagline, below the seam */}
      <p
        className="splash-fade absolute inset-x-0 top-[calc(50%+clamp(2.5rem,6vw,4.5rem))] px-6 text-center text-sm leading-5 text-fg-2 sm:text-base sm:leading-6"
        style={{ animationDelay: "0.7s" }}
      >
        Connecting your sales, support and finance
      </p>

      {/* Progress counter */}
      <span className="absolute bottom-6 right-6 font-mono text-xs leading-4 tabular-nums text-fg-3 sm:bottom-8 sm:right-8">
        <span ref={counterRef}>0</span>%
      </span>
    </div>
  );
}

export function SplashScreen() {
  // Server renders the splash; the client drops it if already seen this session.
  const seen = useSyncExternalStore(noopSubscribe, getSeen, getSeenServer);
  const [isVisible, setIsVisible] = useState(true);
  const [isSplitting, setIsSplitting] = useState(false);
  // Progress is written straight to the DOM: no React re-render per frame.
  const counterRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Already shown this session: skip entirely.
    if (getSeen()) return;

    // Lock scrolling while the splash is on screen
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    // Counter 0 -> 100 with ease-out, finishing just before the split
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / (SHOW_MS - 150), 1);
      const p = Math.round((1 - Math.pow(1 - t, 3)) * 100);
      if (counterRef.current) counterRef.current.textContent = String(p);
      if (lineRef.current) lineRef.current.style.transform = `scaleX(${p / 100})`;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const splitTimer = setTimeout(() => {
      setIsSplitting(true);
      (window as Window & { __splashDone?: boolean }).__splashDone = true;
      window.dispatchEvent(new Event("splash:done"));
    }, SHOW_MS);

    const removeTimer = setTimeout(() => {
      setIsVisible(false);
      document.documentElement.style.overflow = prevOverflow;
    }, REMOVE_MS);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(splitTimer);
      clearTimeout(removeTimer);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, []);

  if (seen || !isVisible) return null;

  const panel =
    "splash-panel absolute inset-x-0 h-1/2 overflow-hidden bg-canvas transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)]";

  return (
    <div
      role="status"
      aria-label="Loading SRG Digi World"
      className={`splash-root fixed inset-0 z-[9999] overflow-hidden ${
        isSplitting ? "is-splitting pointer-events-none" : ""
      }`}
    >
      {/* Top half */}
      <div className={`${panel} top-0 ${isSplitting ? "-translate-y-full" : ""}`}>
        <SplashContent half="top" />
      </div>

      {/* Bottom half */}
      <div className={`${panel} bottom-0 ${isSplitting ? "translate-y-full" : ""}`}>
        <SplashContent half="bottom" counterRef={counterRef} />
      </div>

      {/* The cut: progress draws across the seam, then the halves part along it */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 transition-opacity duration-150 ${
          isSplitting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          ref={lineRef}
          className="h-full origin-left bg-brand"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <style>{`
        @keyframes splashLetter {
          from { transform: translateY(105%); }
          to   { transform: translateY(0); }
        }
        @keyframes splashFade {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .splash-letter { transform: translateY(105%); animation: splashLetter 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .splash-fade { opacity: 0; animation: splashFade 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .splash-letter, .splash-fade { animation: none; transform: none; opacity: 1; }
          .splash-panel { transition: none; transform: none !important; }
          .splash-root { transition: opacity 0.3s ease-out; }
          .splash-root.is-splitting { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
