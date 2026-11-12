"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cloud,
  Globe2,
  Headphones,
  Megaphone,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import {
  motion,
  useReducedMotion,
  type Variants,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------------- Data ---------------- */
type Category = "zoho" | "salesforce";

type Service = {
  id: string;
  category: Category;
  title: string;
  desc: string;
  icon: LucideIcon;
  image: string;
  link: string;
};

const categoryLabel: Record<Category, string> = {
  zoho: "Zoho",
  salesforce: "Salesforce",
};

const services: Service[] = [
  /* ---- Zoho ---- */
  {
    id: "zoho-creator",
    category: "zoho",
    title: "Zoho Creator",
    desc: "Custom apps built on low-code, shaped around how your team works.",
    icon: Briefcase,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000",
    link: "/zoho/zoho-creator",
  },
  {
    id: "zoho-one",
    category: "zoho",
    title: "Zoho One",
    desc: "One suite to run sales, finance, support and operations together.",
    icon: Settings,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000",
    link: "/zoho/zoho-one",
  },
  {
    id: "zoho-crm",
    category: "zoho",
    title: "Zoho CRM",
    desc: "Set up, automate and integrate your CRM so deals keep moving.",
    icon: Cloud,
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1000",
    link: "/zoho/zoho-crm",
  },
  {
    id: "zoho-analytics",
    category: "zoho",
    title: "Zoho Analytics",
    desc: "Dashboards and reports that turn your data into clear decisions.",
    icon: Briefcase,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=1000",
    link: "/zoho/zoho-analytics",
  },

  /* ---- Salesforce (replace titles, copy and links with your real pages) ---- */
  {
    id: "sf-sales-cloud",
    category: "salesforce",
    title: "Sales Cloud",
    desc: "Clearer pipelines and forecasts, with automation your reps will actually use.",
    icon: Cloud,
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1000",
    link: "/salesforce/sales-cloud",
  },
  {
    id: "sf-service-cloud",
    category: "salesforce",
    title: "Service Cloud",
    desc: "Faster, more connected support, with every customer conversation in one view.",
    icon: Headphones,
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1000",
    link: "/salesforce/service-cloud",
  },
  {
    id: "sf-marketing-cloud",
    category: "salesforce",
    title: "Marketing Cloud",
    desc: "Journeys and campaigns that reach the right people at the right moment.",
    icon: Megaphone,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    link: "/salesforce/marketing-cloud",
  },
  {
    id: "sf-experience-cloud",
    category: "salesforce",
    title: "Experience Cloud",
    desc: "Portals and communities that give customers and partners self-service.",
    icon: Globe2,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000",
    link: "/salesforce/experience-cloud",
  },
];

const tabs = [
  { id: "all", label: "All services" },
  { id: "zoho", label: "Zoho" },
  { id: "salesforce", label: "Salesforce" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const countFor = (id: TabId) =>
  id === "all"
    ? services.length
    : services.filter((s) => s.category === id).length;

/* ---------------- Variants ---------------- */
const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const child: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const still: Variants = { hidden: { opacity: 1 }, show: { opacity: 1 } };

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

const navBtn = `grid size-12 place-items-center rounded-full border border-slate-300 bg-white text-slate-800 transition-colors hover:border-[#3F56F1] hover:bg-[#3F56F1] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[#a3ff12] dark:hover:bg-[#a3ff12] dark:hover:text-slate-950 ${focusRing}`;

/* ---------------- Component ---------------- */
export function ServicesCarousel() {
  const reduce = useReducedMotion();
  const p = reduce ? still : parent;
  const c = reduce ? still : child;

  const [active, setActive] = useState<TabId>("all");
  const visible =
    active === "all" ? services : services.filter((s) => s.category === active);

  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.findIndex((t) => t.id === active);
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    setActive(tabs[next].id);
    document.getElementById(`services-tab-${tabs[next].id}`)?.focus();
  };

  const sectionRef = useRef<HTMLDivElement>(null);

  // Track whether we're on a mobile viewport.
  // Starts as `null` so we can distinguish "not yet measured"
  // from "measured and it's mobile".
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");

    const update = () => setIsMobile(mq.matches);
    update(); // set on first render

    // Re-evaluate on breakpoint cross (e.g. rotating device, resizing)
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Hooks must run unconditionally, so always call them.
  // But we neutralize the values when on mobile.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  // On mobile → constant 1 (no scaling). Otherwise → the animated values.
  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? [1, 1, 1] : [0.85, 1, 0.85],
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    isMobile ? [1, 1, 1, 1] : [1, 1, 1, 1],
  );

  const borderRadius = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isMobile ? ["2.5rem", "2.5rem", "2.5rem"] : ["3.5rem", "2.5rem", "3.5rem"],
  );

  // While we don't yet know the viewport (SSR / first paint),
  // render with no animation to avoid a flash on mobile.
  const shouldAnimate = isMobile === false;

  return (
    <div 
    // ref={sectionRef} 
    className="relative">
      <motion.section
        id="services"
        aria-labelledby="services-heading"
        className="scroll-mt-4 p-3 sm:p-5"
        // style={
        //   shouldAnimate
        //     ? { scale, opacity, borderRadius }
        //     : { borderRadius: "2.5rem" }
        // }
      >
        <div className="relative isolate overflow-hidden rounded-[2rem]  bg-[#f7f5f0] py-20 dark:bg-[#090d1c] sm:py-24 lg:py-32">
          <div  aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-6 -z-10 select-none text-center text-[6rem] font-black uppercase leading-none tracking-tighter text-slate-900/[0.035] dark:text-white/[0.03] sm:text-[12rem] lg:text-[17rem]">
            services
          </div>
          {/* Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#3F56F1]/10 blur-3xl dark:bg-[#3F56F1]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#a3ff12]/10 blur-[120px] dark:bg-[#a3ff12]/5"
          />

          <motion.div
            variants={p}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16"
          >
            {/* ---------- Header (left aligned) ---------- */}
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div>
                <motion.span
                  variants={c}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-[#a3ff12]"
                >
                  <span className="size-1.5 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]" />
                  Our services
                </motion.span>
                <motion.h2
                  id="services-heading"
                  variants={c}
                  className="mt-6 max-w-4xl text-5xl font-bold leading-[1.02] tracking-[-0.04em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl"
                >
                  Services built around how you work.
                </motion.h2>
              </div>

              <motion.p
                variants={c}
                className="max-w-md text-base leading-7 text-slate-600 dark:text-neutral-400 sm:text-lg lg:justify-self-end"
              >
                Pick a platform to see what we set up, customise and connect,
                from the first build to the integrations that keep it running.
              </motion.p>
            </div>

            {/* ---------- Tabs + controls ---------- */}
            <motion.div
              variants={c}
              className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:mt-16"
            >
              <div
                role="tablist"
                aria-label="Service categories"
                onKeyDown={onTabKeyDown}
                className="no-scrollbar flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-black/5 bg-white p-1.5 dark:border-white/10 dark:bg-white/5"
              >
                {tabs.map((t) => {
                  const selected = active === t.id;
                  return (
                    <button
                      key={t.id}
                      id={`services-tab-${t.id}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls="services-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(t.id)}
                      className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors sm:px-6 ${focusRing} ${
                        selected
                          ? "text-white dark:text-slate-950"
                          : "text-slate-600 hover:text-slate-950 dark:text-neutral-400 dark:hover:text-white"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="services-tab-pill"
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                          className="absolute inset-0 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        {t.label}
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                            selected
                              ? "bg-white/20 dark:bg-slate-950/15"
                              : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-neutral-400"
                          }`}
                        >
                          {countFor(t.id)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous services"
                  className={`svc-prev ${navBtn}`}
                >
                  <ArrowLeft size={20} />
                </button>
                <button
                  type="button"
                  aria-label="Next services"
                  className={`svc-next ${navBtn}`}
                >
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/services"
                  className={`group ml-2 hidden h-12 items-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-bold text-white transition-colors hover:bg-[#3F56F1] dark:bg-white dark:text-slate-950 dark:hover:bg-[#a3ff12] sm:inline-flex ${focusRing}`}
                >
                  View all
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </motion.div>

            {/* ---------- Carousel (bleeds off the right edge) ---------- */}
            <motion.div
              variants={c}
              id="services-panel"
              role="tabpanel"
              aria-labelledby={`services-tab-${active}`}
              className="services-swiper mt-10"
            >
              {/* key remounts Swiper when the tab changes so slides/nav reset cleanly */}
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <Swiper
                  modules={[Navigation, Pagination, A11y, Autoplay]}
                  slidesPerView={1.1}
                  spaceBetween={20}
                  speed={700}
                  grabCursor
                  loop
                  navigation={{ prevEl: ".svc-prev", nextEl: ".svc-next" }}
                  autoplay={
                    reduce
                      ? false
                      : {
                          delay: 3000,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                        }
                  }
                  pagination={{ clickable: true, el: ".svc-pagination" }}
                  breakpoints={{
                    640: { slidesPerView: 1.5, spaceBetween: 24 },
                    900: { slidesPerView: 2, spaceBetween: 24 },
                    1280: { slidesPerView: 2.5, spaceBetween: 28 },
                    1600: { slidesPerView: 3, spaceBetween: 28 },
                  }}
                  className="!overflow-visible !py-2"
                >
                  {visible.map((s) => (
                    <SwiperSlide key={s.id} className="!h-auto">
                      <Link
                        href={s.link}
                        className={`group relative flex h-[480px] w-full flex-col justify-between overflow-hidden rounded-[2rem] bg-slate-900 p-7 text-white sm:h-[560px] sm:p-9 lg:h-[620px] ${focusRing}`}
                      >
                        <Image
                          src={s.image}
                          alt=""
                          fill
                          sizes="(min-width: 1600px) 30vw, (min-width: 1280px) 36vw, (min-width: 900px) 45vw, 90vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/10"
                        />

                        {/* Top: icon chip + platform tag */}
                        <div className="relative z-10 flex items-start justify-between">
                          <span className="grid size-14 place-items-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-md">
                            <s.icon size={24} strokeWidth={1.75} />
                          </span>
                          <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold backdrop-blur-md">
                            {categoryLabel[s.category]}
                          </span>
                        </div>

                        {/* Bottom: text + arrow */}
                        <div className="relative z-10">
                          <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                            {s.title}
                          </h3>
                          <p className="mt-4 max-w-sm text-base leading-7 text-slate-200">
                            {s.desc}
                          </p>
                          <span className="mt-8 inline-flex items-center gap-3 text-sm font-semibold">
                            Learn more
                            <span className="grid size-11 place-items-center rounded-full bg-white text-slate-950 transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#a3ff12]">
                              <ArrowUpRight size={18} />
                            </span>
                          </span>
                        </div>
                      </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </motion.div>

              <div
                className="svc-pagination mt-10 flex min-h-2 items-center gap-2"
                aria-label="Services carousel pagination"
              />
            </motion.div>
          </motion.div>

          <style jsx global>{`
            .svc-pagination .swiper-pagination-bullet {
              width: 8px;
              height: 8px;
              margin: 0 !important;
              border-radius: 9999px;
              background: #94a3b8;
              opacity: 0.5;
              transition:
                width 0.3s ease,
                background 0.3s ease,
                opacity 0.3s ease;
            }
            .svc-pagination .swiper-pagination-bullet-active {
              width: 28px;
              background: #3f56f1;
              opacity: 1;
            }
            .dark .svc-pagination .swiper-pagination-bullet-active {
              background: #a3ff12;
            }
          `}</style>
        </div>
      </motion.section>
    </div>
  );
}
