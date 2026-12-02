"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

/* A cursor arrow with a name pill, like a collaborator on a canvas.
   Decorative, so it is hidden from screen readers and ignores the pointer.
   `face` is the way the arrow points; the pill trails behind it.
   `drift` lets it float slowly; reduced motion keeps it still. */
export type CursorFace = "up-left" | "up-right" | "down-right" | "down-left";

/* The icon points up-left; the others are quarter turns of it. Arrows facing
   right sit after the pill, so the pill is always behind the tip. */
const faces: Record<CursorFace, { row: string; arrow: string }> = {
  "up-left": { row: "", arrow: "-translate-y-2" },
  "up-right": { row: "flex-row-reverse", arrow: "-translate-y-2 rotate-90" },
  "down-right": { row: "flex-row-reverse", arrow: "translate-y-2 rotate-180" },
  "down-left": { row: "", arrow: "translate-y-2 -rotate-90" },
};

export function CursorTag({
  label,
  className = "",
  face = "up-left",
  drift,
}: {
  label: string;
  className?: string;
  face?: CursorFace;
  drift?: {
    /** How far it wanders, in px */
    x: number;
    y: number;
    /** Seconds for one full loop */
    duration: number;
  };
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none flex items-center gap-1.5 ${faces[face].row} ${className}`}
      animate={
        drift && !reduce ? { x: [0, drift.x, 0], y: [0, drift.y, 0] } : undefined
      }
      transition={
        drift
          ? { duration: drift.duration, ease: "easeInOut", repeat: Infinity }
          : undefined
      }
    >
      <MousePointer2 size={16} className={`shrink-0 fill-brand text-brand ${faces[face].arrow}`} />
      <span className="whitespace-nowrap rounded-full border border-line bg-canvas px-3 py-1 text-sm text-fg-2">
        {label}
      </span>
    </motion.span>
  );
}
