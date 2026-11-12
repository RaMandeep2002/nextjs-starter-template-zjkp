"use client";

import { Quote, Star } from "lucide-react";
import { Container, Eyebrow } from "../layout/layoutsection";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const testimonials = [
  {
    id: 1,
    quote:
      "They made a complicated transformation feel clear, collaborative, and completely manageable.",
    author: "Sarah Jenkins",
    role: "VP of Operations, TechFlow",
    tag: "Transformation",
  },
  {
    id: 2,
    quote:
      "The new Zoho architecture saved our sales team 20+ hours a week. The ROI was visible within the first month.",
    author: "Marcus Chen",
    role: "Director of Sales, Apex Dynamics",
    tag: "Zoho",
  },
  {
    id: 3,
    quote:
      "Our Next.js storefront loads instantly now. We saw a 34% jump in conversion rate just from the speed improvements alone.",
    author: "Elena Rodriguez",
    role: "Founder, Bloom & Co.",
    tag: "Web Development",
  },
  {
    id: 4,
    quote:
      "The custom Salesforce CPQ integration was flawless. No more manual quotes, no more data errors. Just pure efficiency.",
    author: "David Alaba",
    role: "Enterprise Architect, NovaCorp",
    tag: "Salesforce",
  },
  {
    id: 5,
    quote:
      "Finding a partner who understands both the technical architecture and the business strategy is rare. SRG delivered on both fronts.",
    author: "Priya Sharma",
    role: "Chief Digital Officer, Horizon Group",
    tag: "Strategy",
  },
];

type Testimonial = (typeof testimonials)[number];

const avatarGradients = [
  "from-[#3F56F1] to-[#7b8cff]",
  "from-[#22d3ee] to-[#3F56F1]",
  "from-[#f472b6] to-[#fb923c]",
  "from-[#a3ff12] to-[#4ade80]",
  "from-[#facc15] to-[#f97316]",
];

/* One "half" is long enough to fill wide screens. The track is the half
   repeated twice, so translating by -50% loops with no visible jump. */
const half = [...testimonials, ...testimonials];
const rowA = [...half, ...half];
const rowB = [...[...testimonials].reverse(), ...[...testimonials].reverse()];
const rowBTrack = [...rowB, ...rowB];

export default function TestimonialsMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? [1, 1, 1] : [0.9, 1, 0.9],
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    isMobile ? [1, 1, 1, 1] : [0.6, 1, 1, 0.6],
  );
  const borderRadius = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? ["2.5rem", "2.5rem", "2.5rem"] : ["3.5rem", "2.5rem", "3.5rem"],
  );

  const shouldAnimate = isMobile === false;

  return (
    <div 
    // ref={sectionRef}
     className="relative">
      <motion.section
        // style={
        //   shouldAnimate
        //     ? { scale, opacity, borderRadius }
        //     : { borderRadius: "2.5rem" }
        // }
        className="relative isolate mx-auto my-8 overflow-hidden rounded-[2.5rem] bg-[#f7f5f0] py-16 dark:bg-[#080d1a] sm:py-20 lg:py-28"
      >
        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#3F56F1]/10 blur-[110px] dark:bg-[#3F56F1]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[380px] w-[380px] rounded-full bg-[#a3ff12]/10 blur-[110px] dark:bg-[#a3ff12]/[0.07]"
        />

        <Container>
          <div className="mx-auto mb-14 max-w-3xl text-center lg:mb-16">
            <Eyebrow>Client perspective</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
              Trusted by teams who demand{" "}
              <span className="text-blue-700 dark:text-[#a3ff12]">
                excellence.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-400">
              Hover any card to pause the scroll and take your time reading.
            </p>
          </div>
        </Container>

        {/* Marquee area.
            Hovering (or keyboard-focusing) any card pauses BOTH rows,
            the hovered card lifts, and the rest dim slightly. */}
        <div
          className="marquee-area group/marquee relative flex w-full flex-col gap-6 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          aria-label="Client testimonials"
        >
          {/* Row 1: scrolls left */}
          <div className="flex overflow-hidden">
            <div className="animate-marquee-left flex w-max gap-6 pr-6 group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]">
              {rowA.map((t, i) => (
                <TestimonialCard
                  key={`a-${t.id}-${i}`}
                  data={t}
                  hidden={i >= testimonials.length}
                />
              ))}
            </div>
          </div>

          {/* Row 2: scrolls right */}
          <div className="flex overflow-hidden">
            <div className="animate-marquee-right flex w-max gap-6 pr-6 group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]">
              {rowBTrack.map((t, i) => (
                <TestimonialCard
                  key={`b-${t.id}-${i}`}
                  data={t}
                  hidden
                />
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes marquee-left {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }
          @keyframes marquee-right {
            from {
              transform: translateX(-50%);
            }
            to {
              transform: translateX(0);
            }
          }
          :global(.animate-marquee-left) {
            animation: marquee-left 60s linear infinite;
          }
          :global(.animate-marquee-right) {
            animation: marquee-right 70s linear infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            :global(.animate-marquee-left),
            :global(.animate-marquee-right) {
              animation: none;
            }
            :global(.marquee-area) {
              overflow-x: auto;
            }
          }
        `}</style>
      </motion.section>
    </div>
  );
}

function TestimonialCard({
  data,
  hidden = false,
}: {
  data: Testimonial;
  hidden?: boolean;
}) {
  const gradient = avatarGradients[(data.id - 1) % avatarGradients.length];

  return (
    <article
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden || undefined}
      className="group/card relative flex w-[320px] shrink-0 cursor-default flex-col justify-between overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white/80 p-7 backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#3F56F1]/40 hover:shadow-[0_24px_50px_-20px_rgba(63,86,241,0.35)] focus-visible:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] group-hover/marquee:opacity-50 hover:!opacity-100 dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-[#a3ff12]/40 dark:hover:shadow-[0_24px_50px_-20px_rgba(163,255,18,0.25)] dark:focus-visible:outline-[#a3ff12] sm:w-[400px] sm:p-9"
    >
      {/* Hover glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-[#3F56F1]/0 blur-3xl transition-colors duration-500 group-hover/card:bg-[#3F56F1]/20 dark:group-hover/card:bg-[#a3ff12]/15"
      />

      <Quote
        aria-hidden="true"
        className="absolute right-7 top-7 h-9 w-9 text-slate-200 transition-colors duration-300 group-hover/card:text-[#3F56F1]/30 dark:text-white/[0.07] dark:group-hover/card:text-[#a3ff12]/30"
      />

      <div className="relative">
        <div className="flex items-center gap-3">
          <div className="flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
            {data.tag}
          </span>
        </div>

        <p className="mt-5 text-[17px] leading-relaxed text-slate-800 dark:text-slate-200">
          “{data.quote}”
        </p>
      </div>

      <div className="relative mt-8 flex items-center gap-3.5 border-t border-slate-200/80 pt-6 dark:border-white/[0.08]">
        <div
          className={`flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-base font-bold text-white ring-2 ring-white dark:ring-[#080d1a]`}
        >
          {data.author.charAt(0)}
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
            {data.author}
          </div>
          <div className="truncate text-xs text-slate-500 dark:text-slate-400">
            {data.role}
          </div>
        </div>
      </div>
    </article>
  );
}