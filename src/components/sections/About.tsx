"use client";

import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowUpRight } from "lucide-react";
import { btnPrimary, focusRing, h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { ClipReveal, Heading, Item, Rise, Stagger } from "../ui/motion-kit";

/* How an engagement runs, taken from the section's own copy. */
const steps = [
  {
    title: "Study",
    text: "We look closely at your brand, your team and how work moves today.",
  },
  {
    title: "Plan",
    text: "We build the plan of action: which platform, which apps, what connects.",
  },
  {
    title: "Build and support",
    text: "We set it up, hand it over, and stay reachable when you need us.",
  },
];

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className={`border-t border-line ${sectionY}`}
    >
      <div
        className={`${wrap} grid items-center gap-16 lg:grid-cols-2 lg:gap-24`}
      >
        {/* Text */}
        <div>
          <Label>About us</Label>
          <Heading id="about-heading" className={`mt-4 ${h2}`}>
            We make business technology feel <Serif>simple</Serif>
          </Heading>
          <p className="mt-6 max-w-xl text-lg leading-[30px] text-fg-2">
            At SRG Digi World, we make technology work around your business.
            From CRM and custom portals to automation and AI, we connect your
            people, systems and data so everyday work gets simpler.
          </p>

          <Stagger as="ol" className="mt-12 border-t border-line">
            {steps.map((s, i) => (
              <Item
                as="li"
                key={s.title}
                className="grid grid-cols-[40px_1fr] gap-4 border-b border-line py-5 sm:grid-cols-[40px_160px_1fr]"
              >
                <span className="font-mono text-sm tabular-nums text-fg-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] font-medium text-fg">
                  {s.title}
                </span>
                <span className="col-start-2 text-[15px] leading-[22px] text-fg-2 sm:col-start-3">
                  {s.text}
                </span>
              </Item>
            ))}
          </Stagger>

          <Rise className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Link
              href="/about"
              className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.175rem] transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${focusRing}`}
            >
              {/* Text pill */}
              <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
                Learn more about us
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

            {/* Founder: the same illustrated avatar as the founder section.
                Swap both for a real portrait when one exists. */}
            <div className="flex items-center gap-3">
              <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-sky-100 ring-1 ring-line">
                <Image
                  src="/assets/founder-avatar.svg"
                  alt=""
                  fill
                  unoptimized
                  sizes="40px"
                  className="object-cover object-bottom"
                />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-medium text-fg">
                  Rahul
                </span>
                <span className="block text-sm text-fg-2">CEO and founder</span>
              </span>
            </div>
          </Rise>
        </div>

        {/* One large photo. Replace with a photo of the real team. */}
        <ClipReveal className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-raised">
          <Image
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000"
            alt="Hands sketching notes beside two laptops"
            fill
            sizes="(min-width: 1024px) 46rem, 90vw"
            className="object-cover"
          />
        </ClipReveal>
      </div>
    </section>
  );
}
