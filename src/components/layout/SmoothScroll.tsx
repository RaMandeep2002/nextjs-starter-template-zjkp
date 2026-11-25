"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Respect reduced-motion users; native scrolling is fastest anyway.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // autoRaf lets Lenis own its animation loop, and destroy() stops it.
    // (The old manual requestAnimationFrame loop kept running after unmount.)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, []);

  return <>{children}</>;
}
