"use client";

/* Grid behind every page.
   Hairline squares sit along the left and right edges and fade out toward
   the middle, so content always sits on calm paper. A short pulse of
   line runs along some of the grid lines as the page scrolls: forward
   when you scroll down, back when you scroll up, still when you stop.
   Only stroke offsets change, inside one fixed SVG. The lines are plain
   strokes, no glow. Reduced motion shows the grid without them. */

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const WIDTH = 1440;
const HEIGHT = 900;
/* Divides both sides of the frame evenly, so the routes below land on grid
   lines on the left edge and when rotated onto the right. */
const CELL = 60;

const gridLines = [
  ...Array.from({ length: WIDTH / CELL + 1 }, (_, i) => `M${i * CELL} 0V${HEIGHT}`),
  ...Array.from({ length: HEIGHT / CELL + 1 }, (_, i) => `M0 ${i * CELL}H${WIDTH}`),
].join("");

type Route = {
  d: string;
  /** Full trips the pulse makes over the whole page scroll */
  speed: number;
  /** Starting offset so pulses are not in step */
  phase: number;
};

/* Paths the pulses follow on the left edge. Every point is a multiple of
   CELL and every bend is square, so each route stays on the grid. */
const routes: Route[] = [
  { d: "M0 120H120V180H180", speed: 3, phase: 0 },
  { d: "M0 240H120V420H240", speed: 2.5, phase: 0.35 },
  { d: "M120 0V60H240V240", speed: 2, phase: 0.6 },
  { d: "M0 540H180V720H360", speed: 3.5, phase: 0.15 },
  { d: "M60 900V780H240", speed: 2, phase: 0.8 },
  { d: "M0 360H60V480H180", speed: 4, phase: 0.5 },
  { d: "M300 0V60H420", speed: 2.5, phase: 0.9 },
];

/* Pulse length as a share of each route (pathLength is normalised to 1). */
const PULSE = 0.09;

function Current({ route, progress }: { route: Route; progress: MotionValue<number> }) {
  const offset = useTransform(
    progress,
    [0, 1],
    [route.phase, route.phase - route.speed * (1 + PULSE)],
  );
  // One short line followed by a gap longer than the route, so only one
  // line is ever on a route at a time.
  return (
    <motion.path
      d={route.d}
      pathLength={1}
      fill="none"
      stroke="var(--srg-brand)"
      strokeOpacity={0.7}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeDasharray={`${PULSE} 1`}
      style={{ strokeDashoffset: offset }}
    />
  );
}

function Pulses({ progress }: { progress: MotionValue<number> }) {
  return routes.map((r) => <Current key={r.d} route={r} progress={progress} />);
}

export function CircuitBackground() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 text-fg [mask-image:linear-gradient(to_right,black,transparent_28%,transparent_72%,black)]"
    >
      <svg
        className="size-full"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d={gridLines}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.054}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        {!reduce && (
          <g>
            <Pulses progress={scrollYProgress} />
            <g transform={`translate(${WIDTH} ${HEIGHT}) rotate(180)`}>
              <Pulses progress={scrollYProgress} />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
