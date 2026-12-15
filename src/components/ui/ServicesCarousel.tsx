"use client";

import { KeyboardEvent, useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/Link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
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
import { AppsMark, WebMark, type IconLike } from "@/components/ui/ServiceMarks";

/* ---------------- Data ---------------- */
/* Cards come from siteConfig.services. */
const services = siteConfig.services;
type Category = (typeof services)[number]["category"];

const categoryLabel: Record<Category, string> = {
  zoho: "Zoho",
  salesforce: "Salesforce",
  development: "Development",
  automation: "Business Automation & AI",
};

/* What fills each card's visual panel: the platform's own logo, or a line
   icon for our own development services. A service can override the
   platform logo by adding a `logo` path to its entry in site-config. */
const platformLogo: Partial<Record<Category, string>> = {
  zoho: "/assets/img/zoho.svg",
  salesforce: "/assets/img/salesforce-original.svg",
};
const serviceIcon: Record<string, IconLike> = {
  "website-development": WebMark,
  "custom-development": AppsMark,
};

/* Shorter names for the icon lockup, so it stays on one line like the others */
const lockupTitle: Record<string, string> = {
  "custom-development": "Custom Software",
};

/** The service's own logo (with an optional dark-mode version), else the platform logo. */
function logoFor(s: (typeof services)[number]) {
  const own = "logo" in s ? (s.logo as string) : undefined;
  const dark = "darkLogo" in s ? (s.darkLogo as string) : undefined;
  return { light: own ?? platformLogo[s.category], dark };
}

const tabs = [
  { id: "all", label: "All services" },
  { id: "zoho", label: "Zoho" },
  { id: "salesforce", label: "Salesforce" },
  { id: "development", label: "Development" },
  { id: "automation", label: "Automation & AI" },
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
      className={`scroll-mt-4 overflow-x-clip border-t border-line ${sectionY}`}
    >
      <div className={wrap}>
        {/* Header */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <Label>Our services</Label>
            <Heading id="services-heading" className={`mt-4 max-w-3xl ${h2}`}>
              Platforms, software and automation, under one <Serif>team</Serif>
            </Heading>
          </div>
          <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
            Zoho and Salesforce implementation, custom software and websites,
            and the business automation and AI that connect them.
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
                  className={`relative isolate flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-200 ${focusRing} ${
                    selected
                      ? "text-white"
                      : "text-fg-2 hover:bg-raised hover:text-fg"
                  }`}
                >
                  {/* Liquid pill: one blue blob shared by every tab. It
                      slides to the selected tab on a soft spring, and the
                      inner layer squashes and stretches as it lands. */}
                  {selected && (
                    <motion.span
                      aria-hidden="true"
                      layoutId="services-tab-pill"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 320,
                              damping: 24,
                              mass: 0.9,
                            }
                      }
                      className="absolute inset-0 -z-10"
                    >
                      <motion.span
                        key={t.id}
                        initial={
                          reduce ? false : { scaleX: 1.12, scaleY: 0.82 }
                        }
                        animate={{ scaleX: 1, scaleY: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 11,
                          mass: 0.6,
                        }}
                        className="block size-full rounded-full bg-brand"
                      />
                    </motion.span>
                  )}
                  {t.label}
                  <span
                    className={`font-mono text-xs tabular-nums transition-colors duration-200 ${
                      selected ? "text-white/75" : "text-fg-3"
                    }`}
                  >
                    {countFor(t.id)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous services"
              className={`svc-prev ${navBtn}`}
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Next services"
              className={`svc-next ${navBtn}`}
            >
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
          {/* key remounts Swiper when the tab changes so slides/nav reset cleanly.
              The track starts on the content column and runs out to the
              viewport's right edge, so there's always a card peeking in. */}
          <motion.div
            key={active}
            className="mr-[calc(50%-50vw)]"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <Swiper
              modules={[Navigation, Pagination, A11y, Autoplay]}
              // Auto-advances every 2.5s; pauses while the pointer is over it,
              // keeps going after a manual swipe, and is off for reduced motion
              autoplay={
                reduce
                  ? false
                  : {
                      delay: 2500,
                      pauseOnMouseEnter: true,
                      disableOnInteraction: false,
                    }
              }
              slidesPerView={1.3}
              spaceBetween={16}
              speed={500}
              grabCursor
              // Loop needs enough slides to fill both sides; short tabs don't loop
              loop={visible.length > 4}
              navigation={{ prevEl: ".svc-prev", nextEl: ".svc-next" }}
              pagination={{ clickable: true, el: ".svc-pagination" }}
              breakpoints={{
                640: { slidesPerView: 2.2, spaceBetween: 16 },
                900: { slidesPerView: 3.2, spaceBetween: 16 },
                1280: { slidesPerView: 4.2, spaceBetween: 20 },
                1600: { slidesPerView: 4.8, spaceBetween: 20 },
                1920: { slidesPerView: 5.6, spaceBetween: 20 },
              }}
            >
              {visible.map((s) => (
                <SwiperSlide key={s.id} className="!h-auto">
                  <Link
                    href={s.link}
                    className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-sheet p-1.5 transition-colors duration-300 hover:border-transparent focus-visible:border-transparent ${focusRing}`}
                  >
                    {/* Hover colour: brand blue with soft blurred light,
                        fading in behind the card; the text turns white */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 bg-brand opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    >
                      <span className="absolute -right-16 -top-16 size-48 rounded-full bg-sky-300/50 blur-3xl" />
                      <span className="absolute -bottom-20 -left-12 size-56 rounded-full bg-indigo-900/60 blur-3xl" />
                      <span className="absolute bottom-6 right-4 size-24 rounded-full bg-white/20 blur-2xl" />
                    </span>

                    <LogoPanel service={s} />
                    <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
                      <span className="text-[13px] text-fg-3 transition-colors duration-300 group-hover:text-white/70 group-focus-visible:text-white/70">
                        {categoryLabel[s.category]}
                      </span>
                      <h3 className="mt-1 text-lg font-medium tracking-[-0.01em] text-fg transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[21px] text-fg-2 transition-colors duration-300 group-hover:text-white/85 group-focus-visible:text-white/85">
                        {s.desc}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium text-fg transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                        Learn more
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.5}
                          className="text-fg-3 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white group-focus-visible:text-white"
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

/* Visual panel: the service's logo (or icon) centred on a quiet surface. */
function LogoPanel({ service }: { service: (typeof services)[number] }) {
  const logo = logoFor(service);
  const Icon = serviceIcon[service.id];
  return (
    <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-[14px] bg-canvas">
      <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none">
        {service.category === "salesforce" && !("logo" in service) ? (
          /* Salesforce doesn't publish per-cloud logo files, so build a
             lockup like Zoho's: the official cloud mark + the product name */
          <span className="flex items-center gap-2.5">
            <Image
              src={platformLogo.salesforce!}
              alt=""
              width={140}
              height={98}
              className="h-18 w-auto object-contain"
            />
            <span className="flex flex-col leading-none text-fg">
              <span className="text-xs font-medium">Salesforce</span>
              <span className="mt-0.5 text-base font-semibold tracking-[-0.01em]">
                {service.title}
              </span>
            </span>
          </span>
        ) : logo.light ? (
          <>
            <Image
              src={logo.light}
              alt={`${service.title} logo`}
              width={240}
              height={90}
              className={`h-18 w-auto object-contain ${logo.dark ? "dark:hidden" : ""}`}
            />
            {logo.dark && (
              <Image
                src={logo.dark}
                alt={`${service.title} logo`}
                width={240}
                height={90}
                className="hidden h-18 w-auto object-contain dark:block"
              />
            )}
          </>
        ) : (
          /* Our own services have no product logo, so build a lockup at the
             same size as the platform ones: brand-tinted icon tile + name */
          Icon && (
            <span className="flex items-center gap-3">
              <span className="grid size-16 place-items-center rounded-2xl border border-line bg-white text-brand dark:border-transparent">
                <Icon size={40} aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-none text-fg">
                <span className="text-xs font-medium">SRG Digi World</span>
                <span className="mt-0.5 whitespace-nowrap text-base font-semibold tracking-[-0.01em]">
                  {lockupTitle[service.id] ?? service.title}
                </span>
              </span>
            </span>
          )
        )}
      </div>
    </div>
  );
}
