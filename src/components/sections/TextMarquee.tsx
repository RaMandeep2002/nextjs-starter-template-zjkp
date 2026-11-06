"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const items = ["Zoho", "Salesforce", "Web Development", "Custom Apps"];
const repeated = [...items, ...items, ...items, ...items]; // Ensure it's long enough

export default function TextMarquee() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Handle Drag Start
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
  };

  // Handle Drag Move
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Multiplier to make dragging faster
    trackRef.current.scrollLeft = scrollLeft - walk;
  };

  // Handle Drag End
  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative w-full overflow-hidden border-y border-black/5 p-2 bg-white py-10 dark:border-white/5 dark:bg-[#070a14]">
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent dark:from-[#070a14]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent dark:from-[#070a14]" />

      {/* Marquee track wrapper */}
      <div 
        className="group flex overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      >
        <ul 
          ref={trackRef}
          className={`flex w-max items-center group-hover:[animation-play-state:paused] ${
            isDragging ? "[animation-play-state:paused]" : "animate-marquee"
          }`}
          style={{
            // Disable native scroll snapping/behavior while dragging to make it feel natural
            scrollBehavior: isDragging ? "auto" : "smooth",
          }}
        >
          {repeated.map((label, i) => (
            <li
              key={`${label}-${i}`}
              className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8 pointer-events-none"
            >
              <span className="flex items-center">
                <Image
                  src="/assets/img/validated_svg.svg"
                  alt=""
                  width={28}
                  height={28}
                  aria-hidden
                  className="h-6 w-6 opacity-80 dark:invert sm:h-7 sm:w-7"
                />
              </span>
              <span className="whitespace-nowrap text-4xl font-bold uppercase tracking-tight text-neutral-900 dark:text-white sm:text-3xl md:text-6xl">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        :global(.animate-marquee) {
          animation: marquee 70s linear infinite;
        }
      `}</style>
    </div>
  );
}