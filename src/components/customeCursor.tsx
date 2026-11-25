"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const FINE_POINTER = "(pointer: fine)";
const subscribePointer = (cb: () => void) => {
  const mq = window.matchMedia(FINE_POINTER);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getFinePointer = () => window.matchMedia(FINE_POINTER).matches;
const getFinePointerServer = () => false;

export function CustomCursor() {
  // Hydration-safe: server renders nothing, client enables only with a real mouse.
  // (The old render-time `window` check caused a hydration mismatch on touch devices.)
  const enabled = useSyncExternalStore(subscribePointer, getFinePointer, getFinePointerServer);
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth spring physics for the outer ring (trailing effect)
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!enabled) return;

    const show = (v: boolean) => {
      if (visibleRef.current !== v) {
        visibleRef.current = v;
        setIsVisible(v);
      }
    };
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      show(true);
    };
    const handleMouseLeave = () => show(false);

    window.addEventListener("mousemove", moveCursor, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-9999 overflow-hidden transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Outer ring */}
      <motion.div
        className="fixed left-0 top-0 h-10 w-10 rounded-full border-[1.5px] border-blue-400/50 dark:border-blue-400/30"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Inner dot (no spring, feels instant) */}
      <motion.div
        className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-blue-600"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </div>
  );
}
