"use client";

import Link from "@/components/ui/Link";
import type { PointerEvent, ReactNode } from "react";

/* A link card with a soft light that follows the pointer. The position is
   written to CSS variables, so moving the pointer causes no re-render. */
export default function SpotlightCard({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  function onPointerMove(e: PointerEvent<HTMLAnchorElement>) {
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - box.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - box.top}px`);
  }

  return (
    <Link
      href={href}
      onPointerMove={onPointerMove}
      className={`group relative isolate overflow-hidden ${className}`}
    >
      {/* The light: a faint brand tint on the surface, and a brighter one
          on the border, both centred on the pointer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
        style={{
          background:
            "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgb(63 86 241 / 0.07), transparent 70%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
        style={{
          padding: 1,
          background:
            "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgb(63 86 241 / 0.55), transparent 70%)",
          /* Keep only the 1px ring: the padding box minus the content box */
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
        }}
      />
      {children}
    </Link>
  );
}
