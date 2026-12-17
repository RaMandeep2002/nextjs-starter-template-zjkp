import Image from "next/image";
import type { ComponentType } from "react";

/* Our own marks for the two services that have no platform logo: website
   development and custom software. Full-colour images with a transparent
   background (public/assets/services). They take the same props as a lucide
   icon, so they drop into any icon slot; colour classes have no effect. On
   hover the mark lifts a touch. */

type MarkProps = {
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
};

/** Anything that fits an icon slot: a lucide icon or one of these marks. */
export type IconLike = ComponentType<MarkProps>;

const move =
  "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:-translate-y-px group-hover/item:-translate-y-px";

function markImage(src: string) {
  function Mark({ size = 24, className }: MarkProps) {
    const px = typeof size === "number" ? size : Number.parseFloat(size) || 24;
    return (
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        width={px}
        height={px}
        draggable={false}
        className={`object-contain ${move} ${className ?? ""}`}
      />
    );
  }
  return Mark;
}

/** Website development: a browser window with a code tag. */
export const WebMark = markImage("/assets/services/website-development.webp");

/** Custom software: gears with code braces. */
export const AppsMark = markImage("/assets/services/custom-development.webp");
