import type { ComponentType } from "react";

/* Our own marks for the two services that have no platform logo: website
   development and custom software. A matched pair: the same window frame,
   one showing a page layout, the other code. Drawn in one colour
   (currentColor) plus a light tint of it, so they read in blue on a white
   chip and in white on a blue card. They take the same props as a lucide
   icon, so they drop into any icon slot. On hover the content moves a
   touch: the page block lifts, the code brackets spread. */

type MarkProps = {
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
};

/** Anything that fits an icon slot: a lucide icon or one of these marks. */
export type IconLike = ComponentType<MarkProps>;

const move =
  "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/* The shared frame: a window with a tinted body, a title bar and two dots */
function Frame() {
  return (
    <>
      <rect
        x="4.5"
        y="7.5"
        width="31"
        height="25"
        rx="4.5"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <rect
        x="4.5"
        y="7.5"
        width="31"
        height="25"
        rx="4.5"
        stroke="currentColor"
        strokeWidth="2.25"
      />
      <path d="M4.5 13.5h31" stroke="currentColor" strokeWidth="2.25" />
      <circle cx="8.5" cy="10.5" r="1.1" fill="currentColor" />
      <circle cx="12" cy="10.5" r="1.1" fill="currentColor" />
    </>
  );
}

/** Website development: a browser window with a page layout. */
export function WebMark({ size = 24, className }: MarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <Frame />
      <rect
        x="9.5"
        y="17.5"
        width="9.5"
        height="10.5"
        rx="2"
        fill="currentColor"
        className={`${move} group-hover:-translate-y-px group-hover/item:-translate-y-px`}
      />
      <path
        d="M23 19h8M23 23h8M23 27h5"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Custom software: a code window. */
export function AppsMark({ size = 24, className }: MarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <Frame />
      <g
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M15.5 19 11.5 23l4 4"
          className={`${move} group-hover:-translate-x-px group-hover/item:-translate-x-px`}
        />
        <path
          d="M24.5 19l4 4-4 4"
          className={`${move} group-hover:translate-x-px group-hover/item:translate-x-px`}
        />
        <path d="M21.6 17.5l-3.2 11" />
      </g>
    </svg>
  );
}
