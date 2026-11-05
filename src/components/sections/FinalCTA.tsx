"use client";

import Link from "next/link";
import { Container } from "../layout/layoutsection";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---- Variants ---- */
const lineMask: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)", y: 20 },
  show: (i: number) => ({
    clipPath: "inset(0% 0 0 0)",
    y: 0,
    transition: { duration: 0.9, ease: EASE, delay: 0.15 + i * 0.12 },
  }),
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

export default function FinalCta() {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Spotlight follows cursor
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth the raw mouse coords so spotlight glides instead of snaping
  const springX = useSpring(mouseX, { stiffness: 120, damping: 25, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 25, mass: 0.4 });

  // Spotlight radial gradient uses the smoothed cursor position
  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${springX}px ${springY}px, rgba(163, 255, 18, 0.12), transparent 80%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const safe = (v: Variants): Variants =>
    reduce ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : v;

  return (
    <section className="relative rounded-2xl bg-white py-20 dark:bg-[#08101d] sm:py-28">
      <Container>
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="group relative overflow-hidden rounded-[2.5rem] bg-[#0a0f1c] px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-24 lg:px-20"
        >
          {/* --- Dot Grid Pattern (unchanged) --- */}
          <div
            className="absolute inset-0 z-0 opacity-[0.60]"
            style={{
              pointerEvents: "none",
              backgroundImage:
                "radial-gradient(circle, rgba(255, 255, 255, 0.4) 1.5px, transparent 2px)",
              backgroundSize: "16px 16px",
              maskImage:
                "radial-gradient(ellipse at center, black 60%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 60%, transparent 100%)",
            }}
          />

          {/* --- Spotlight follows cursor (NEW) --- */}
          {!reduce && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: spotlight }}
            />
          )}

          {/* --- Glowing Orbs — breathing infinite loop --- */}
          <motion.div
            aria-hidden="true"
            animate={
              reduce
                ? {}
                : {
                    scale: [1, 1.15, 1],
                    opacity: [0.3, 0.45, 0.3],
                  }
            }
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-20 -top-20 h-100 w-100 rounded-full bg-blue-600/30 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70"
          />
          <motion.div
            aria-hidden="true"
            animate={
              reduce
                ? {}
                : {
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.35, 0.2],
                  }
            }
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
            className="pointer-events-none absolute -bottom-32 -right-20 h-100 w-100 rounded-full bg-[#a3ff12]/20 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70"
          />

          {/* Top highlight border (unchanged) */}
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />

          {/* --- Content --- */}
          <div className="relative z-10 mx-auto max-w-3xl">
            {/* Eyebrow */}
            <motion.p
              variants={safe(fadeUp)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="text-[#a3ff12]"
            >
              Let&apos;s make it happen
            </motion.p>

            {/* Headline — masked line-by-line reveal */}
            <h2 className="mt-6 font-display text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              <span className="block">
                <motion.span
                  className="block"
                  variants={safe(lineMask)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  custom={0}
                >
                  Have a good idea?
                </motion.span>
              </span>
              <span className="block">
                <motion.span
                  className="block bg-linear-to-r from-blue-400 via-[#a3ff12] to-blue-400 bg-clip-text text-transparent"
                  variants={safe(lineMask)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  custom={1}
                >
                  Let&apos;s give it room to grow.
                </motion.span>
              </span>
            </h2>

            {/* Body copy */}
            <motion.p
              variants={safe(fadeUp)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              Tell us where you&apos;re headed. We&apos;ll help you find the
              clearest way forward with architecture that scales with you.
            </motion.p>

            {/* CTA Button — magnetic + tilt */}
            <motion.div
              variants={safe(fadeUp)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <MagneticButton reduce={!!reduce}>
                <Link
                  href="/contact"
                  className="group/btn relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-blue-600 to-blue-800 px-8 text-sm font-bold text-white shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] active:translate-y-0"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get a free consultation
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </span>
                  <div className="absolute inset-0 z-0 bg-linear-to-r from-[#a3ff12] to-emerald-400 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Micro-copy */}
            <motion.p
              variants={safe(fadeUp)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.85 }}
              className="mt-8 text-xs font-medium text-slate-500"
            >
              No commitment required. Response within 24 hours.
            </motion.p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* ---------- Magnetic Button wrapper ---------- */
function MagneticButton({
  children,
  reduce,
}: {
  children: React.ReactNode;
  reduce: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    // Reduce strength — max movement ~10px
    x.set(dx * 0.18);
    y.set(dy * 0.18);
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
