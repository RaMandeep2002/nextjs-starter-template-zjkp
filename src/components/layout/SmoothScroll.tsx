"use client";

import { useEffect, type ReactNode } from "react";
import Lenis, { type VirtualScrollData } from "lenis";

/* ------------------------------------------------------------------
   Section snap: elements marked data-snap catch the scroll.
   Once the wheel goes quiet, the page glides on to the next snap point
   if it is close enough. It only ever moves the way the visitor was
   scrolling, so it never pulls them back, and sections taller than the
   screen can still be read through. Desktop wheel and trackpad only;
   scroll-margin-top on a section shifts where it lands.
------------------------------------------------------------------ */
const SNAP_IDLE = 180; // ms without wheel input before snapping
const SNAP_REACH = 0.5; // how far it reaches, as a share of the screen
const SNAP_MEDIA = "(min-width: 1024px)";

/** Document position, ignoring transforms (sections move as they enter). */
function layoutTop(el: HTMLElement) {
  let top = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) {
    top += n.offsetTop;
  }
  return top;
}

function snapPoints(limit: number) {
  const vh = window.innerHeight;
  const points: number[] = [];
  document.querySelectorAll<HTMLElement>("[data-snap]").forEach((el) => {
    const top = layoutTop(el);
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    points.push(top - margin);
    // Taller than the screen: its last screenful is a resting point too
    if (el.offsetHeight > vh - margin) points.push(top + el.offsetHeight - vh);
  });
  return points.map((p) => Math.round(Math.min(Math.max(p, 0), limit)));
}

function attachSnap(lenis: Lenis) {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const snap = (direction: number) => {
    if (lenis.isStopped || !window.matchMedia(SNAP_MEDIA).matches) return;
    if (document.body.style.overflow === "hidden") return; // menu open

    const from = lenis.targetScroll; // where the glide would end
    const ahead = snapPoints(lenis.limit)
      .map((point) => ({ point, distance: (point - from) * direction }))
      .filter(({ distance }) => distance > 2 && distance <= window.innerHeight * SNAP_REACH)
      .sort((a, b) => a.distance - b.distance)[0];

    if (ahead) lenis.scrollTo(ahead.point, { lerp: 0.07 });
  };

  const onInput = ({ deltaX, deltaY, event }: VirtualScrollData) => {
    clearTimeout(timer);
    if (event.type !== "wheel" || (event as WheelEvent).ctrlKey) return;
    if (Math.abs(deltaX) >= Math.abs(deltaY)) return; // sideways, e.g. a carousel
    if ((event.target as Element | null)?.closest?.("[data-lenis-prevent]")) return;
    timer = setTimeout(() => snap(Math.sign(deltaY)), SNAP_IDLE);
  };

  const off = lenis.on("virtual-scroll", onInput);
  return () => {
    clearTimeout(timer);
    off();
  };
}

/* The live Lenis instance, so buttons elsewhere (Back to top) can glide
   through it. Plain window.scrollTo fights Lenis and lands in one jump. */
let current: Lenis | null = null;

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Glide back to the top of the page. The glide takes longer the further
    it has to go (about 1 to 2.2 seconds); instant for reduced motion. */
export function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!current || reduce) {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    return;
  }
  const distance = current.scroll;
  current.scrollTo(0, {
    duration: Math.min(2.2, Math.max(1, 0.8 + distance / 6000)),
    easing: easeInOutCubic,
    // A scroll or swipe during the glide takes back control
    lock: false,
    force: true,
  });
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Respect reduced-motion users; native scrolling is fastest anyway.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // autoRaf lets Lenis own its animation loop, and destroy() stops it.
    const lenis = new Lenis({
      // lerp instead of a fixed duration: each frame closes 7% of the gap to
      // the target, so the page glides and settles softly however fast or
      // slow the wheel is turned (lower = silkier, higher = snappier).
      lerp: 0.07,
      smoothWheel: true,
      // Slightly shorter wheel steps keep the glide controlled
      wheelMultiplier: 0.9,
      // Touch keeps native momentum (it already feels right on phones)
      syncTouch: false,
      // In-page #anchor links glide too, landing clear of the fixed navbar
      anchors: { offset: -96 },
      // Nested scrollers (menus, modals) scroll natively
      prevent: (node) => node.closest("[data-lenis-prevent]") !== null,
      autoRaf: true,
    });

    const detachSnap = attachSnap(lenis);
    current = lenis;

    return () => {
      detachSnap();
      if (current === lenis) current = null;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
