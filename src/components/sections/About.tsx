"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { btnPrimary, h2, Label, sectionY, Serif, wrap } from "./home-ui";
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
    <section aria-labelledby="about-heading" className={`border-t border-line ${sectionY}`}>
      <div className={`${wrap} grid items-center gap-16 lg:grid-cols-2 lg:gap-24`}>
        {/* Text */}
        <div>
          <Label>About us</Label>
          <Heading id="about-heading" className={`mt-4 ${h2}`}>
            We make business technology feel <Serif>simple</Serif>
          </Heading>
          <p className="mt-6 max-w-xl text-lg leading-[30px] text-fg-2">
            Every project is handled with care and fresh thinking, so the
            experience is smooth from the first call to the day your team logs
            in.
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
                <span className="text-[15px] font-medium text-fg">{s.title}</span>
                <span className="col-start-2 text-[15px] leading-[22px] text-fg-2 sm:col-start-3">
                  {s.text}
                </span>
              </Item>
            ))}
          </Stagger>

          <Rise className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Link href="/about" className={btnPrimary}>
              Learn more about us
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </Link>

            {/* Founder. Swap the monogram for a real portrait when one exists. */}
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-raised text-sm font-medium text-fg">
                R
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-medium text-fg">Rahul</span>
                <span className="block text-sm text-fg-2">CEO and founder</span>
              </span>
            </div>
          </Rise>
        </div>

        {/* One large photo. Replace with a photo of the real team. */}
        <ClipReveal className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-raised">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
            alt="Team working together"
            fill
            sizes="(min-width: 1024px) 36rem, 90vw"
            className="object-cover"
          />
        </ClipReveal>
      </div>
    </section>
  );
}
