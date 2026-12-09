"use client";

import Image from "next/image";
import { LogoMarquee } from "../ui/LogoMarquee";
import { Heading } from "../ui/motion-kit";
import { clients } from "@/data/clients";
import { h2, Label, sectionY, Serif, wrap } from "./home-ui";

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* Client logos on tiles in one endless strip: white tiles in light mode,
   dark tiles in dark mode, where each logo with dark ink swaps to its
   light-ink copy (see darkLogo in data/clients). The strip pauses on hover;
   it stands still for reduced motion. */
export default function ClientLogos() {
  return (
    <section aria-labelledby="clients-heading" className={`overflow-hidden ${sectionY}`}>
      <div className={`${wrap} text-center`}>
        <Label>Our clients</Label>
        <Heading id="clients-heading" className={`mx-auto mt-4 max-w-4xl text-balance ${h2}`}>
          Trusted by Businesses. Driven by <Serif>Success.</Serif>
        </Heading>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-[30px] text-fg-2">
          Proud to partner with businesses across industries, helping them grow
          through technology and innovation.
        </p>
      </div>

      <div className="mt-12 lg:mt-16">
        <LogoMarquee
          items={clients}
          speed={45}
          viewportClassName="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          trackClassName="gap-4 py-4 sm:gap-6"
          renderItem={(c, i, hidden) => (
            <li
              key={`${c.name}-${i}`}
              aria-hidden={hidden || undefined}
              className="group/logo shrink-0"
            >
              <div
                className={`grid h-24 w-48 place-items-center rounded-2xl border border-line bg-[#fff] px-6 dark:bg-sheet shadow-[0_6px_20px_-12px_rgba(15,23,42,0.25)] transition-[translate,box-shadow,border-color] duration-300 ${ease} group-hover/logo:-translate-y-1 group-hover/logo:border-brand/30 group-hover/logo:shadow-[0_16px_32px_-16px_rgba(63,86,241,0.45)] motion-reduce:transition-none motion-reduce:group-hover/logo:translate-y-0 sm:h-28 sm:w-56 dark:border-white/10`}
              >
                <Image
                  src={c.logo}
                  alt={hidden ? "" : c.name}
                  width={c.width}
                  height={c.height}
                  sizes="176px"
                  className={`max-h-12 w-auto max-w-full object-contain sm:max-h-14 ${c.darkLogo ? "dark:hidden" : ""}`}
                />
                {c.darkLogo && (
                  <Image
                    src={c.darkLogo}
                    alt={hidden ? "" : c.name}
                    width={c.width}
                    height={c.height}
                    sizes="176px"
                    className="hidden max-h-12 w-auto max-w-full object-contain sm:max-h-14 dark:block"
                  />
                )}
              </div>
            </li>
          )}
        />
      </div>
    </section>
  );
}
