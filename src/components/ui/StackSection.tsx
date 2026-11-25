"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

export default function StackSection({
  children,
  first = false,
  className = "",
}: {
  children: ReactNode;
  first?: boolean; // no rounded top / shadow for the very first section
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [top, setTop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Sections taller than the screen pin when their *bottom* reaches the
    // viewport bottom, so no content is ever cut off.
    const update = () => setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={reduce ? undefined : { top }}
      className={`${reduce ? "relative" : "sticky"} bg-white dark:bg-[#08101d] ${
        first
          ? ""
          : "rounded-t-[2rem] shadow-[0_-24px_48px_-24px_rgba(15,23,42,0.35)] dark:shadow-[0_-24px_48px_-24px_rgba(0,0,0,0.8)]"
      } ${className}`}
    >
      {children}
    </div>
  );
}