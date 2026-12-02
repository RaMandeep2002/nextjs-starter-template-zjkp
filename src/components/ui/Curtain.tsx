"use client";

import { motion, type Variants } from "framer-motion";
import { EASE } from "@/components/sections/home-ui";

/* Two plain panels that cover their (relative, overflow-hidden) parent and
   slide apart like a gate once it scrolls into view. Plays once; hidden for
   reduced motion. */
type Panel = { to: "-100%" | "100%"; delay: number };

const panel: Variants = {
  closed: { x: "0%" },
  open: ({ to, delay }: Panel) => ({
    x: to,
    transition: { duration: 0.9, ease: EASE, delay },
  }),
};

export function Curtain({ delay = 0 }: { delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 motion-reduce:hidden"
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.6 }}
    >
      {/* 1px overlap so no gap shows at the seam while closed */}
      <motion.span
        variants={panel}
        custom={{ to: "-100%", delay }}
        className="absolute inset-y-0 left-0 w-[calc(50%+1px)] bg-raised"
      />
      <motion.span
        variants={panel}
        custom={{ to: "100%", delay }}
        className="absolute inset-y-0 right-0 w-[calc(50%+1px)] bg-raised"
      />
    </motion.span>
  );
}
