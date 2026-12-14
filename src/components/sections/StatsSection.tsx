"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { CountUp } from "../Motions";
import { btnSecondary, h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Item, Stagger } from "../ui/motion-kit";

/* Config labels are title case; the page uses sentence case. */
const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

export default function StatsSection({ index }: { index?: string } = {}) {
  return (
    <section aria-labelledby="stats-heading" className={`border-t border-line ${sectionY}`}>
      <div className={wrap}>
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <Label index={index}>Our impact</Label>
            <Heading id="stats-heading" className={`mt-4 ${h2}`}>
              The work, in <Serif>numbers</Serif>
            </Heading>
          </div>
          <div className="lg:justify-self-end">
            <p className="max-w-md text-lg leading-[30px] text-fg-2">
              From the first strategy call to long-term support, we measure
              ourselves by the results our clients see.
            </p>
            <Link href="/about" className={`mt-8 ${btnSecondary}`}>
              More about us
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        {/* Hairline grid: the gaps between the cells are the lines */}
        <Stagger
          as="dl"
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:mt-20 lg:grid-cols-4"
        >
          {siteConfig.stats.map((s) => (
            <Item
              key={s.label}
              className="flex flex-col gap-4 bg-canvas p-6 md:p-8 lg:p-10"
            >
              <dt className="order-2 text-[15px] text-fg-2">{sentence(s.label)}</dt>
              <dd className="order-1 text-5xl font-medium leading-none tracking-[-0.04em] text-fg tabular-nums sm:text-6xl lg:text-7xl">
                <CountUp value={`${s.value}${s.suffix}`} />
              </dd>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
