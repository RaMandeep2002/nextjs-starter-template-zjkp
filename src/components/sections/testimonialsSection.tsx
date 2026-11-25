"use client";

import { Quote, Star } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { Container, Eyebrow } from "../layout/layoutsection";

type Testimonial = {
  id: number;
  quote: string;
  author: string;
  role: string;
  tag: string;
  /** Optional headline result shown on the featured card */
  result?: { value: string; label: string };
};

/* 1 featured + 3 supporting = 4 testimonials, all static. */
const featured: Testimonial = {
  id: 3,
  quote:
    "Our Next.js storefront loads instantly now. We saw a 34% jump in conversion rate just from the speed improvements alone.",
  author: "Elena Rodriguez",
  role: "Founder, Bloom & Co.",
  tag: "Web Development",
  result: { value: "+34%", label: "conversion rate" },
};

const supporting: Testimonial[] = [
  {
    id: 2,
    quote:
      "The new Zoho architecture saved our sales team 20+ hours a week. The ROI was visible within the first month.",
    author: "Marcus Chen",
    role: "Director of Sales, Apex Dynamics",
    tag: "Zoho",
  },
  {
    id: 4,
    quote:
      "The custom Salesforce CPQ integration was flawless. No more manual quotes, no more data errors.",
    author: "David Alaba",
    role: "Enterprise Architect, NovaCorp",
    tag: "Salesforce",
  },
  {
    id: 5,
    quote:
      "Finding a partner who understands both the technical architecture and the business strategy is rare. SRG delivered on both.",
    author: "Priya Sharma",
    role: "Chief Digital Officer, Horizon Group",
    tag: "Strategy",
  },
];

const avatarGradients = [
  "from-[#3F56F1] to-[#7b8cff]",
  "from-[#22d3ee] to-[#3F56F1]",
  "from-[#f472b6] to-[#fb923c]",
  "from-[#a3ff12] to-[#4ade80]",
  "from-[#facc15] to-[#f97316]",
];

const gradientFor = (id: number) => avatarGradients[(id - 1) % avatarGradients.length];

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Motion variants ---------- */

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
};

const wordsVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.025, delayChildren: 0.35 } },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.4em", filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: EASE } },
};

const starsVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
};

const starVariants: Variants = {
  hidden: { opacity: 0, scale: 0, rotate: -90 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 420, damping: 14 },
  },
};

