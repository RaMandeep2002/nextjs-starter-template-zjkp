"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { LifeBuoy, Plug, Search, SlidersHorizontal } from "lucide-react";
import { h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Item, Stagger } from "../ui/motion-kit";

/* Why SRG Digi World: how an engagement is run, in plain terms.
   Keep claims to what the team actually does; no superlatives. */
const reasons: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Discovery first",
    text: "We start by understanding your processes, data and goals, so every recommendation comes from how your business actually works.",
    icon: Search,
  },
  {
    title: "Tailored implementation",
    text: "We configure Zoho, Salesforce or custom software around your workflows, instead of asking your team to work around the tool.",
    icon: SlidersHorizontal,
  },
  {
    title: "Connected systems",
    text: "We integrate CRM, finance, support and your website, so information moves between teams without being re-entered.",
    icon: Plug,
  },
  {
    title: "Ongoing support",
    text: "After launch we stay available for training, fixes and improvements as your business and its processes change.",
    icon: LifeBuoy,
  },
];

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const easeCss = "cubic-bezier(0.22,1,0.36,1)";

/* A card that tilts in 3D toward the pointer, with a soft light that
   follows it. Mouse only; still for touch and reduced motion. Angles are
   written straight to CSS variables, so moving the pointer never
   re-renders React. */
function TiltCard({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0 to 1
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={className}
      style={{
        transform:
          "perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
        transition: `transform 400ms ${easeCss}, translate 500ms ${easeCss}, box-shadow 500ms ${easeCss}, border-color 500ms ${easeCss}`,
      }}
    >
      {children}
      {/* Light that follows the pointer across the surface */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden"
        style={{
          background:
            "radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.22), transparent 55%)",
        }}
      />
    </div>
  );
}

export default function WhySection() {
  return (
    <section
      aria-labelledby="why-heading"
      className={`border-t border-line ${sectionY}`}
    >
      <div className={wrap}>
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <Label>Why SRG Digi World</Label>
            <Heading id="why-heading" className={`mt-4 max-w-3xl ${h2}`}>
              Technology shaped around how you <Serif>work</Serif>
            </Heading>
          </div>
          <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
            One team from the first conversation to the improvements after
            launch, focused on solutions your people will use.
          </p>
        </div>

        {/* Same card treatment as the service pages' capabilities */}
        <Stagger
          as="ol"
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <Item as="li" key={r.title} className="flex">
                <TiltCard className="group relative isolate flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 will-change-transform hover:-translate-y-2 hover:border-transparent hover:shadow-[0_32px_60px_-28px_rgba(63,86,241,0.65)] motion-reduce:!transition-none motion-reduce:hover:translate-y-0 sm:p-8">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-brand opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 motion-reduce:transition-none"
                  >
                    {/* The two lights drift in from the corners */}
                    <span
                      className={`absolute -right-24 -top-24 size-48 rounded-full bg-sky-300/50 blur-3xl transition-[translate] duration-700 ${ease} group-hover:-translate-x-8 group-hover:translate-y-8 motion-reduce:transition-none`}
                    />
                    <span
                      className={`absolute -bottom-28 -left-20 size-56 rounded-full bg-indigo-900/60 blur-3xl transition-[translate] duration-700 ${ease} group-hover:translate-x-8 group-hover:-translate-y-8 motion-reduce:transition-none`}
                    />
                  </span>

                  <div className="flex items-center justify-between">
                    <span
                      className={`grid size-11 place-items-center rounded-2xl bg-raised text-fg transition-[background-color,color,rotate,scale] duration-500 ${ease} group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-white/15 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100`}
                    >
                      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-hover:text-white/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    className={`mt-10 text-xl font-medium leading-snug text-fg transition-[color,translate] duration-500 ${ease} group-hover:translate-x-1 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:translate-x-0`}
                  >
                    {r.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-fg-2 transition-colors duration-300 group-hover:text-white/85">
                    {r.text}
                  </p>

                  {/* A line that draws across the bottom edge */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber-300 transition-[scale] duration-700 ${ease} group-hover:scale-x-100 motion-reduce:transition-none`}
                  />
                </TiltCard>
              </Item>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
