"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Respect reduced-motion users; native scrolling is fastest anyway.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // autoRaf lets Lenis own its animation loop, and destroy() stops it.
    const lenis = new Lenis({
      // lerp instead of a fixed duration: each frame closes 7% of the gap to
      // the target, so the page glides and settles softly however fast or
      // slow the wheel is turned (lower = silkier, higher = snappier).
      lerp: 0.07,
      smoothWheel: true,
      // Slightly shorter wheel steps keep the glide controlled
      wheelMultiplier: 0.9,
      // Touch keeps native momentum (it already feels right on phones)
      syncTouch: false,
      // In-page #anchor links glide too, landing clear of the fixed navbar
      anchors: { offset: -96 },
      // Nested scrollers (menus, modals) scroll natively
      prevent: (node) => node.closest("[data-lenis-prevent]") !== null,
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, []);

  return <>{children}</>;
}
