"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { h2, Label, sectionY, Serif, SwapCta, wrap } from "./home-ui";
import { ClipReveal, Heading, Item, Rise, Stagger } from "../ui/motion-kit";

/* How an engagement runs, taken from the section's own copy. */
const steps = [
  {
    title: "Study",
    text: "We look closely at your brand, your team and how work moves today.",
  },
  {
    title: "Plan",
    text: "We build the plan of action: which platform, which apps, what connects.",
  },
  {
    title: "Build and support",
    text: "We set it up, hand it over, and stay reachable when you need us.",
  },
];

/* About: the heading with the pitch beside it, then the photo next to the
   way an engagement runs, drawn as one path. The path fills in as the page
   scrolls past it and each step's marker lights when the line reaches it;
   for reduced motion the whole path is drawn from the start. */
export default function AboutSection({ index }: { index?: string } = {}) {
  return (
    <section
      aria-labelledby="about-heading"
      className={`border-t border-line ${sectionY}`}
    >
      <div className={wrap}>
        {/* Heading left, pitch right, on one baseline from lg up */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Label index={index}>About us</Label>
            <Heading id="about-heading" className={`mt-4 max-w-3xl text-balance ${h2}`}>
              We make business technology feel <Serif>simple</Serif>
            </Heading>
          </div>
          <Rise className="lg:col-span-5">
            <p className="max-w-xl text-pretty text-lg leading-[30px] text-fg-2">
              At SRG Digi World, we make technology work around your business.
              From CRM and custom portals to automation and AI, we connect your
              people, systems and data so everyday work gets simpler.
            </p>
          </Rise>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* One large photo. Replace with a photo of the real team. */}
          <ClipReveal className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-raised sm:aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[600px]">
            <Image
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000"
              alt="Hands sketching notes beside two laptops"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </ClipReveal>

          <div className="flex flex-col justify-between gap-12 lg:col-span-6 lg:col-start-7 lg:py-4">
            <StepPath />

            <Rise className="flex flex-col items-start gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <SwapCta href="/about">Learn more about us</SwapCta>

              {/* Founder: the same illustrated avatar as the founder section.
                  Swap both for a real portrait when one exists. */}
              <div className="flex items-center gap-3">
                <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-raised ring-1 ring-line">
                  <Image
                    src="/assets/founder-avatar.svg"
                    alt=""
                    fill
                    unoptimized
                    sizes="40px"
                    className="object-cover object-bottom"
                  />
                </span>
                <span className="leading-tight">
                  <span className="block text-[15px] font-medium text-fg">
                    Rahul
                  </span>
                  <span className="block text-sm text-fg-2">CEO and founder</span>
                </span>
              </div>
            </Rise>
          </div>
        </div>
      </div>
    </section>
  );
}

/* The three steps on one vertical line. The brand line grows with the
   scroll; a marker fills once the line has reached its step. */
function StepPath() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.55"],
  });
  const grow = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    // Step i sits at i / (n - 1) along the line; light it a little early.
    setReached(Math.floor(p * (steps.length - 1) + 0.15) + 1);
  });
  const lit = (i: number) => reduce || i < reached;

  /* The line's length: from the first step's top to the last step's top,
     which is the distance between the two markers' centres. */
  const [span, setSpan] = useState(0);
  useEffect(() => {
    const ol = ref.current?.querySelector("ol");
    if (!ol) return;
    const measure = () => {
      const last = ol.lastElementChild as HTMLElement | null;
      setSpan(last ? last.offsetTop : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ol);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* The path: a hairline with the brand line drawn over it, from the
          centre of the first marker to the centre of the last */}
      <span
        aria-hidden="true"
        className="absolute top-[18px] left-[11px] w-px bg-line"
        style={{ height: span }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute top-[18px] left-[11px] w-px origin-top bg-brand dark:bg-brand-ink"
        style={{ height: span, scaleY: reduce ? 1 : grow }}
      />

      <Stagger as="ol" className="relative space-y-12 lg:space-y-16">
        {steps.map((s, i) => (
          <Item
            as="li"
            key={s.title}
            className="grid grid-cols-[24px_1fr] gap-x-6 sm:gap-x-8"
          >
            <span
              aria-hidden="true"
              className={`mt-1.5 grid size-6 place-items-center rounded-full border bg-canvas transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                lit(i) ? "border-brand dark:border-brand-ink" : "border-line"
              }`}
            >
              <span
                className={`size-2 rounded-full transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  lit(i) ? "bg-brand dark:bg-brand-ink" : "bg-line"
                }`}
              />
            </span>
            <div>
              <span className="font-mono text-sm tabular-nums text-fg-3">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-fg sm:text-[2rem] sm:leading-[1.15]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-lg text-lg leading-[30px] text-fg-2">
                {s.text}
              </p>
            </div>
          </Item>
        ))}
      </Stagger>
    </div>
  );
}
