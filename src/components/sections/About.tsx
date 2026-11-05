import Image from "next/image";
import { Container } from "../layout/layoutsection";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  HeadphonesIcon,
  Lightbulb,
  PieChart,
} from "lucide-react";

const features = [
  {
    title: "Innovative Solution\nFor Business",
    icon: Lightbulb,
    accentColor: "bg-blue-700",
  },
  {
    title: "Tech-Oriented\nServices",
    icon: PieChart,
    accentColor: "bg-[#d4b59b]", // Beige/Tan accent from image
  },
  {
    title: "World Class Support\nFor Customers",
    icon: HeadphonesIcon,
    accentColor: "bg-blue-700",
  },
];

// --- Bottom Checklist Data ---
const checklists = [
  "Professional Team Member",
  "Awards Winning IT Solutions Company",
  "Dedicated Tech Services",
];

function AwardBadge() {
  return (
    <div className="relative flex h-36 w-36 items-center justify-center drop-shadow-xl">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {/* Starburst background */}
        <polygon
          points="50,0 55,10 65,5 68,15 80,12 80,25 92,25 88,38 98,42 90,52 100,60 90,68 98,80 85,82 88,95 75,92 72,100 60,92 50,100 40,92 28,100 25,92 12,95 15,82 2,80 10,68 0,60 10,52 2,42 12,38 8,25 20,25 20,12 32,15 35,5 45,10"
          fill="#123a9e"
        />
        {/* Inner Gold Circle */}
        <circle
          cx="50"
          cy="50"
          r="32"
          fill="#1b1b1b"
          stroke="#d4af37"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center justify-center pt-1 text-white">
        <span className="font-serif text-2xl italic text-[#d4af37]">Best</span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white">
          Award
        </span>
        <div className="mt-1 flex gap-1 text-[#d4af37]">
          <span className="text-[8px]">★</span>
          <span className="text-[8px]">★</span>
          <span className="text-[8px]">★</span>
        </div>
      </div>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 dark:bg-slate-950 sm:py-28 rounded-2xl m-8">
      {/* Top Left Subtle Diamond Pattern Background (Optional decorative touch) */}

      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/line-shape-2.png')",
        }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute -bottom-10 right-0 -z-10 select-none text-[12rem] font-black leading-none tracking-tighter text-black/[0.04] dark:text-gray-200/[0.04] sm:text-[18rem] md:text-[24rem]">
        About Us
      </div>

      <div
        className="absolute inset-0 -z-10 bg-white/50 dark:bg-[#08101d]/50"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-20 -top-20 h-96 w-96 rotate-45 opacity-20">
        <div className="grid grid-cols-4 gap-2">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="h-16 w-16 rounded-md border border-slate-300 bg-slate-300"
            />
          ))}
        </div>
      </div>

      <Container className="relative z-10">
        {/* =========================================
            1. TOP FEATURE STRIP
            ========================================= */}

        <div className="mb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative isolate min-h-[190px] overflow-hidden
        rounded-3xl border border-slate-200/80 bg-white p-7
        shadow-sm transition-all duration-300
        hover:-translate-y-2 hover:border-blue-200
        hover:shadow-xl hover:shadow-blue-950/5
        dark:border-white/10 dark:bg-slate-900
        dark:hover:border-blue-500/30"
            >
              {/* Decorative background */}
              <div
                className={`pointer-events-none absolute -right-10 -top-10
          h-36 w-36 rounded-full opacity-10 blur-2xl
          transition-all duration-500 group-hover:scale-150
          group-hover:opacity-20 ${feature.accentColor}`}
              />

              {/* Top row */}
              <div className="relative z-10 flex items-start justify-between">
                <span
                  className="inline-flex items-center rounded-full
            border border-slate-200 bg-slate-50 px-3 py-1
            text-[10px] font-bold uppercase tracking-[0.2em]
            text-slate-500 dark:border-white/10
            dark:bg-white/5 dark:text-slate-400"
                >
                  Feature {String(idx + 1).padStart(2, "0")}
                </span>

                <div
                  className={`flex h-12 w-12 items-center justify-center
            rounded-2xl bg-slate-100 transition-all duration-300
            group-hover:rotate-3 group-hover:scale-110
            dark:bg-white/5 ${feature.accentColor}`}
                >
                  <feature.icon
                    size={24}
                    strokeWidth={1.7}
                    className="text-blue-700 dark:text-blue-400"
                  />
                </div>
              </div>

              {/* Title */}
              <div className="relative z-10 mt-8">
                <h3
                  className="whitespace-pre-line text-xl font-semibold
            tracking-tight text-slate-900
            transition-colors duration-300
            group-hover:text-blue-700
            dark:text-white dark:group-hover:text-blue-400"
                >
                  {feature.title}
                </h3>

                <div className="mt-4 flex items-center gap-2">
                  <div
                    className="h-1 w-8 rounded-full bg-blue-600
              transition-all duration-300
              group-hover:w-14 dark:bg-blue-500"
                  />
                  <div className="h-px flex-1 bg-slate-100 dark:bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================
            2. MAIN CONTENT AREA (Split Layout)
            ========================================= */}
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* --- LEFT SIDE: Images & Layout --- */}
          <div className="relative mx-auto w-full max-w-lg lg:mx-0">
            {/* Blue Decorative Lines */}
            <div className="absolute -left-6 bottom-[20%] top-[10%] w-px bg-blue-600/30" />
            <div className="absolute -left-6 top-[10%] h-px w-8 bg-blue-600/30" />
            <div className="absolute bottom-[20%] left-[20%] right-0 h-px bg-blue-600/30" />

            {/* Main Image */}
            <div className="relative z-10 aspect-[4/5] w-[85%] overflow-hidden rounded-sm bg-slate-100">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                alt="Team working together"
                fill
                className="object-cover"
              />
            </div>

            {/* Secondary Overlapping Image */}
            <div className="absolute -bottom-12 right-0 z-20 aspect-square w-[45%] overflow-hidden rounded-sm border-4 border-white shadow-xl dark:border-slate-950">
              <Image
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=600"
                alt="Team collaborating"
                fill
                className="object-cover"
              />
            </div>

            {/* Custom SVG Award Badge */}
            <div className="absolute -bottom-8 left-[15%] z-30 hidden sm:block">
              <AwardBadge />
            </div>
          </div>

          {/* --- RIGHT SIDE: Text Content --- */}
          <div className="pt-12 lg:pt-0">
            <span className="text-[13px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-500">
              About Us
            </span>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.15] tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              We Choose Inventiveness <br className="hidden sm:block" />
              Clarity &amp; Productive <br className="hidden sm:block" />
              Outcomes
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-500 dark:text-slate-400">
              We analyze your brand closely, formulate the best plan of action,
              and simplify technology so it feels like a cakewalk. Each project
              is handled with utmost care and innovation for a pleasant
              experience.
            </p>

            {/* Percentage Circles */}
            {/* <div className="mt-10 flex flex-wrap items-center gap-8 sm:gap-12">
              <CircularProgress percent={68} title="Business Strategy" />
              <CircularProgress
                percent={93}
                title="Real Technology Solutions"
              />
            </div> */}

            {/* Checklist */}
            <ul className="mt-10 space-y-4">
              {checklists.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Bottom CTA Row */}
            <div className="mt-12 flex flex-col items-start gap-8 sm:flex-row sm:items-center">
              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-blue-700 px-8 text-sm font-bold text-white transition-colors hover:bg-blue-800"
              >
                Explore More About
                <ChevronRight size={16} />
              </Link>

              {/* Author Profile */}
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-sm dark:border-slate-800">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
                    alt="Mehedi H"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-signature text-3xl font-medium text-slate-900 dark:text-white">
                    Rahul
                  </div>
                  <div className="text-[14px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-500">
                    CEO & Founder
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
