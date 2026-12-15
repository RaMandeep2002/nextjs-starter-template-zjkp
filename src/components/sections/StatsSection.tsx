"use client";

import Link from "@/components/ui/Link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { CountUp } from "../Motions";
import { btnSecondary, h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Item, Stagger } from "../ui/motion-kit";

/* Config labels are title case; the page uses sentence case. */
const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

export default function StatsSection() {
  return (
    <section aria-labelledby="stats-heading" className={`border-t border-line ${sectionY}`}>
      <div className={wrap}>
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <Label>Our impact</Label>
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

        <Stagger as="dl" className="mt-16 grid grid-cols-2 border-t border-line lg:mt-20 lg:grid-cols-4">
          {siteConfig.stats.map((s, i) => (
            <Item
              key={s.label}
              className={`flex flex-col gap-3 py-8 lg:py-10 ${
                i % 2 === 1 ? "border-l border-line pl-6" : "pr-6"
              } ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l lg:pl-6" : ""
              }`}
            >
              <dt className="order-2 text-[15px] text-fg-2">{sentence(s.label)}</dt>
              <dd className="order-1 text-6xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums lg:text-7xl">
                <CountUp value={`${s.value}${s.suffix}`} />
              </dd>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
