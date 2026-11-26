"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const TAIL = 12;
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

  // Follow-up tail: each dot eases toward the one in front of it, so the chain
  // trails behind the pointer and catches up when the mouse stops.
  const reduce = useReducedMotion();
  const tailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!enabled || reduce) return;

    const pts = Array.from({ length: TAIL }, () => ({ x: -100, y: -100 }));
    let raf = 0;

    const tick = () => {
      let moving = false;
      for (let i = 0; i < TAIL; i++) {
        const target = i === 0 ? { x: cursorX.get(), y: cursorY.get() } : pts[i - 1];
        const p = pts[i];
        const dx = target.x - p.x;
        const dy = target.y - p.y;
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) moving = true;
        p.x += dx * 0.42;
        p.y += dy * 0.42;
        const el = tailRefs.current[i];
        if (el) el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      raf = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", wake, { passive: true });

    return () => {
      window.removeEventListener("mousemove", wake);
      cancelAnimationFrame(raf);
    };
  }, [enabled, reduce, cursorX, cursorY]);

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
      {/* Follow-up tail: shrinks and fades towards the end */}
      {!reduce &&
        Array.from({ length: TAIL }, (_, i) => {
          const t = 1 - i / TAIL;
          return (
            <div
              key={i}
              ref={(el) => {
                tailRefs.current[i] = el;
              }}
              className="fixed left-0 top-0 rounded-full bg-blue-500 will-change-transform dark:bg-blue-400"
              style={{
                width: 2 + 7 * t,
                height: 2 + 7 * t,
                opacity: 0.45 * t,
                transform: "translate3d(-100px, -100px, 0)",
              }}
            />
          );
        })}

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
