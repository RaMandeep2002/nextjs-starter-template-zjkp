"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  ArrowUpRight,
  Settings,
  Cloud,
  ChevronRight,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, A11y, Autoplay } from "swiper/modules";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";
import { Container } from "../layout/layoutsection";

const services_cu = [
  {
    id: "01",
    title: "Zoho Creator",
    desc: "Sed ut perspiciatis unde is voluptatem accusant",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "02",
    title: "Zoho One",
    desc: "Sed ut perspiciatis unde is voluptatem accusant",
    icon: Settings,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "03",
    title: "Zoho CRM",
    desc: "Sed ut perspiciatis unde is voluptatem accusant",
    icon: Cloud,
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "04",
    title: "Zoho Analytics",
    desc: "Sed ut perspiciatis unde is voluptatem accusant",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800",
  },
];


export function ServicesCarousel() {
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
    <div ref={sectionRef} className="relative">
      <motion.section
         style={
          shouldAnimate
            ? { scale, opacity, borderRadius }
            : { borderRadius: "2.5rem" }
        }
        className="relative isolate mx-auto my-8 w-[calc(100%-2rem)] max-w-560 overflow-hidden bg-[#f7f5f0] py-16 dark:bg-[#090d1c] sm:py-20 lg:py-24 will-change-transform"
      >
        {/* Background decoration */}
        <div className="pointer-events-none absolute right-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-3xl dark:bg-blue-900/10" />

        <div className="pointer-events-none absolute -bottom-10 right-0 -z-10 select-none text-[12rem] font-black leading-none tracking-tighter text-black/[0.04] dark:text-gray-200/[0.04] sm:text-[18rem] md:text-[24rem]">
          Services
        </div>

        <Container>
          {/* Header */}
          <div className="mb-12 flex flex-col justify-between gap-8 md:mb-14 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-500">
                Our Most Premium Services
              </span>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#0f172a] dark:text-white sm:text-5xl lg:text-[clamp(3.25rem,5vw,5rem)]">
                Most Experienced <br /> Our Services
              </h2>
            </div>

            <Link
              href="/services"
              className="group inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-blue-700 px-8 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl dark:bg-[#a3ff12] dark:text-[#080b16] dark:hover:bg-[#b7ff45]"
            >
              Explore Our Services
              <ChevronRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Container>

        {/* Swiper Carousel */}
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="services-swiper relative overflow-hidden px-1">
            <Swiper
              modules={[Pagination, A11y, Autoplay]}
              slidesPerView={1}
              spaceBetween={24}
              speed={700}
              grabCursor
              watchOverflow
              loop={services_cu.length > 3}
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                el: ".services-pagination",
              }}
              breakpoints={{
                640: { slidesPerView: 1.2, spaceBetween: 24 },
                768: { slidesPerView: 2, spaceBetween: 24 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
              }}
              className="!overflow-hidden !px-0.5 !py-4"
            >
              {services_cu.map((service, index) => (
                <SwiperSlide key={service.id} className="h-auto">
                  <Link
                    href={`/services/${service.id}`}
                    className="group relative flex h-[420px] w-full overflow-hidden rounded-2xl border border-black/[0.04] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] sm:h-[460px] dark:border-white/10 dark:bg-[#111827]"
                  >
                    {/* Left Content Panel */}
                    <div className="relative z-10 flex w-[58%] shrink-0 flex-col justify-between bg-white px-5 py-8 sm:px-8 sm:py-10 dark:bg-[#111827]">
                      {/* Decorative Icon */}
                      <div className="text-blue-600 transition-transform duration-500 group-hover:scale-110 dark:text-[#a3ff12]">
                        <service.icon size={48} strokeWidth={1.2} />
                      </div>

                      {/* Service Information */}
                      <div className="relative z-10">
                        <span className="mb-2 block text-xl font-bold tracking-tight text-blue-600 dark:text-[#a3ff12]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <h3 className="mb-3 text-[22px] font-extrabold uppercase leading-[1.15] tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-[#a3ff12]">
                          {service.title}
                        </h3>

                        <p className="max-w-[200px] text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                          {service.desc}
                        </p>
                      </div>
                    </div>

                    {/* Right Image Panel */}
                    <div className="absolute inset-y-0 right-0 w-[42%] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 639px) 45vw, (max-width: 1023px) 40vw, 15vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      {/* Gradient overlay to blend image into text */}
                      {/* <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent dark:from-[#111827]" /> */}
                    </div>

                    {/* Floating Center Arrow */}
                    <div className="absolute left-[58%] top-1/2 z-20 flex h-24 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f5f2ed] text-slate-800 shadow-[-4px_0_15px_rgba(0,0,0,0.05)] transition-all duration-300 group-hover:w-14 group-hover:bg-blue-700 group-hover:text-white sm:h-[110px] sm:w-[54px] dark:bg-[#1f2937] dark:text-white dark:group-hover:bg-[#a3ff12] dark:group-hover:text-[#080b16]">
                      <ArrowUpRight
                        size={22}
                        strokeWidth={1.8}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>

            <div
              className="services-pagination mt-10 flex min-h-3 items-center justify-center gap-1.5"
              aria-label="Services carousel pagination"
            />
          </div>
        </div>
      </motion.section>
    </div>
  );
}
