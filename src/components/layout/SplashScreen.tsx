"use client";

import { useEffect, useState } from "react";

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Start fading out after 1.8 seconds
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
      (window as Window & { __splashDone?: boolean }).__splashDone = true;
      window.dispatchEvent(new Event("splash:done"));
    }, 1800);

    // Completely remove from DOM after fade completes (0.8s duration)
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f7f6f2] transition-opacity duration-700 ease-in-out dark:bg-[#0a0a0f] ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-30 dark:opacity-20">
        <div className="h-[400px] w-[400px] rounded-full bg-gradient-to-br from-[#3F56F1] to-[#7c5cff] blur-[100px]" />
      </div>

      {/* Text Animation Container */}
      {/* Text Animation Container */}
      <div className="relative flex flex-col items-center justify-center overflow-hidden px-4 text-center">
        <span className="animate-[slideUp_0.6s_ease-out_forwards] text-sm font-semibold uppercase tracking-[0.3em] text-[#7c5cff] dark:text-[#a3ff12] sm:text-base">
          Welcome To
        </span>
        <h1 className="animate-[slideUp_0.8s_ease-out_0.2s_forwards] mt-2 text-5xl font-bold tracking-tighter text-[#1a1a1a] opacity-0 dark:text-white sm:text-7xl md:text-8xl">
          SRG Digi World
        </h1>
      </div>

      {/* Subtle loading bar */}
      <div className="mt-8 h-[3px] w-48 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
        <div className="h-full w-full origin-left animate-[loadBar_1.5s_ease-in-out_forwards] bg-gradient-to-r from-[#3F56F1] to-[#7c5cff] dark:from-[#a3ff12] dark:to-[#7c5cff]" />
      </div>

      {/* Keyframes injected via a style tag (or add to globals.css) */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes loadBar {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
