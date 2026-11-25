"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  HeadphonesIcon,
  Lightbulb,
  PieChart,
  Star,
} from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    title: "Innovative solutions",
    text: "Ideas shaped around your business goals.",
    icon: Lightbulb,
  },
  {
    title: "Tech-oriented services",
    text: "Modern tools, built and maintained for you.",
    icon: PieChart,
  },
  {
    title: "World-class support",
    text: "Real people, ready when you need them.",
    icon: HeadphonesIcon,
  },
];

const checklist = [
  "Professional, experienced team",
  "Award-winning IT solutions company",
  "Dedicated tech services",
];

export default function AboutSection() {
  const reduce = useReducedMotion();

  // One orchestrated entrance: left column staggers in, right column follows.
  const column: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };

  const image: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, scale: 0.94 },
        show: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.9, ease: EASE },
        },
      };

  return (
    <section className="relative isolate m-3 overflow-hidden rounded-2xl  bg-[#f7f5f0] py-16 dark:bg-[#090d1c] sm:py-20 lg:py-24">
      {/* className="relative isolate mx-auto my-8 overflow-hidden lg:rounded-[2rem] md:rounded-2xl rounded-none  bg-[#f7f5f0] py-16 dark:bg-[#090d1c] sm:py-20 lg:py-24" */}

        <div  aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-6 -z-10 select-none text-center text-[6rem] font-black uppercase leading-none tracking-tighter text-slate-900/[0.035] dark:text-white/[0.03] sm:text-[12rem] lg:text-[17rem]">
        About Us
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid items-center gap-16 lg:grid-cols-2 lg:gap-x-24 xl:gap-x-36 2xl:gap-x-44"
        >
          {/* ================= LEFT: TEXT ================= */}
          <motion.div variants={column}>
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700 dark:border-blue-900 dark:bg-slate-900 dark:text-blue-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              About us
            </motion.span>

            <motion.h2
              variants={item}
              className="mt-6 font-display text-4xl font-black leading-[1.1] tracking-tight text-slate-950 dark:text-white sm:text-5xl"
            >
              We choose inventiveness, clarity and productive outcomes
            </motion.h2>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base lg:text-lg leading-relaxed text-slate-600 dark:text-slate-400"
            >
              We study your brand closely, build the best plan of action, and
              make technology feel simple. Every project is handled with care
              and fresh thinking, so the experience is smooth from start to
              finish.
            </motion.p>

            {/* Feature rows */}
            <motion.div
              variants={item}
              className="mt-10 grid gap-4 sm:grid-cols-3"
            >
              {features.map(({ title, text, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-snug text-slate-500 dark:text-slate-400">
                    {text}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Checklist */}
            <motion.ul variants={item} className="mt-8 space-y-3">
              {checklist.map((text) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {text}
                  </span>
                </li>
              ))}
            </motion.ul>

            {/* CTA + founder */}
            <motion.div
              variants={item}
              className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8"
            >
              <Link
                href="/about"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-blue-700 pl-7 pr-2 text-sm font-bold text-white transition-colors hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Learn more about us
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-700 transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>

              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-sm dark:border-slate-800">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
                    alt="Rahul"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-signature text-2xl font-medium leading-none text-slate-900 dark:text-white">
                    Rahul
                  </div>
                  <div className="mt-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
                    CEO &amp; Founder
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ================= RIGHT: IMAGES ================= */}
          <motion.div
            variants={column}
            className="relative mx-auto w-full max-w-2xl lg:mx-0 lg:ml-auto"
          >
            {/* Accent block behind main image */}
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 h-3/4 w-3/4 rounded-[2rem] bg-blue-700/10 dark:bg-blue-500/10"
            />

            {/* Main image */}
            <motion.div
              variants={image}
              className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] bg-slate-200 shadow-2xl shadow-blue-900/10 dark:bg-slate-800"
            >
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                alt="Team working together"
                fill
                sizes="(min-width: 1024px) 34rem, 80vw"
                className="object-cover"
              />
            </motion.div>

            {/* Secondary image */}
            <motion.div
              variants={image}
              className="absolute -bottom-10 left-0 aspect-square w-[46%] overflow-hidden rounded-3xl border-[6px] border-slate-50 bg-slate-200 shadow-xl dark:border-slate-950 dark:bg-slate-800"
            >
              <Image
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=600"
                alt="Team collaborating"
                fill
                sizes="(min-width: 1024px) 14rem, 40vw"
                className="object-cover"
              />
            </motion.div>

            {/* Floating rating card */}
            <motion.div
              variants={item}
              className="absolute right-[-0.5rem] top-10 z-20 hidden rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-xl backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 sm:block"
            >
              <div className="flex gap-0.5 text-[#d4af37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <div className="mt-1 text-2xl font-black text-slate-950 dark:text-white">
                4.9/5
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Client satisfaction
              </div>
            </motion.div>

            {/* Award chip */}
            <motion.div
              variants={item}
              className="absolute -bottom-6 right-4 z-20 flex items-center gap-3 rounded-2xl bg-blue-700 px-5 py-3 text-white shadow-xl"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4af37] text-slate-950">
                <Star size={18} fill="currentColor" strokeWidth={0} />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-bold">Best IT Solutions</div>
                <div className="text-xs text-blue-100">Award winner</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
