"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

/* ---------------- Tuning ---------------- */
/** Number of dots in the trail. */
const TAIL = 12;
/** How far each trail dot closes the gap per 60fps frame (0–1). Lower = longer trail. */
const TAIL_FOLLOW = 0.38;
/** Outer ring spring: lower stiffness / higher mass = floatier. */
const RING_SPRING = { stiffness: 420, damping: 32, mass: 0.55 };
/** Ring stretch: px/s of travel that gives full stretch, and how much. */
const STRETCH_SPEED = 2400;
const STRETCH_MAX = 0.45;
/** Ring scale per state. */
const RING_SCALE = { idle: 1, hover: 1.7, press: 0.75 };

/** Elements the ring reacts to. */
const INTERACTIVE =
  'a, button, [role="button"], input, select, textarea, label, summary, [data-cursor="hover"]';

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
  const enabled = useSyncExternalStore(
    subscribePointer,
    getFinePointer,
    getFinePointerServer,
  );
  const reduce = useReducedMotion();

  const [isVisible, setIsVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const visibleRef = useRef(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Outer ring trails the pointer on a spring.
  const ringX = useSpring(cursorX, RING_SPRING);
  const ringY = useSpring(cursorY, RING_SPRING);

  // Squash and stretch: the ring points along its direction of travel and
  // stretches with speed, then settles back to a circle when it stops.
  const velX = useVelocity(ringX);
  const velY = useVelocity(ringY);
  const speed = useTransform<number, number>([velX, velY], ([vx, vy]) =>
    Math.min(Math.hypot(vx, vy) / STRETCH_SPEED, 1),
  );
  const angle = useTransform<number, number>([velX, velY], ([vx, vy]) =>
    Math.hypot(vx, vy) < 20 ? 0 : (Math.atan2(vy, vx) * 180) / Math.PI,
  );
  const stretchX = useTransform(speed, (s) => 1 + s * STRETCH_MAX);
  const stretchY = useTransform(speed, (s) => 1 - s * STRETCH_MAX * 0.55);

  // Trail: each dot eases toward the one ahead of it.
  const tailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!enabled || reduce) return;

    const pts = Array.from({ length: TAIL }, () => ({ x: -100, y: -100 }));
    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      // Frame-rate independent easing: same feel on 60Hz and 120Hz screens.
      const dt = last ? Math.min(now - last, 64) : 16.67;
      last = now;
      const k = 1 - Math.pow(1 - TAIL_FOLLOW, dt / 16.67);

      let moving = false;
      for (let i = 0; i < TAIL; i++) {
        const target =
          i === 0 ? { x: cursorX.get(), y: cursorY.get() } : pts[i - 1];
        const p = pts[i];
        const dx = target.x - p.x;
        const dy = target.y - p.y;
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) moving = true;
        p.x += dx * k;
        p.y += dy * k;
        const el = tailRefs.current[i];
        if (el)
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      if (moving) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        last = 0;
      }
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
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      show(true);
    };
    const onOver = (e: PointerEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      setHovering(!!el?.closest(INTERACTIVE));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      show(false);
      setPressed(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  const ringScale = pressed
    ? RING_SCALE.press
    : hovering
      ? RING_SCALE.hover
      : RING_SCALE.idle;
  const stateSpring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 500, damping: 28, mass: 0.6 };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-9999 overflow-hidden transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Trail: shrinks and fades towards the end; hidden over links and buttons */}
      {!reduce && (
        <div
          className={`transition-opacity duration-200 ${hovering ? "opacity-0" : "opacity-100"}`}
        >
          {Array.from({ length: TAIL }, (_, i) => {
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
        </div>
      )}

      {/* Outer ring: position (spring) > state scale > direction > stretch */}
      <motion.div
        className="fixed left-0 top-0"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div animate={{ scale: ringScale }} transition={stateSpring}>
          <motion.div style={{ rotate: reduce ? 0 : angle }}>
            <motion.div
              className={`size-10 rounded-full border-[1.5px] transition-colors duration-200 ${
                hovering
                  ? "border-blue-500/70 bg-blue-500/10 dark:border-blue-400/60 dark:bg-blue-400/10"
                  : "border-blue-400/50 bg-transparent dark:border-blue-400/30"
              }`}
              style={{
                scaleX: reduce ? 1 : stretchX,
                scaleY: reduce ? 1 : stretchY,
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Inner dot: no spring, sits exactly on the pointer. Shrinks away over
          links so the ring reads as the focus, and pops on click. */}
      <motion.div
        className="fixed left-0 top-0"
        style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          className="size-2.5 rounded-full bg-blue-600"
          animate={{ scale: pressed ? 1.5 : hovering ? 0.4 : 1 }}
          transition={stateSpring}
        />
      </motion.div>
    </div>
  );
}
