"use client";

import { KeyboardEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { motion, useReducedMotion } from "framer-motion";
import {
  EASE,
  focusRing,
  h2,
  Label,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import { Heading } from "./motion-kit";

import { siteConfig } from "@/data/site-config";

import "swiper/css";
import "swiper/css/pagination";

/* ---------------- Data ---------------- */
/* Cards come from siteConfig.services. */
const services = siteConfig.services;
type Category = (typeof services)[number]["category"];

const categoryLabel: Record<Category, string> = {
  zoho: "Zoho",
  salesforce: "Salesforce",
};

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

/* ---------------- Styles ---------------- */
const navBtn = `grid size-10 place-items-center rounded-full border border-line text-fg transition-colors duration-150 hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`;

/* ---------------- Component ---------------- */
export function ServicesCarousel() {
  const reduce = useReducedMotion();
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

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className={`scroll-mt-4 border-t border-line ${sectionY}`}
    >
      <div className={wrap}>
        {/* Header */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <Label>Our services</Label>
            <Heading id="services-heading" className={`mt-4 max-w-3xl ${h2}`}>
              What we set up, customise and <Serif>connect</Serif>
            </Heading>
          </div>
          <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
            Pick a platform to see what we set up, customise and connect, from
            the first build to the integrations that keep it running.
          </p>
        </div>

        {/* Tabs + controls */}
        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
          <div
            role="tablist"
            aria-label="Service categories"
            onKeyDown={onTabKeyDown}
            className="no-scrollbar flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-line p-1"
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
                  className={`flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-150 ${focusRing} ${
                    selected
                      ? "bg-fg text-canvas"
                      : "text-fg-2 hover:bg-raised hover:text-fg"
                  }`}
                >
                  {t.label}
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      selected ? "text-canvas/70" : "text-fg-3"
                    }`}
                  >
                    {countFor(t.id)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button type="button" aria-label="Previous services" className={`svc-prev ${navBtn}`}>
              <ArrowLeft size={16} strokeWidth={1.5} />
            </button>
            <button type="button" aria-label="Next services" className={`svc-next ${navBtn}`}>
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
            <Link
              href="/services"
              className={`ml-2 hidden h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-fg transition-colors duration-150 hover:bg-raised sm:inline-flex ${focusRing}`}
            >
              View all
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        {/* Carousel (bleeds off the right edge) */}
        <div
          id="services-panel"
          role="tabpanel"
          aria-labelledby={`services-tab-${active}`}
          className="mt-8"
        >
          {/* key remounts Swiper when the tab changes so slides/nav reset cleanly */}
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <Swiper
              modules={[Navigation, Pagination, A11y, Autoplay]}
              // Auto-advances every 3.5s; pauses while the pointer is over it,
              // keeps going after a manual swipe, and is off for reduced motion
              autoplay={
                reduce
                  ? false
                  : { delay: 3500, pauseOnMouseEnter: true, disableOnInteraction: false }
              }
              slidesPerView={1.1}
              spaceBetween={16}
              speed={700}
              grabCursor
              loop
              navigation={{ prevEl: ".svc-prev", nextEl: ".svc-next" }}
              pagination={{ clickable: true, el: ".svc-pagination" }}
              breakpoints={{
                640: { slidesPerView: 1.5, spaceBetween: 16 },
                900: { slidesPerView: 2, spaceBetween: 24 },
                1280: { slidesPerView: 2.5, spaceBetween: 24 },
                1600: { slidesPerView: 3, spaceBetween: 24 },
              }}
              className="!overflow-visible"
            >
              {visible.map((s) => (
                <SwiperSlide key={s.id} className="!h-auto">
                  <Link
                    href={s.link}
                    className={`group flex h-full flex-col rounded-3xl border border-line bg-sheet p-2 transition-colors duration-150 hover:border-fg/20 ${focusRing}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-raised">
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="(min-width: 1600px) 30vw, (min-width: 1280px) 36vw, (min-width: 900px) 45vw, 90vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
                      <span className="text-sm text-fg-3">{categoryLabel[s.category]}</span>
                      <h3 className="mt-1 text-2xl font-medium tracking-[-0.02em] text-fg">
                        {s.title}
                      </h3>
                      <p className="mt-3 max-w-sm text-[15px] leading-[22px] text-fg-2">
                        {s.desc}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-fg">
                        Learn more
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.5}
                          className="text-fg-3 transition-colors duration-150 group-hover:text-fg"
                        />
                      </span>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          <div
            className="svc-pagination mt-8 flex min-h-2 items-center gap-2"
            aria-label="Services carousel pagination"
          />
        </div>
      </div>

      <style jsx global>{`
        .svc-pagination .swiper-pagination-bullet {
          width: 6px;
          height: 6px;
          margin: 0 !important;
          border-radius: 3px;
          background: var(--srg-fg-3);
          opacity: 0.4;
          transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .svc-pagination .swiper-pagination-bullet-active {
          background: var(--srg-fg);
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
