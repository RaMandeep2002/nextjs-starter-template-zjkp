"use client";

/* Circuit traces behind every page.
   Hairline traces sit along the left and right edges and fade out toward
   the middle, so content always sits on calm paper. A short pulse of
   current runs along each trace as the page scrolls: forward when you
   scroll down, back when you scroll up, still when you stop.
   Only stroke offsets change, inside one fixed SVG. Reduced motion shows
   the traces without the current. */

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

type Trace = {
  d: string;
  /** End pad position */
  pad: [number, number];
  /** Full trips the pulse makes over the whole page scroll */
  speed: number;
  /** Starting offset so pulses are not in step */
  phase: number;
  /** Where the silkscreen label sits relative to the end pad */
  labelAt?: "above" | "below";
};

/* Silkscreen labels, one per trace (null = no label). Left edge carries
   Zoho, the right edge Salesforce, matching what we implement. */
const leftLabels = ["ZOHO CRM", "ZOHO ONE", "ZOHO CREATOR", "ZOHO BOOKS", null, "ZOHO ANALYTICS", null];
const rightLabels = ["SALES CLOUD", "SERVICE CLOUD", null, "MARKETING CLOUD", "REST API", null, "WEBHOOKS"];

/* Drawn for the left edge of a 1440 x 900 frame: straight runs with 45°
   bends, like PCB traces. The right edge reuses them rotated 180°. */
const traces: Trace[] = [
  { d: "M0 140 H120 L160 180 H300", pad: [300, 180], speed: 3, phase: 0 },
  { d: "M0 260 H80 L120 300 V420 L160 460 H260", pad: [260, 460], speed: 2.5, phase: 0.35 },
  { d: "M40 0 V60 L80 100 H200 L240 140 V220", pad: [240, 220], speed: 2, phase: 0.6, labelAt: "below" },
  { d: "M0 560 H140 L180 600 V700 L220 740 H340", pad: [340, 740], speed: 3.5, phase: 0.15 },
  { d: "M90 900 V820 L130 780 H220", pad: [220, 780], speed: 2, phase: 0.8 },
  { d: "M0 380 H40 L70 410 V520 L100 550 H180", pad: [180, 550], speed: 4, phase: 0.5 },
  { d: "M200 0 V40 L240 80 H360", pad: [360, 80], speed: 2.5, phase: 0.9 },
];

/* Pulse length as a share of each trace (pathLength is normalised to 1). */
const PULSE = 0.09;

function Current({ trace, progress }: { trace: Trace; progress: MotionValue<number> }) {
  const offset = useTransform(
    progress,
    [0, 1],
    [trace.phase, trace.phase - trace.speed * (1 + PULSE)],
  );
  return (
    <motion.path
      d={trace.d}
      pathLength={1}
      fill="none"
      stroke="var(--srg-brand)"
      strokeOpacity={0.75}
      strokeWidth={1.5}
      strokeLinecap="round"
      // One pulse followed by a gap longer than the trace, so only one
      // pulse is ever on a trace at a time.
      strokeDasharray={`${PULSE} 1`}
      style={{ strokeDashoffset: offset }}
    />
  );
}

function Side({
  progress,
  showCurrent,
  transform,
}: {
  progress: MotionValue<number>;
  showCurrent: boolean;
  transform?: string;
}) {
  return (
    <g transform={transform}>
      {traces.map((t) => (
        <g key={t.d}>
          <path
            d={t.d}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.09}
            strokeWidth={1}
          />
          <circle
            cx={t.pad[0]}
            cy={t.pad[1]}
            r={3}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.14}
          />
          {showCurrent && <Current trace={t} progress={progress} />}
        </g>
      ))}
    </g>
  );
}

/* Labels are drawn outside the rotated group so they stay upright.
   Left: text ends just before the pad, above the trace.
   Right: the pad is mirrored, so text starts just after it, below the trace. */
function Labels({ labels, mirrored }: { labels: (string | null)[]; mirrored?: boolean }) {
  return (
    <g
      className="font-mono"
      fill="currentColor"
      fillOpacity={0.4}
      fontSize={9}
      letterSpacing={1.2}
    >
      {traces.map((t, i) => {
        const text = labels[i];
        if (!text) return null;
        const [px, py] = mirrored ? [1440 - t.pad[0], 900 - t.pad[1]] : t.pad;
        if (t.labelAt === "below") {
          return (
            <text key={text} x={px} y={mirrored ? py - 12 : py + 18} textAnchor="middle">
              {text}
            </text>
          );
        }
        return (
          <text
            key={text}
            x={mirrored ? px + 8 : px - 8}
            y={mirrored ? py + 16 : py - 9}
            textAnchor={mirrored ? "start" : "end"}
          >
            {text}
          </text>
        );
      })}
    </g>
  );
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
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <Side progress={scrollYProgress} showCurrent={!reduce} />
        <Side
          progress={scrollYProgress}
          showCurrent={!reduce}
          transform="translate(1440 900) rotate(180)"
        />
        <Labels labels={leftLabels} />
        <Labels labels={rightLabels} mirrored />
      </svg>
    </div>
  );
}
