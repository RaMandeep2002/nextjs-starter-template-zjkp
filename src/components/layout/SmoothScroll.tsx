"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Respect users who prefer reduced motion: keep native scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      // `lerp` = how much of the remaining distance is covered each frame.
      // Lower = smoother, floatier, more inertia. (0.1 is the Lenis default.)
      // Note: don't set `duration`/`easing` together with `lerp`; duration wins.
      lerp: 0.075,
      wheelMultiplier: 0.9, // slightly calmer mouse-wheel steps
      smoothWheel: true,
      syncTouch: false, // keep native momentum on phones/tablets
      anchors: true, // smooth-scroll to #hash links
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId); // the old version never stopped this loop
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}