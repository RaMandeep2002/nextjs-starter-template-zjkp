"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cloud,
  Settings,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { motion, useReducedMotion, type Variants } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";

const EASE = [0.22, 1, 0.36, 1] as const;

const services_cu = [
  {
    id: "01",
    title: "Zoho Creator",
    desc: "Custom apps built on low-code, shaped around how your team works.",
    icon: Briefcase,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "02",
    title: "Zoho One",
    desc: "One suite to run sales, finance, support and operations together.",
    icon: Settings,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "03",
    title: "Zoho CRM",
    desc: "Set up, automate and integrate your CRM so deals keep moving.",
    icon: Cloud,
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "04",
    title: "Zoho Analytics",
    desc: "Dashboards and reports that turn your data into clear decisions.",
    icon: Briefcase,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800",
  },
];

const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const child: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const still: Variants = { hidden: { opacity: 1 }, show: { opacity: 1 } };

const navBtn =
  "grid size-12 place-items-center rounded-full border border-slate-300 bg-white text-slate-800 transition-colors hover:border-[#3F56F1] hover:bg-[#3F56F1] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[#a3ff12] dark:hover:bg-[#a3ff12] dark:hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

export function ServicesCarousel() {
  const reduce = useReducedMotion();
  const p = reduce ? still : parent;
  const c = reduce ? still : child;

  return (
    <section
      aria-labelledby="services-heading"
      className="relative isolate mx-auto my-8 w-[calc(100%-2rem)] max-w-560 overflow-hidden rounded-[2.5rem] bg-[#f7f5f0] py-16 dark:bg-[#090d1c] sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#3F56F1]/10 blur-3xl dark:bg-[#3F56F1]/20"
      />

      <motion.div
        variants={p}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14"
      >
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-14 md:flex-row md:items-end">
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
              className="mt-5 max-w-2xl text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl lg:text-6xl"
            >
              Services built around how you work.
            </motion.h2>
          </div>

          <motion.div variants={c} className="flex items-center gap-3">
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
              className="group ml-2 hidden h-12 items-center gap-2 rounded-full bg-[#3F56F1] px-6 text-sm font-bold text-white transition-colors hover:bg-[#3347d1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:bg-[#a3ff12] dark:text-slate-950 dark:hover:bg-[#b7ff45] sm:inline-flex"
            >
              All services
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        </div>

        {/* Carousel */}
        <motion.div variants={c} className="services-swiper">
          <Swiper
            modules={[Navigation, Pagination, A11y, Autoplay]}
            slidesPerView={1.08}
            spaceBetween={20}
            speed={700}
            grabCursor
            watchOverflow
            loop={services_cu.length > 3}
            navigation={{ prevEl: ".svc-prev", nextEl: ".svc-next" }}
            autoplay={
              reduce
                ? false
                : {
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            pagination={{ clickable: true, el: ".svc-pagination" }}
            breakpoints={{
              640: { slidesPerView: 1.5, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1100: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="!overflow-hidden !py-2"
          >
            {services_cu.map((s) => (
              <SwiperSlide key={s.id} className="!h-auto">
                <Link
                  href={`/services/${s.id}`}
                  className="group relative flex h-[440px] w-full flex-col justify-between overflow-hidden rounded-3xl bg-slate-900 p-6 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12] sm:h-[480px] sm:p-7"
                >
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1100px) 30vw, (min-width: 768px) 45vw, 90vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Readability gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/10"
                  />

                  {/* Top: icon chip */}
                  <span className="relative z-10 grid size-12 place-items-center rounded-2xl border border-slate-200/80 bg-white/80 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_4px_12px_-4px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-white/15 dark:bg-white/[0.06] dark:shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_4px_12px_-4px_rgba(0,0,0,0.4)]">
                    <s.icon
                      size={22}
                      strokeWidth={1.75}
                      className="text-slate-700 dark:text-slate-200"
                    />
                  </span>

                  {/* Bottom: text + arrow */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-xs text-sm leading-6 text-slate-200">
                      {s.desc}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-3 text-sm font-semibold">
                      Learn more
                      <span className="grid size-10 place-items-center rounded-full bg-white text-slate-950 transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#a3ff12]">
                        <ArrowUpRight size={18} />
                      </span>
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          <div
            className="svc-pagination mt-8 flex min-h-2 items-center justify-center gap-2"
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
    </section>
  );
}
