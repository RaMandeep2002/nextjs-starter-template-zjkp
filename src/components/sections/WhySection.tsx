"use client";

import { useRef, useState } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading } from "../ui/motion-kit";

/* Why SRG Digi World: how an engagement is run, in plain terms.
   Keep claims to what the team actually does; no superlatives. */
const reasons: { title: string; text: string }[] = [
  {
    title: "Discovery first",
    text: "We start by understanding your processes, data and goals, so every recommendation comes from how your business actually works.",
  },
  {
    title: "Tailored implementation",
    text: "We configure Zoho, Salesforce or custom software around your workflows, instead of asking your team to work around the tool.",
  },
  {
    title: "Connected systems",
    text: "We integrate CRM, finance, support and your website, so information moves between teams without being re-entered.",
  },
  {
    title: "Ongoing support",
    text: "After launch we stay available for training, fixes and improvements as your business and its processes change.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/* One step. The current one is at full strength; the rest are muted. */
function Reason({
  index,
  title,
  text,
  current,
}: {
  index: number;
  title: string;
  text: string;
  current: boolean;
}) {
  return (
    <li
      className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 border-t border-line py-10 first:border-t-0 first:pt-0 sm:grid-cols-[64px_minmax(0,1fr)] lg:py-14"
    >
      <span
        className={`pt-2 font-mono text-sm tabular-nums transition-colors duration-300 ${
          current ? "text-brand dark:text-brand-ink" : "text-fg-3"
        }`}
      >
        {pad(index + 1)}
      </span>
      <div>
        <h3
          className={`text-[1.75rem] font-medium leading-[1.15] tracking-[-0.02em] transition-colors duration-300 sm:text-[2.25rem] lg:text-[2.75rem] ${
            current ? "text-fg" : "text-fg-3"
          }`}
        >
          {title}
        </h3>
        <p className="mt-4 max-w-xl text-lg leading-[30px] text-fg-2">
          {text}
        </p>
      </div>
    </li>
  );
}

export default function WhySection({ index }: { index?: string } = {}) {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);
  /* The current step follows how far the list has passed the middle of
     the screen. Read from the scroll position, so a fast scroll or a jump
     can never leave a stale step lit. */
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 0.55", "end 0.55"],
  });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setCurrent(Math.min(reasons.length - 1, Math.max(0, Math.floor(p * reasons.length))));
  });

  return (
    <section
      aria-labelledby="why-heading"
      // The page's one dark band: `dark` switches every colour token inside
      // it to the dark palette, in light and dark mode alike
      className={`dark bg-[#0b1030] text-fg ${sectionY}`}
    >
      <div
        className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24`}
      >
        {/* Stays in view while the steps scroll past */}
        <div className="lg:sticky lg:top-36 lg:self-start">
          <Label index={index}>Why SRG Digi World</Label>
          <Heading id="why-heading" className={`mt-4 max-w-xl ${h2}`}>
            Technology shaped around how you <Serif>work</Serif>
          </Heading>
          <p className="mt-6 max-w-md text-lg leading-[30px] text-fg-2">
            One team from the first conversation to the improvements after
            launch, focused on solutions your people will use.
          </p>

          {/* Where the reader is in the list */}
          <div aria-hidden="true" className="mt-12 hidden items-center gap-4 lg:flex">
            <span className="font-mono text-sm tabular-nums text-fg">
              {pad(current + 1)}
            </span>
            <span className="relative h-px w-40 bg-line">
              <span
                className="absolute inset-y-0 left-0 w-full origin-left bg-fg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{ transform: `scaleX(${(current + 1) / reasons.length})` }}
              />
            </span>
            <span className="font-mono text-sm tabular-nums text-fg-3">
              {pad(reasons.length)}
            </span>
          </div>
        </div>

        <ol ref={list}>
          {reasons.map((r, i) => (
            <Reason
              key={r.title}
              index={i}
              title={r.title}
              text={r.text}
              // Reduced motion: every step at full strength, nothing changes
              current={reduce ? true : current === i}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
