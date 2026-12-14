"use client";

/* Homepage motion kit.
   Every effect plays once, animates only transform, opacity or clip-path,
   uses one easing curve, and is skipped for reduced-motion users. */

import {
  Children,
  isValidElement,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import { EASE } from "@/components/sections/home-ui";
import { useSplashReady } from "@/components/Motions";

const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/* ------------------------------------------------------------------
   Headline: words rise out of a mask, one after another.
   Children can mix plain strings with elements such as <Serif>;
   strings are split into words, elements rise as one piece.
------------------------------------------------------------------ */
const headingParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};

const word: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.7, ease: EASE } },
};

function Mask({ children }: { children: ReactNode }) {
  // The mask only clips while the word rises; once it has landed the clip
  // comes off, so effects that spill past the glyphs (the neon glow on
  // <Serif>) are not cut off.
  const [landed, setLanded] = useState(false);
  return (
    // pb/-mb keep descenders and the serif italic from being clipped
    <span
      className={`inline-block pb-[0.12em] -mb-[0.12em] align-top ${landed ? "" : "overflow-hidden"}`}
    >
      <motion.span
        variants={word}
        className="inline-block"
        onAnimationComplete={(def) => {
          if (def === "show") setLanded(true);
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function splitWords(children: ReactNode): ReactNode[] {
  const out: ReactNode[] = [];
  Children.forEach(children, (child, i) => {
    if (typeof child === "string") {
      child
        .split(/(\s+)/)
        .filter(Boolean)
        .forEach((part, j) => {
          out.push(
            /^\s+$/.test(part) ? " " : <Mask key={`${i}-${j}`}>{part}</Mask>,
          );
        });
    } else if (isValidElement(child)) {
      out.push(<Mask key={i}>{child}</Mask>);
    }
  });
  return out;
}

export function Heading({
  as = "h2",
  id,
  className,
  children,
  onLoad = false,
}: {
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  children: ReactNode;
  /** Play on page load (after the splash) instead of on scroll. */
  onLoad?: boolean;
}) {
  const reduce = useReducedMotion();
  const ready = useSplashReady();
  const Tag = as === "h1" ? motion.h1 : motion.h2;

  if (reduce) {
    const Plain = as;
    return (
      <Plain id={id} className={className}>
        {children}
      </Plain>
    );
  }

  const trigger = onLoad
    ? { animate: ready ? "show" : "hidden" }
    : { whileInView: "show", viewport: VIEWPORT };

  return (
    <Tag
      id={id}
      className={className}
      variants={headingParent}
      initial="hidden"
      {...trigger}
    >
      {splitWords(children)}
    </Tag>
  );
}

/* ------------------------------------------------------------------
   Stagger: children fade and rise 16px in turn as the group enters.
------------------------------------------------------------------ */
const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export function Stagger({
  as = "div",
  className,
  children,
}: {
  as?: "div" | "ul" | "ol" | "dl";
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={groupVariants}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </Comp>
  );
}

export function Item({
  as = "div",
  className,
  children,
}: {
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
}) {
  const Comp = motion[as];
  return (
    <Comp variants={itemVariants} className={className}>
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------
   Rise: one element fades and rises 16px when it enters.
------------------------------------------------------------------ */
export function Rise({
  className,
  children,
  delay = 0,
}: {
  className?: string;
  children: ReactNode;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   ClipReveal: a photo uncovers from the bottom edge up.
------------------------------------------------------------------ */
export function ClipReveal({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={VIEWPORT}
      transition={{ duration: 1, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   ScrollSettle: the element starts slightly smaller and tilted back,
   and settles flat as it scrolls toward the middle of the screen.
------------------------------------------------------------------ */
export function ScrollSettle({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.35"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);

  return (
    <div ref={ref} className={className} style={{ perspective: 1600 }}>
      <motion.div
        style={
          reduce ? undefined : { scale, rotateX, transformOrigin: "50% 0%" }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------
   SectionFlow: page sections ride in on the scroll.
   As a section's top travels from the bottom of the screen to about
   two-thirds of the way up, it rises, grows from 96% to full size and
   fades up. Tied to scroll position, so it reverses when you scroll
   back. Only transform and opacity change. Reduced motion: static.
------------------------------------------------------------------ */
/* Large, soft word behind a section: blurred, a few percent of the text
   colour, drifting slightly sideways as the section scrolls past. Purely
   decorative, so it is hidden from assistive tech and never takes clicks. */
export function Watermark({
  text,
  drift,
}: {
  text: string;
  drift?: MotionValue<string>;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
    >
      <motion.span
        style={drift ? { x: drift } : undefined}
        className="absolute inset-x-0 top-4 block whitespace-nowrap text-center text-[22vw] font-medium leading-[0.8] tracking-[-0.05em] text-fg/[0.045] blur-[3px] lg:top-8 lg:text-[16rem] dark:text-fg/[0.05]"
      >
        {text}
      </motion.span>
    </div>
  );
}

/* Light from above: while a section is on screen, a soft beam falls from
   its top edge, with a thin bright line where the light comes from. It
   fades out when the section leaves, so each section lights up as it
   arrives. */
export function TopLight({ target }: { target: RefObject<HTMLElement | null> }) {
  const lit = useInView(target, { amount: 0.3 });
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(720px,90%)] overflow-hidden"
    >
      <motion.span
        className="absolute inset-0 origin-top bg-[radial-gradient(ellipse_45%_75%_at_50%_0%,rgb(63_86_241/0.1),transparent_70%)] dark:bg-[radial-gradient(ellipse_45%_75%_at_50%_0%,rgb(122_140_255/0.16),transparent_70%)]"
        initial={false}
        animate={lit ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0.6 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <motion.span
        className="absolute inset-x-1/4 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(63_86_241/0.55),transparent)] dark:bg-[linear-gradient(90deg,transparent,rgb(122_140_255/0.7),transparent)]"
        initial={false}
        animate={lit ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.3 }}
        transition={{ duration: 0.9, ease: EASE }}
      />
    </div>
  );
}

export function SectionFlow({
  className,
  children,
  snap = false,
  spotlight = snap,
  watermark,
}: {
  className?: string;
  /** Catch the scroll here (see SmoothScroll). */
  snap?: boolean;
  /** Light the section from above while it's on screen. On by default for
      full sections (`snap`), off for thin strips like the marquees. */
  spotlight?: boolean;
  /** Big blurred word behind the section. */
  watermark?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.62"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [72, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.15, 1]);
  // Watermark drift over the whole time the section is on screen
  const { scrollYProgress: pass } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const drift = useTransform(pass, [0, 1], ["4%", "-4%"]);

  const cls = `relative isolate ${className ?? ""}`;

  if (reduce)
    return (
      <div className={cls} data-snap={snap || undefined}>
        {watermark && <Watermark text={watermark} />}
        {children}
      </div>
    );

  return (
    <motion.div
      ref={ref}
      className={cls}
      data-snap={snap || undefined}
      style={{ y, scale, opacity, transformOrigin: "50% 0%" }}
    >
      {spotlight && <TopLight target={ref} />}
      {watermark && <Watermark text={watermark} drift={drift} />}
      {children}
    </motion.div>
  );
}
