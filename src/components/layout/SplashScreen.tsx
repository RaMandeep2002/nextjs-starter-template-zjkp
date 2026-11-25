"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const TITLE = "SRG Digi World";
const SHOW_MS = 1800; // when the exit starts
const REMOVE_MS = 2900; // when the splash leaves the DOM

const orbits = [
  { size: "size-28", color: "#3F56F1", duration: "3.2s", reverse: false },
  { size: "size-20", color: "#E42527", duration: "2.4s", reverse: true },
  { size: "size-12", color: "#a3ff12", duration: "1.8s", reverse: false },
];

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

export function SplashScreen() {
  // Server renders the splash; the client drops it if already seen this session.
  const seen = useSyncExternalStore(noopSubscribe, getSeen, getSeenServer);
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);
  // Progress is written straight to the DOM: no React re-render per frame.
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Already shown this session: skip entirely.
    if (getSeen()) return;

    // Lock scrolling while the splash is on screen
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    // Counter 0 -> 100 with ease-out, finishing as the exit begins
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / (SHOW_MS - 150), 1);
      const p = Math.round((1 - Math.pow(1 - t, 3)) * 100);
      if (counterRef.current) counterRef.current.textContent = String(p);
      if (barRef.current) barRef.current.style.transform = `scaleX(${p / 100})`;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const fadeTimer = setTimeout(() => {
      setIsFading(true);
      (window as Window & { __splashDone?: boolean }).__splashDone = true;
      window.dispatchEvent(new Event("splash:done"));
    }, SHOW_MS);

    const removeTimer = setTimeout(() => {
      setIsVisible(false);
      document.documentElement.style.overflow = prevOverflow;
    }, REMOVE_MS);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, []);

  if (seen || !isVisible) return null;

  const panel =
    "absolute inset-x-0 bg-[#f7f6f2] transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] dark:bg-[#0a0a0f]";

  return (
    <div
      role="status"
      aria-label="Loading SRG Digi World"
      className="splash-root fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Curtain: two halves that slide apart on exit */}
      <div
        className={`${panel} top-0 h-1/2 ${isFading ? "-translate-y-full" : ""}`}
      />
      <div
        className={`${panel} bottom-0 h-1/2 ${isFading ? "translate-y-full" : ""}`}
      />

      {/* Content layer */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${
          isFading ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Dot grid + glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 text-slate-900/15 dark:text-white/10"
          style={{
            backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(circle at center, #000 0%, transparent 65%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, #000 0%, transparent 65%)",
          }}
        />
        <div
          aria-hidden="true"
          className="splash-glow absolute h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#3F56F1] to-[#7c5cff] opacity-30 blur-[110px] dark:opacity-25"
        />

        {/* Corner brackets (match the hero) */}
        {[
          "left-6 top-6 border-l-2 border-t-2 rounded-tl-2xl",
          "right-6 top-6 border-r-2 border-t-2 rounded-tr-2xl",
          "bottom-6 left-6 border-b-2 border-l-2 rounded-bl-2xl",
          "bottom-6 right-6 border-b-2 border-r-2 rounded-br-2xl",
        ].map((c) => (
          <span
            key={c}
            aria-hidden="true"
            className={`splash-fade absolute size-8 border-[#3F56F1]/60 dark:border-[#a3ff12]/60 ${c}`}
          />
        ))}

        {/* Orbit mark */}
        <div className="relative grid size-28 place-items-center">
          {orbits.map((o) => (
            <div
              key={o.size}
              aria-hidden="true"
              className={`absolute ${o.size} rounded-full border border-slate-900/10 dark:border-white/15`}
            >
              <div
                className="splash-spin absolute inset-0"
                style={{
                  animationDuration: o.duration,
                  animationDirection: o.reverse ? "reverse" : "normal",
                }}
              >
                <span
                  className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full"
                  style={{
                    backgroundColor: o.color,
                    boxShadow: `0 0 12px ${o.color}`,
                  }}
                />
              </div>
            </div>
          ))}
          <span
            aria-hidden="true"
            className="splash-pulse size-3 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]"
          />
        </div>

        {/* Title: letter-by-letter blur reveal */}
        <h1
          aria-label={TITLE}
          className="mt-10 flex px-4 text-4xl font-bold tracking-tighter text-slate-900 dark:text-white sm:text-6xl md:text-7xl"
        >
          {TITLE.split("").map((ch, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="splash-letter inline-block"
              style={{ animationDelay: `${0.25 + i * 0.045}s` }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </h1>

        <p
          className="splash-fade mt-4 text-sm text-slate-500 dark:text-slate-400 sm:text-base"
          style={{ animationDelay: "1s" }}
        >
          Connecting your sales, support and finance.
        </p>

        {/* Counter + progress line */}
        <div className="absolute inset-x-10 bottom-10 sm:inset-x-16">
          <div className="flex items-end justify-between">
            <span
              aria-hidden="true"
              className="font-display text-5xl font-bold tabular-nums tracking-tighter text-slate-900 dark:text-white sm:text-7xl"
            >
              <span ref={counterRef}>0</span>
              <span className="text-[#3F56F1] dark:text-[#a3ff12]">%</span>
            </span>
          </div>
          <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
            <div
              ref={barRef}
              className="h-full origin-left rounded-full bg-gradient-to-r from-[#3F56F1] to-[#7c5cff] dark:from-[#a3ff12] dark:to-[#7c5cff]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes splashLetter {
          from { opacity: 0; transform: translateY(40px) rotate(6deg); filter: blur(12px); }
          to   { opacity: 1; transform: translateY(0) rotate(0); filter: blur(0); }
        }
        @keyframes splashFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes splashSpin { to { transform: rotate(360deg); } }
        @keyframes splashPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.8); opacity: 0.5; }
        }
        @keyframes splashGlow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        .splash-letter { opacity: 0; animation: splashLetter 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .splash-fade { opacity: 0; animation: splashFade 0.8s ease-out 0.3s forwards; }
        .splash-spin { animation: splashSpin 3s linear infinite; }
        .splash-pulse { animation: splashPulse 1.6s ease-in-out infinite; }
        .splash-glow { animation: splashGlow 4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .splash-letter, .splash-fade { animation: none; opacity: 1; }
          .splash-spin, .splash-pulse, .splash-glow { animation: none; }
        }
      `}</style>
    </div>
  );
}