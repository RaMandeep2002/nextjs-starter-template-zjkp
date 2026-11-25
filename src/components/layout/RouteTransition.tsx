"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

// Same curve as the splash curtain
const SWIPE = [0.76, 0, 0.24, 1] as const;

/**
 * A swipe on client-side route changes: two stacked panels cover the new
 * page and slide off to the left like a slide in a carousel. The canvas
 * panel leaves first and the brand panel trails it, so a blue edge sweeps
 * across before the page is revealed.
 * Skipped on first load (the splash covers that) and for reduced motion.
 * Sits under the navbar (z-50) so the nav stays put.
 */
export function RouteTransition() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  // Count navigations. Updating state during render (instead of in an effect)
  // means the cover is in place in the same paint as the new page.
  const [prevPath, setPrevPath] = useState(pathname);
  const [count, setCount] = useState(0);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setCount((c) => c + 1);
  }

  if (count === 0 || reduce) return null;

  return (
    <div
      key={count}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] overflow-hidden"
    >
      {/* Trailing brand panel: the blue edge of the swipe */}
      <motion.div
        className="absolute inset-0 bg-brand"
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ duration: 0.6, ease: SWIPE, delay: 0.12 }}
      />
      {/* Leading canvas panel */}
      <motion.div
        className="absolute inset-0 bg-canvas"
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ duration: 0.6, ease: SWIPE }}
      />
    </div>
  );
}
