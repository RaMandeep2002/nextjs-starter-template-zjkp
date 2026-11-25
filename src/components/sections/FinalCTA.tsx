"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { btnPrimary, focusRing, Serif } from "./home-ui";
import { Heading, Rise } from "../ui/motion-kit";

const assurances = [
  "No commitment required",
  "Response within 24 hours",
  "Free first consultation",
];

/* Closing call to action. Used on the home, services and service pages. */
export default function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="px-4 pb-24 pt-8 sm:px-6 lg:pb-32">
      <div className="mx-auto max-w-[1280px] rounded-3xl border border-line bg-canvas px-6 py-20 sm:px-12 lg:px-16 lg:py-28">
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
              <Link href="/contact" className={btnPrimary}>
                Book a free consultation
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </Link>

              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={`rounded-md text-[15px] font-medium text-fg underline decoration-fg/20 decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-fg ${focusRing}`}
                >
                  {siteConfig.email}
                </a>
              )}
            </div>
          </Rise>
        </div>

        <ul className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-3 lg:mt-20">
          {assurances.map((a) => (
            <li key={a} className="flex items-center gap-2 text-[15px] text-fg-2">
              <Check size={16} strokeWidth={1.5} className="shrink-0 text-fg-3" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
