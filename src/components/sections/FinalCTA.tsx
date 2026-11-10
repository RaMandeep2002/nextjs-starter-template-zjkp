"use client";

import Link from "next/link";
import {
  useRef,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import { siteConfig } from "@/data/site-config";

const EASE = [0.22, 1, 0.36, 1] as const;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3ff12]";

const assurances = [
  "No commitment required",
  "Response within 24 hours",
  "Free first consultation",
];

/* ---- Variants ---- */
const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

/* Headline lines slide up from behind a mask */
const lineMask: Variants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, ease: EASE, delay: 0.1 + i * 0.12 },
  }),
};

export default function FinalCta() {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Spotlight follows the cursor
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 25, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 25, mass: 0.4 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${springX}px ${springY}px, rgba(163, 255, 18, 0.10), transparent 80%)`;

  function handleMouseMove(e: ReactMouseEvent<HTMLDivElement>) {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const safe = (v: Variants): Variants =>
    reduce ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : v;

  return (
    <section aria-labelledby="cta-heading" className="px-3 py-4 sm:px-5">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="group relative isolate min-h-[34rem] overflow-hidden rounded-[2rem] bg-[#0b1220] px-6 py-20 text-white sm:px-12 sm:py-28 lg:px-20 lg:py-36"
      >
        {/* Sparse dot grid: smaller, wider spaced, faded out, anchored left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.22]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1.5px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse at 15% 20%, black 0%, transparent 60%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 15% 20%, black 0%, transparent 60%)",
          }}
        />

        {/* Spotlight */}
        {!reduce && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
        )}

        {/* Breathing orbs */}
        <motion.div
          aria-hidden="true"
          animate={
            reduce
              ? undefined
              : { scale: [1, 1.15, 1], opacity: [0.3, 0.45, 0.3] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-24 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#3F56F1]/30 blur-[110px]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            reduce
              ? undefined
              : { scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }
          }
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="pointer-events-none absolute -bottom-40 -right-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#a3ff12]/20 blur-[110px]"
        />

        {/* Top highlight line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* ---------- Content ---------- */}
        <motion.div
          variants={safe(parent)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto max-w-[1500px]"
        >
          <div className="grid items-end gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
            {/* Left: headline */}
            <div>
              <motion.span
                variants={safe(fadeUp)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-[#a3ff12] backdrop-blur"
              >
                <span className="size-1.5 rounded-full bg-[#a3ff12]" />
                Let&apos;s make it happen
              </motion.span>

              <h2
                id="cta-heading"
                className="mt-8 text-5xl font-bold leading-[1.0] tracking-[-0.045em] sm:text-7xl lg:text-8xl"
              >
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    className="block"
                    variants={safe(lineMask)}
                    custom={0}
                  >
                    Have a good idea?
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-3">
                  <motion.span
                    className="block bg-gradient-to-r from-[#7f93ff] via-[#a3ff12] to-[#7f93ff] bg-clip-text text-transparent"
                    variants={safe(lineMask)}
                    custom={1}
                  >
                    Let&apos;s give it room to grow.
                  </motion.span>
                </span>
              </h2>
            </div>

            {/* Right: copy + actions */}
            <div>
              <motion.p
                variants={safe(fadeUp)}
                className="max-w-md text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                Tell us where you&apos;re headed. We&apos;ll help you find the
                clearest way forward, with architecture that scales with you.
              </motion.p>

              <motion.div
                variants={safe(fadeUp)}
                className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
              >
                <MagneticButton reduce={!!reduce}>
                  <Link
                    href="/contact"
                    className={`group/btn inline-flex h-14 items-center gap-3 rounded-full bg-[#a3ff12] py-1 pl-8 pr-1 text-sm font-bold text-black transition-colors hover:bg-[#b7ff45] ${focusRing}`}
                  >
                    Get a free consultation
                    <span className="flex size-12 items-center justify-center rounded-full bg-black text-[#a3ff12] transition-transform duration-300 group-hover/btn:rotate-45">
                      <ArrowUpRight size={18} />
                    </span>
                  </Link>
                </MagneticButton>

                {siteConfig.email && (
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className={`group/mail inline-flex items-center gap-2 rounded-md text-sm font-semibold text-slate-200 transition-colors hover:text-white ${focusRing}`}
                  >
                    <Mail size={16} className="text-[#a3ff12]" />
                    <span className="relative">
                      {siteConfig.email}
                      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#a3ff12] transition-transform duration-300 group-hover/mail:scale-x-100" />
                    </span>
                  </a>
                )}
              </motion.div>
            </div>
          </div>

          {/* Assurance strip */}
          <motion.ul
            variants={safe(fadeUp)}
            className="mt-16 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3 lg:mt-24"
          >
            {assurances.map((a) => (
              <li
                key={a}
                className="flex items-center gap-3 text-sm font-medium text-slate-300"
              >
                <span className="grid size-6 place-items-center rounded-full bg-[#a3ff12]/15 text-[#a3ff12]">
                  <Check size={14} strokeWidth={3} />
                </span>
                {a}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- Magnetic button wrapper ---------- */
function MagneticButton({
  children,
  reduce,
}: {
  children: ReactNode;
  reduce: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  function handleMove(e: ReactMouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.18);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.18);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}
