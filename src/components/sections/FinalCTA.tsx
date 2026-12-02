"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { focusRing, Serif } from "./home-ui";
import { Heading, Rise } from "../ui/motion-kit";

const assurances = [
  "No commitment required",
  "Response within 24 hours",
  "Free first consultation",
];

/* Closing call to action. Used on the home, services and service pages. */
export default function FinalCta() {
  return (
    <section
      aria-labelledby="cta-heading"
      data-final-cta
      className="px-4 pb-24 pt-8 sm:px-6 lg:pb-32"
    >
      <div className="mx-auto max-w-[1600px] rounded-3xl border border-line bg-sheet dark:bg-canvas px-6 py-20 sm:px-12 lg:px-16 lg:py-28">
        <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <Heading
            id="cta-heading"
            className="text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[5.5rem]"
          >
            Tell us where you&apos;re <Serif>headed</Serif>
          </Heading>

          <Rise delay={0.2}>
            <p className="max-w-md text-lg leading-[30px] text-fg-2">
              We&apos;ll help you find the clearest way forward, with
              architecture that grows with you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/contact"
                className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.175rem] transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${focusRing}`}
              >
                {/* Text pill */}
                <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
                  Book a free consultation
                </span>
                {/* Separate arrow circle. On hover it slides from the right end to the
                               left end while the padding carries the text pill right, so the
                               two swap places; the arrow inside swaps too. Width stays the
                               same (3.375rem = 48px circle + 6px gap). */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-[calc(100%-3rem)] grid size-12 place-items-center overflow-hidden rounded-full bg-amber-300 text-neutral-900 transition-[left,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:left-0 group-hover/cta:bg-amber-400 group-focus-visible/cta:left-0 motion-reduce:transition-none"
                >
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.75}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-6 group-hover/cta:-translate-y-6 motion-reduce:transition-none"
                  />
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.75}
                    className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0 group-hover/cta:translate-y-0 motion-reduce:transition-none"
                  />
                </span>
              </Link>

              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={`group/mail inline-flex max-w-full items-center gap-3 rounded-full border border-line bg-sheet py-1.5 pl-1.5 pr-5 transition-[border-color,background-color,box-shadow] duration-200 hover:border-fg/20 hover:bg-raised hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] motion-reduce:transition-none ${focusRing}`}
                >
                  {/* Mail icon */}
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-raised text-fg-2 transition-colors duration-200 group-hover/mail:bg-brand group-hover/mail:text-white dark:bg-canvas"
                  >
                    <Mail size={16} strokeWidth={1.75} />
                  </span>

                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="text-xs text-fg-3">Email us</span>
                    <span className="truncate text-[15px] font-medium text-fg underline decoration-transparent decoration-1 underline-offset-4 transition-[text-decoration-color] duration-200 group-hover/mail:decoration-fg/40">
                      {siteConfig.email}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="-ml-1 shrink-0 text-fg-3 opacity-0 transition-[opacity,transform] duration-200 group-hover/mail:translate-x-0.5 group-hover/mail:-translate-y-0.5 group-hover/mail:opacity-100 motion-reduce:transition-none"
                  />
                </a>
              )}
            </div>
          </Rise>
        </div>

        <ul className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-3 lg:mt-20">
          {assurances.map((a) => (
            <li
              key={a}
              className="flex items-center gap-2 text-[15px] text-fg-2"
            >
              <Check
                size={16}
                strokeWidth={1.5}
                className="shrink-0 text-fg-3"
              />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
