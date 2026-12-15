"use client";

import type { ReactNode } from "react";
import Link from "@/components/ui/Link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard, Navigation, Pagination } from "swiper/modules";
import { useReducedMotion } from "framer-motion";
import { SlideIn } from "@/components/Motions";
import { focusRing } from "@/components/sections/home-ui";

import "swiper/css";
import "swiper/css/pagination";

/* Swiper marks an unusable arrow with .swiper-button-disabled */
const navBtn = `grid size-11 place-items-center rounded-full border border-line text-fg transition-colors duration-150 hover:bg-raised [&.swiper-button-disabled]:cursor-not-allowed [&.swiper-button-disabled]:opacity-40 ${focusRing}`;

/* A product row as a Swiper carousel, set up like the homepage services
   carousel: heading on the left; previous / next and a "View all" link on
   the right; cards that run off the right edge of the screen; dots below.
   It auto-advances every 3s, pauses while the pointer is over it and loops
   when there are enough cards (otherwise it rewinds to the start). Still
   for reduced motion. The cards are rendered by the (server) page and
   passed in as `slides`. Each carousel's controls use its own id, so two
   on one page never drive each other. */
export function ProductCarousel({
  id,
  title,
  slides,
  viewAll,
}: {
  id: string;
  title: string;
  slides: ReactNode[];
  /** Link to the platform's own page, shown beside the arrows */
  viewAll: { label: string; href: string };
}) {
  const reduce = useReducedMotion();
  // Loop needs enough cards to fill both sides of the widest view
  const loop = slides.length > 6;

  return (
    <div
      id={id}
      className="mt-20 scroll-mt-24 border-t border-line pt-12 lg:mt-28 lg:pt-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SlideIn from="left">
          <h3 className="text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-fg sm:text-4xl lg:text-5xl">
            {title}
          </h3>
        </SlideIn>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" aria-label={`Previous ${title}`} className={`${id}-prev ${navBtn}`}>
            <ArrowLeft size={16} strokeWidth={1.75} />
          </button>
          <button type="button" aria-label={`Next ${title}`} className={`${id}-next ${navBtn}`}>
            <ArrowRight size={16} strokeWidth={1.75} />
          </button>
          <Link
            href={viewAll.href}
            aria-label={viewAll.label}
            className={`group ml-1 inline-flex h-11 items-center gap-2 rounded-full bg-brand pl-5 pr-1.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-brand-hover ${focusRing}`}
          >
            {/* Full label from sm up; "View all" on phones */}
            <span className="sm:hidden">View all</span>
            <span className="hidden sm:inline">{viewAll.label}</span>
            <span
              aria-hidden="true"
              className="relative grid size-8 place-items-center overflow-hidden rounded-full bg-amber-300 text-neutral-900 transition-colors duration-300 group-hover:bg-amber-400"
            >
              <ArrowUpRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5 group-hover:translate-x-5 motion-reduce:transition-none"
              />
              <ArrowUpRight
                size={15}
                strokeWidth={2}
                className="absolute -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:transition-none"
              />
            </span>
          </Link>
        </div>
      </div>

      {/* The track runs from the content column out to the viewport's right
          edge, so a card always peeks in. Padding inside it keeps the cards'
          hover lift from being clipped. */}
      <div className="mt-8 mr-[calc(50%-50vw)] lg:mt-10">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, A11y, Keyboard]}
          navigation={{ prevEl: `.${id}-prev`, nextEl: `.${id}-next` }}
          pagination={{ clickable: true, el: `.${id}-pagination` }}
          autoplay={
            reduce
              ? false
              : { delay: 3000, pauseOnMouseEnter: true, disableOnInteraction: false }
          }
          loop={loop}
          rewind={!loop}
          keyboard={{ enabled: true, onlyInViewport: true }}
          speed={reduce ? 0 : 600}
          grabCursor
          // Narrow cards, like the homepage services carousel: about 300px
          // wide on laptops and desktops, with the next one peeking in
          slidesPerView={1.3}
          spaceBetween={16}
          breakpoints={{
            640: { slidesPerView: 2.3, spaceBetween: 16 },
            900: { slidesPerView: 3.3, spaceBetween: 16 },
            1280: { slidesPerView: 4.3, spaceBetween: 20 },
            1600: { slidesPerView: 4.9, spaceBetween: 20 },
            1920: { slidesPerView: 5.6, spaceBetween: 20 },
          }}
          className="!-ml-2 !pb-4 !pl-2 !pt-2"
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={i} className="!h-auto">
              {slide}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div
        className={`${id}-pagination pc-pagination mt-6 flex min-h-2 items-center gap-2`}
        aria-label={`${title} carousel pagination`}
      />

      <style jsx global>{`
        .pc-pagination .swiper-pagination-bullet {
          width: 6px;
          height: 6px;
          margin: 0 !important;
          border-radius: 3px;
          background: var(--srg-fg-3);
          opacity: 0.4;
          transition: width 300ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 150ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pc-pagination .swiper-pagination-bullet-active {
          width: 20px;
          background: var(--srg-brand);
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
