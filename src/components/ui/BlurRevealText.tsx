// components/BlurRevealText.tsx
"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  text: string;
  /** start delay in seconds */
  delay?: number;
  /** per-letter stagger in seconds */
  stagger?: number;
  /** extra class for the wrapper */
  className?: string;
  /** as element, defaults to span */
  as?: "span" | "div";
};

export function BlurRevealText({
  text,
  delay = 0,
  stagger = 0.035,
  className = "",
  as = "span",
}: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.span;

  // Split on words so lines can wrap naturally, then letters
  const words = text.split(" ");

  if (reduce) {
    return <span className={className}>{text}</span>;
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      animate="show"
      aria-label={text}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((word, wi) => (
        <span
          key={`${word}-${wi}`}
          className="inline-block whitespace-nowrap"
          aria-hidden="true"
        >
          {Array.from(word).map((char, ci) => (
            <motion.span
              key={`${char}-${ci}`}
              className="inline-block will-change-[filter,transform,opacity]"
              variants={{
                hidden: {
                  opacity: 0,
                  filter: "blur(12px)",
                  y: "0.25em",
                },
                show: {
                  opacity: 1,
                  filter: "blur(0px)",
                  y: "0em",
                  transition: { duration: 0.55, ease: EASE },
                },
              }}
            >
              {char}
            </motion.span>
          ))}
          {wi < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </Tag>
  );
}