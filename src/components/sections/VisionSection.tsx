"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { CountUp } from "../Motions";
import { btnPrimary, focusRing, h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { CursorTag } from "../ui/CursorTag";
import { ClipReveal, Heading, Item, Rise, Stagger } from "../ui/motion-kit";

/* The vision on the About page, one idea per slide. */
const visions = [
  {
    title: "Simpler",
    text: "We deliver solutions that simplify challenges for the people who use them.",
  },
  {
    title: "Relevant",
    text: "The digital landscape keeps changing. What we build is meant to remain relevant.",
  },
  {
    title: "Transformative",
    text: "We build digital capabilities that change how a business works.",
  },
];

/* Set `portrait` to an image path (a cut-out PNG or WebP works best) to show
   the founder's photo. Until then the panel shows a monogram. */
const founder: { name: string; role: string; portrait?: string } = {
  name: "Rahul",
  role: "CEO and founder",
};

type Stat = (typeof siteConfig.stats)[number];
const stat = (label: Stat["label"]) => {
  const s = siteConfig.stats.find((x) => x.label === label);
  return s ? `${s.value}${s.suffix}` : "";
};

const navBtn = `grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-fg transition-colors duration-150 hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent ${focusRing}`;

export default function VisionSection() {
  const [active, setActive] = useState(0);
  const last = visions.length - 1;

  return (
    <section aria-labelledby="vision-heading" className={`border-t border-line ${sectionY}`}>
      <div className={wrap}>
        <div className="grid overflow-hidden rounded-3xl border border-line bg-sheet lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
          {/* Left: the vision, one idea at a time */}
          <div className="flex flex-col p-6 sm:p-10">
            <Label>Our vision</Label>

            {/* Slides share one grid cell, so the height never jumps */}
            <div aria-live="polite" className="mt-6 grid">
              {visions.map((v, i) => (
                <div
                  key={v.title}
                  className={`col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none ${
                    i === active ? "opacity-100" : "invisible opacity-0"
                  }`}
                >
                  <p className="text-xl font-medium text-fg">{v.title}</p>
                  <p className="mt-3 text-lg leading-[30px] text-fg-2">{v.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-4xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
                <CountUp value={stat("Happy Clients")} />
              </p>
              <p className="mt-2 text-[15px] text-fg-2">Happy clients</p>
            </div>

            <div className="mt-10">
              <Link href="/contact" className={btnPrimary}>
                Start a project
                <ArrowRight size={16} strokeWidth={1.75} />
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4 lg:mt-auto lg:pt-12">
              <button
                type="button"
                aria-label="Previous vision"
                disabled={active === 0}
                onClick={() => setActive(active - 1)}
                className={navBtn}
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
              <div aria-hidden="true" className="flex flex-1 gap-1.5">
                {visions.map((v, i) => (
                  <span
                    key={v.title}
                    className={`h-0.5 rounded-full transition-[flex-grow,background-color] duration-300 motion-reduce:transition-none ${
                      i === active ? "grow-[3] bg-brand" : "grow bg-fg/15"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next vision"
                disabled={active === last}
                onClick={() => setActive(active + 1)}
                className={navBtn}
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Right: headline on top, founder and figures below */}
          <div className="flex flex-col border-t border-line lg:border-l lg:border-t-0">
            <div className="p-6 pb-10 sm:p-10 lg:pb-14">
              <Heading id="vision-heading" className={`max-w-2xl ${h2}`}>
                Make meaningful progress feel <Serif>possible</Serif>
              </Heading>

              {/* Founder cursor tag, like a collaborator on a canvas */}
              <Rise
                delay={0.3}
                className="mt-6 hidden w-fit sm:ml-auto sm:block"
              >
                <CursorTag label="Founder" />
              </Rise>
            </div>

            <div className="grid flex-1 border-t border-line sm:grid-cols-2">
              <ClipReveal className="relative isolate min-h-80 overflow-hidden bg-brand sm:min-h-96 dark:bg-[#10183a]">
                <Image
                  src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&q=75"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 32rem, (min-width: 640px) 45vw, 90vw"
                  className="-z-10 object-cover opacity-40 mix-blend-soft-light dark:opacity-30"
                />
                {founder.portrait ? (
                  <Image
                    src={founder.portrait}
                    alt={`${founder.name}, ${founder.role}`}
                    fill
                    sizes="(min-width: 1024px) 32rem, (min-width: 640px) 45vw, 90vw"
                    className="object-contain object-bottom"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 grid place-items-center font-serif text-[12rem] italic leading-none text-white"
                  >
                    {founder.name.charAt(0)}
                  </span>
                )}
              </ClipReveal>

              <Stagger className="flex flex-col divide-y divide-line border-t border-line sm:border-l sm:border-t-0">
                <Item className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                  <p className="text-2xl font-medium text-fg">{founder.name}</p>
                  <p className="mt-1 text-[15px] text-fg-2">{founder.role}</p>
                </Item>
                <Item className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                  <p className="text-4xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
                    <CountUp value={stat("Projects Delivered")} />
                  </p>
                  <p className="mt-2 text-[15px] text-fg-2">Projects delivered</p>
                </Item>
                <Item className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                  <p className="text-4xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
                    <CountUp value={stat("Years of Experience")} />
                  </p>
                  <p className="mt-2 text-[15px] text-fg-2">Years of experience</p>
                </Item>
              </Stagger>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