export default function Testimonials() {
  const reduce = useReducedMotion();

  return (
    <div className="scroll-mt-4 p-3 sm:p-5">
       <section className="relative isolate mx-auto my-8 overflow-hidden rounded-[2.5rem] bg-[#f7f5f0] py-16 dark:bg-[#080d1a] sm:py-20 lg:py-28">
      {/* Background decoration: slowly drifting glows + faint grid */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#3F56F1]/10 blur-[110px] dark:bg-[#3F56F1]/25"
        animate={reduce ? undefined : { x: [0, 80, 0], y: [0, 60, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[380px] w-[380px] rounded-full bg-[#a3ff12]/10 blur-[110px] dark:bg-[#a3ff12]/[0.07]"
        animate={reduce ? undefined : { x: [0, -70, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(15_23_42/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_23_42/0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] dark:bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)]"
      />

      <Container>
        <motion.div
          className="mx-auto mb-12 max-w-3xl text-center lg:mb-16"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={cardVariants}>
            <Eyebrow>Client perspective</Eyebrow>
          </motion.div>
          <motion.h2
            variants={cardVariants}
            className="mt-4 font-display text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl"
          >
            Trusted by teams who demand{" "}
            <span className="relative inline-block text-blue-700 dark:text-[#a3ff12]">
              excellence.
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
              >
                <motion.path
                  d="M2 9 C 50 2, 150 2, 198 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.6, ease: EASE }}
                />
              </motion.svg>
            </span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid gap-6 lg:grid-cols-3"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={gridVariants}
        >
          <FeaturedCard data={featured} />
          {supporting.map((t) => (
            <SupportingCard key={t.id} data={t} />
          ))}
        </motion.div>
      </Container>
    </section>
    </div>
   
  );
}

/* ---------- Building blocks ---------- */

function Stars() {
  return (
    <motion.div
      className="flex gap-0.5 text-amber-400"
      role="img"
      aria-label="5 out of 5 stars"
      variants={starsVariants}
    >
      {[...Array(5)].map((_, i) => (
        <motion.span key={i} variants={starVariants} className="inline-flex">
          <Star size={15} fill="currentColor" strokeWidth={0} />
        </motion.span>
      ))}
    </motion.div>
  );
}

/** Splits text into words that blur/slide in one after another. */
function AnimatedWords({ text }: { text: string }) {
  return (
    <motion.span variants={wordsVariants} aria-label={text} className="inline">
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          variants={wordVariants}
          className="inline-block whitespace-pre"
        >
          {word}{" "}
        </motion.span>
      ))}
    </motion.span>
  );
}

function Author({
  data,
  large = false,
  inverted = false,
}: {
  data: Testimonial;
  large?: boolean;
  inverted?: boolean;
}) {
  return (
    <div className="flex items-center gap-3.5">
      <div className="relative shrink-0">
        {/* Rotating gradient halo behind the avatar */}
        <div
          aria-hidden="true"
          className={`absolute -inset-[3px] rounded-full bg-gradient-to-br ${gradientFor(
            data.id,
          )} opacity-60 blur-[2px] transition-opacity duration-500 group-hover:opacity-100 motion-safe:animate-[spin_6s_linear_infinite]`}
        />
        <div
          aria-hidden="true"
          className={`relative flex items-center justify-center rounded-full bg-gradient-to-br ${gradientFor(
            data.id,
          )} font-bold text-white ring-2 ${
            inverted ? "ring-[#3F56F1] dark:ring-[#0f1a3d]" : "ring-white dark:ring-[#080d1a]"
          } ${large ? "size-14 text-lg" : "size-11 text-base"}`}
        >
          {data.author.charAt(0)}
        </div>
      </div>
      <div className="min-w-0">
        <div
          className={`truncate text-sm font-bold ${
            inverted ? "text-white" : "text-slate-900 dark:text-white"
          }`}
        >
          {data.author}
        </div>
        <div
          className={`truncate text-xs ${
            inverted ? "text-white/70" : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {data.role}
        </div>
      </div>
    </div>
  );
}

/** Tracks the pointer for a spotlight glow and a subtle 3D tilt. */
function useSpotlight(maxTilt: number) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 160, damping: 18, mass: 0.4 };
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), spring);

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
    mx.set(-400);
    my.set(-400);
  };

  return {
    mx,
    my,
    handlers: reduce ? {} : { onMouseMove, onMouseLeave },
    tilt: reduce ? {} : { rotateX, rotateY, transformPerspective: 1200 },
  };
}

function Spotlight({
  mx,
  my,
  color,
  size = 380,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  color: string;
  size?: number;
}) {
  const background = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      style={{ background }}
    />
  );
}

/* ---------- Cards ---------- */

/* Wide card on top: the one memorable element in the section. */
function FeaturedCard({ data }: { data: Testimonial }) {
  const reduce = useReducedMotion();
  const { mx, my, handlers, tilt } = useSpotlight(3);

  return (
    <motion.figure
      variants={cardVariants}
      style={tilt}
      {...handlers}
      className="group relative flex flex-col gap-10 overflow-hidden rounded-[2rem] bg-[#3F56F1] p-8 text-white shadow-[0_30px_80px_-30px_rgba(63,86,241,0.65)] sm:p-12 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between lg:gap-16 dark:bg-[#0f1a3d] dark:shadow-[0_30px_80px_-30px_rgba(63,86,241,0.45)] dark:ring-1 dark:ring-white/10"
    >
      {/* Animated mesh glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#7b8cff]/50 blur-3xl dark:bg-[#3F56F1]/40"
        animate={reduce ? undefined : { x: [0, 120, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-[#22d3ee]/30 blur-3xl dark:bg-[#a3ff12]/10"
        animate={reduce ? undefined : { x: [0, -100, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Shine sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-[1200ms] ease-out group-hover:translate-x-full"
      />

      <Spotlight mx={mx} my={my} color="rgba(255,255,255,0.14)" size={520} />

      <motion.div
        aria-hidden="true"
        className="absolute -right-4 -top-4"
        animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Quote className="h-40 w-40 text-white/[0.08] sm:h-56 sm:w-56" />
      </motion.div>

      <div className="relative max-w-2xl">
        <div className="flex items-center gap-3">
          <Stars />
          <Tag inverted>{data.tag}</Tag>
        </div>
        <blockquote className="mt-6 text-xl font-medium leading-snug sm:text-2xl lg:text-[28px] lg:leading-[1.3]">
          <AnimatedWords text={`“${data.quote}”`} />
        </blockquote>
        <figcaption className="mt-8">
          <Author data={data} large inverted />
        </figcaption>
      </div>

      {/* {data.result && (
        <div className="relative shrink-0 border-t border-white/20 pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
          <div className="font-display text-6xl font-black tracking-tight text-white sm:text-7xl dark:text-[#a3ff12]">
            {data.result.value}
          </div>
          <div className="mt-2 text-sm text-white/70">{data.result.label}</div>
        </div>
      )} */}
    </motion.figure>
  );
}

function SupportingCard({ data }: { data: Testimonial }) {
  const { mx, my, handlers, tilt } = useSpotlight(6);

  return (
    <motion.figure
      variants={cardVariants}
      style={tilt}
      {...handlers}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white/80 p-7 shadow-[0_1px_0_rgba(15,23,42,0.04)] backdrop-blur-sm transition-[border-color,box-shadow] duration-500 hover:border-[#3F56F1]/40 hover:shadow-[0_24px_60px_-28px_rgba(63,86,241,0.55)] dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-[#a3ff12]/30 dark:hover:shadow-[0_24px_60px_-28px_rgba(163,255,18,0.25)] sm:p-8"
    >
      <Spotlight mx={mx} my={my} color="rgba(63,86,241,0.12)" />

      {/* Accent line that grows across the top on hover */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r ${gradientFor(
          data.id,
        )} transition-transform duration-700 ease-out group-hover:scale-x-100`}
      />

      <Quote
        aria-hidden="true"
        className="absolute right-6 top-6 h-10 w-10 text-slate-900/[0.05] transition-all duration-500 group-hover:-rotate-12 group-hover:scale-125 group-hover:text-[#3F56F1]/15 dark:text-white/[0.05] dark:group-hover:text-[#a3ff12]/20"
      />

      <div className="relative">
        <div className="flex items-center gap-3">
          <Stars />
          <Tag>{data.tag}</Tag>
        </div>
        <blockquote className="mt-5 text-[17px] leading-relaxed text-slate-800 dark:text-slate-200">
          “{data.quote}”
        </blockquote>
      </div>

      <figcaption className="relative mt-8 border-t border-slate-200/80 pt-6 dark:border-white/[0.08]">
        <Author data={data} />
      </figcaption>
    </motion.figure>
  );
}

function Tag({ children, inverted = false }: { children: ReactNode; inverted?: boolean }) {
  return (
    <span
      className={
        inverted
          ? "rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm"
          : "rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors duration-300 group-hover:border-[#3F56F1]/30 group-hover:text-[#3F56F1] dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:group-hover:border-[#a3ff12]/30 dark:group-hover:text-[#a3ff12]"
      }
    >
      {children}
    </span>
  );
}
