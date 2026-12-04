"use client";

/**
 * Framer Motion helpers for the About page.
 * Save as: components/ui/Motion.tsx
 * Install:  npm i framer-motion
 *
 * The page itself stays a Server Component (it exports `metadata`),
 * so every animated piece lives here behind "use client".
 */
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------
   Splash gate: hero animations wait until the SplashScreen is done.
   SplashScreen sets window.__splashDone = true and dispatches
   "splash:done" when it starts fading out.
------------------------------------------------------------------ */
type SplashWindow = Window & { __splashDone?: boolean };

function subscribeSplash(onChange: () => void) {
  const w = window as SplashWindow;

  window.addEventListener("splash:done", onChange);

  // Safety net: if there is no splash on this route, don't keep the hero hidden
  const fallback = setTimeout(() => {
    w.__splashDone = true;
    onChange();
  }, 3200);

  return () => {
    window.removeEventListener("splash:done", onChange);
    clearTimeout(fallback);
  };
}

const getSplashSnapshot = () => Boolean((window as SplashWindow).__splashDone);

// On the server (and during hydration) the splash counts as "not done yet",
// so the hero starts hidden and there is no hydration mismatch.
const getSplashServerSnapshot = () => false;

/** True once the splash screen has finished (or after a 3.2s safety fallback). */
export function useSplashReady() {
  return useSyncExternalStore(
    subscribeSplash,
    getSplashSnapshot,
    getSplashServerSnapshot,
  );
}

/* ------------------------------------------------------------------
   1. Hero sequence: one orchestrated page-load moment.
   Wrap the hero text in <HeroStagger>, each piece in <HeroItem>.
------------------------------------------------------------------ */
// One short fade and rise, small stagger. No blur: animating filter is
// expensive and reads as an effect rather than an entrance.
const heroContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE },
  },
};

export function HeroStagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ready = useSplashReady();
  return (
    <motion.div
      variants={heroContainer}
      initial="hidden"
      animate={ready ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={heroItem} className={className}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   2. Hero images: clip-path reveal after splash + gentle scroll parallax.
------------------------------------------------------------------ */
export function ImageReveal({
  children,
  className,
  delay = 0,
  parallax = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Pixels of vertical travel while scrolling (try 40 to -40). */
  parallax?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const ready = useSplashReady();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);

  const hidden = { clipPath: "inset(100% 0 0 0 round 2rem)", opacity: 0 };
  const shown = { clipPath: "inset(0% 0 0 0 round 2rem)", opacity: 1 };

  return (
    <motion.div
      ref={ref}
      style={reduce || !parallax ? undefined : { y }}
      initial={hidden}
      animate={ready ? shown : hidden}
      transition={{
        duration: reduce ? 0 : 1,
        ease: EASE,
        delay: reduce ? 0 : delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   3. Floating badge (the 4.9/5 rating card). Pops in after splash,
   then bobs slowly.
------------------------------------------------------------------ */
export function Float({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const ready = useSplashReady();

  const hidden = { opacity: 0, scale: 0.8, rotate: -4 };
  const shown = reduce
    ? { opacity: 1, scale: 1, rotate: 0 }
    : { opacity: 1, scale: 1, rotate: 0, y: [0, -8, 0] };

  return (
    <motion.div
      className={className}
      initial={hidden}
      animate={ready ? shown : hidden}
      transition={{
        opacity: { duration: 0.6, delay: 0.5 + delay },
        scale: {
          type: "spring",
          stiffness: 180,
          damping: 14,
          delay: 0.5 + delay,
        },
        rotate: { duration: 0.6, delay: 0.5 + delay },
        y: {
          duration: 5,
          ease: "easeInOut",
          repeat: Infinity,
          delay: 1.2 + delay,
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   4. Count-up numbers: "10+", "250+", "98%", "4.9"
   Splits the value into prefix / number / suffix and animates the number
   once it scrolls into view.
------------------------------------------------------------------ */
export function CountUp({
  value,
  className,
  duration = 1.6,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();

  const match = value.match(/^(\D*)([\d.]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? parseFloat(match[2]) : 0;
  const suffix = match?.[3] ?? "";
  const decimals = match?.[2].includes(".") ? match[2].split(".")[1].length : 0;

  useEffect(() => {
    if (!inView || !match || !ref.current) return;
    if (reduce) {
      ref.current.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      return;
    }
    const controls = animate(0, target, {
      duration,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current)
          ref.current.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  // Render the final value on the server so there is no empty flash and
  // screen readers / no-JS users still get the real number.
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

/* ------------------------------------------------------------------
   5. Skill bar: fills from 0 to its value when scrolled into view.
------------------------------------------------------------------ */
export function AnimatedBar({
  value,
  className,
  delay = 0,
}: {
  value: number;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { width: 0 }}
      whileInView={{ width: `${value}%` }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.2, ease: EASE, delay }}
      style={reduce ? { width: `${value}%` } : undefined}
    />
  );
}

/* ------------------------------------------------------------------
   6. Stagger group for grids (stat bar, pillars, testimonials).
------------------------------------------------------------------ */
const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const childVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};

export function StaggerGroup({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "dl" | "ul" | "ol";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={groupVariants}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Comp = motion[as];
  return (
    <Comp variants={childVariants} className={className}>
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------
   7. Hover / tap lift for cards and buttons (user-triggered motion).
------------------------------------------------------------------ */
export function Lift({
  children,
  className,
  y = -6,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      whileHover={reduce ? undefined : { y }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   8. Scroll progress bar pinned to the top of the viewport.
------------------------------------------------------------------ */
export function ScrollProgress() {
  // Follows the scroll position directly: no spring lag or overshoot.
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-brand"
    />
  );
}

/* ------------------------------------------------------------------
   9. Slow drifting glow for the blurred background blobs.
------------------------------------------------------------------ */
export function DriftBlob({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      animate={reduce ? undefined : { x: [0, 30, -20, 0], y: [0, -25, 20, 0] }}
      transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
    />
  );
}
/* ------------------------------------------------------------------
   10. Slide in from a side when scrolled into view (alternating rows).
------------------------------------------------------------------ */
export function SlideIn({
  children,
  className,
  from = "left",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  from?: "left" | "right" | "up";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const offset =
    from === "left" ? { x: -70 } : from === "right" ? { x: 70 } : { y: 50 };
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   11. Scroll zoom: a photo eases from slightly zoomed in to rest while
   its frame passes through the viewport. Wrap the <Image fill> in it,
   inside an overflow-hidden frame.
------------------------------------------------------------------ */
export function ScrollZoom({
  children,
  className,
  from = 1.15,
}: {
  children: ReactNode;
  className?: string;
  from?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.6], [from, 1]);

  return (
    <motion.div
      ref={ref}
      style={reduce ? undefined : { scale }}
      className={`absolute inset-0 ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}
