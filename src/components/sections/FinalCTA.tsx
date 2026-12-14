"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Serif, SwapCta } from "./home-ui";
import { Heading, Rise } from "../ui/motion-kit";

const assurances = [
  "No commitment required",
  "Response within 24 hours",
  "Free first consultation",
];

/* Closing call to action. Used on the home, services and service pages.
   The one brand-blue surface on the page: everything above it stays on
   the neutral ramp, so the invitation is the last and loudest thing. */
export default function FinalCta() {
  return (
    <section
      aria-labelledby="cta-heading"
      data-final-cta
      className="px-2 pb-24 pt-8 sm:px-4 lg:px-6 lg:pb-32"
    >
      <div className="relative isolate mx-auto max-w-[1800px] overflow-hidden rounded-[28px] bg-brand px-6 py-20 text-white sm:px-12 lg:rounded-[40px] lg:px-16 lg:py-32">
        {/* Background, as on the featured partner card: the fluid photo
            blended into the blue, soft light top-right, depth bottom-left */}
        <Image
          src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&q=75"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-40 mix-blend-soft-light dark:opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_100%_0%,rgba(255,255,255,0.14)_0%,transparent_55%),linear-gradient(160deg,transparent_40%,rgba(20,30,120,0.45)_100%)]"
        />
        <Heading
          id="cta-heading"
          className="max-w-5xl text-balance text-[clamp(2.5rem,6vw,6rem)] font-medium leading-[1] tracking-[-0.04em]"
        >
          Tell us what you want to <Serif tone="text-white">improve</Serif>
        </Heading>

        <Rise
          delay={0.15}
          className="mt-14 grid gap-10 border-t border-white/20 pt-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16"
        >
          <div>
            <p className="max-w-md text-lg leading-[30px] text-white/90 lg:text-xl lg:leading-[32px]">
              We&apos;ll help you find the right technology approach.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {assurances.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-2 text-[15px] text-white/90"
                >
                  <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <SwapCta href="/contact" tone="inverse">
              Book a consultation
            </SwapCta>
            {siteConfig.email && (
              <a
                href={`mailto:${siteConfig.email}`}
                className="group/mail inline-flex items-center gap-1.5 rounded text-[15px] font-medium text-white underline decoration-white/40 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                or email {siteConfig.email}
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover/mail:-translate-y-0.5 group-hover/mail:translate-x-0.5 motion-reduce:transition-none"
                />
              </a>
            )}
          </div>
        </Rise>
      </div>
    </section>
  );
}
