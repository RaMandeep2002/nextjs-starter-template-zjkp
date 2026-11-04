"use client";

import { Globe2, Settings, BarChart3, Code2 } from "lucide-react";

import { useInView, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Container } from "../layout/layoutsection";

// Custom Counter Component
function Counter({ from = 0, to, duration = 2 }: { from?: number; to: number; duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    const node = nodeRef.current;
    if (!node) return;

    const controls = animate(from, to, {
      duration,
      ease: "easeOut",
      onUpdate(value) {
        node.textContent = Math.round(value).toString();
      },
    });

    return () => controls.stop();
  }, [from, to, duration, inView]);

  return <span ref={nodeRef}>{from}</span>;
}

export default function StatsSection() {
  const stats = [
    {
      value: 35,
      suffix: "+",
      label: "Countries\nRepresented",
      icon: Globe2,
    },
    {
      value: 853,
      suffix: "+",
      label: "Completed\nProject",
      icon: Settings,
    },
    {
      value: 55,
      suffix: "+",
      label: "Revenue\nIn per year",
      icon: BarChart3,
    },
    {
      value: 35,
      suffix: "+",
      label: "Experience\nTeam Member",
      icon: Code2,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f1ede6] py-24 dark:bg-slate-950 sm:py-32 rounded-2xl m-8">
      {/* Background Flowing Lines (SVG) */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-multiply dark:opacity-10 dark:mix-blend-screen">
        <svg className="h-full w-full" viewBox="0 0 1440 600" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 400 C 200 100, 400 600, 800 300 C 1100 100, 1300 400, 1600 200" stroke="#cbd5e1" strokeWidth="1" />
          <path d="M-100 420 C 200 120, 400 620, 800 320 C 1100 120, 1300 420, 1600 220" stroke="#cbd5e1" strokeWidth="1" />
          <path d="M-100 440 C 200 140, 400 640, 800 340 C 1100 140, 1300 440, 1600 240" stroke="#cbd5e1" strokeWidth="1" />
          <path d="M-100 460 C 200 160, 400 660, 800 360 C 1100 160, 1300 460, 1600 260" stroke="#cbd5e1" strokeWidth="1" />
          <path d="M-100 480 C 200 180, 400 680, 800 380 C 1100 180, 1300 480, 1600 280" stroke="#cbd5e1" strokeWidth="1" />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative flex flex-col items-center pt-12 transition-transform duration-300 hover:-translate-y-2"
            >
              {/* Overlapping Circular Icon */}
              <div
                className={`absolute top-0 z-20 flex h-[84px] w-[84px] items-center justify-center rounded-full border-[6px] border-[#f1ede6] transition-all duration-500 dark:border-slate-950 bg-white text-blue-700 group-hover:border-blue-700 group-hover:bg-blue-700 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-700/20`}
              >
                <stat.icon size={32} strokeWidth={1.5} className="transition-colors duration-500" />
              </div>

              {/* Main Card Body */}
              <div className="relative flex h-full w-full flex-col items-center overflow-hidden rounded-2xl bg-white px-6 pb-10 pt-16 text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-500 group-hover:shadow-xl dark:bg-slate-900">
                {/* Slide-up Blue Background Overlay */}
                <div className="absolute inset-0 z-0 translate-y-full bg-blue-700 transition-transform duration-500 ease-in-out group-hover:translate-y-0" />

                {/* Content Wrapper */}
                <div className="relative z-10 flex flex-col items-center">
                  <strong className="mb-3 flex items-center font-display text-5xl font-black text-slate-900 transition-colors duration-300 group-hover:text-white dark:text-white sm:text-6xl">
                    {/* Animated Number */}
                    <Counter to={stat.value} duration={2.5} />
                    {stat.suffix}
                  </strong>
                  <span className="whitespace-pre-line text-[15px] font-semibold leading-relaxed text-slate-700 transition-colors duration-300 group-hover:text-blue-100 dark:text-slate-300">
                    {stat.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}