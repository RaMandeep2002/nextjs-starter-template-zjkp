"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroItem, HeroStagger } from "../Motions";
import { Heading } from "../ui/motion-kit";
import { btnPrimary, btnSecondary, Serif } from "./home-ui";

/* ---------- Hero ----------
   app/page.tsx pulls the page up under the transparent navbar (-mt-32);
   pt-32 here clears it. Short centred headline over a wide product view
   that starts low and runs past the fold. */
export default function Hero() {
  return (
    <section className="relative pt-32">
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-12 lg:px-8 lg:pt-24">
        <HeroStagger className="flex flex-col items-center text-center">
          {/* Words rise in on load, after the splash */}
          <Heading
            as="h1"
            onLoad
            className="max-w-5xl text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[5.5rem]"
          >
            Zoho and Salesforce, built around how you <Serif>work</Serif>
          </Heading>

          <HeroItem>
            <p className="mx-auto mt-6 max-w-[36rem] text-pretty text-lg leading-[30px] text-fg-2 lg:text-xl">
              We set up and customise Zoho and Salesforce, then build the
              websites and integrations around them, so your sales, support and
              finance data live in one place.
            </p>
          </HeroItem>

          <HeroItem>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
              <Link href="/contact" className={btnPrimary}>
                Talk to our team
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </Link>
              <Link href="/services" className={btnSecondary}>
                See services
              </Link>
            </div>
          </HeroItem>

          {/* <HeroItem className="mt-16 w-full lg:mt-20">
            <PipelinePreview />
          </HeroItem> */}
        </HeroStagger>
      </div>
    </section>
  );
}

/* =====================================================================
   PRODUCT VIEW
   A Zoho CRM deal pipeline with one record open. The record pulls its
   sales, support and finance history from the connected apps, which is
   the promise the hero copy makes.
===================================================================== */

type Deal = { company: string; amount: string; owner: string; source: string };
type Stage = { name: string; count: number; total: string; deals: Deal[] };

const stages: Stage[] = [
  {
    name: "Qualified",
    count: 4,
    total: "$38,200",
    deals: [
      { company: "Harbor Logistics", amount: "$12,400", owner: "RS", source: "Website form" },
      { company: "Kestrel Foods", amount: "$9,800", owner: "AM", source: "Referral" },
    ],
  },
  {
    name: "Proposal",
    count: 3,
    total: "$54,600",
    deals: [
      { company: "Northwind Dental", amount: "$18,500", owner: "PK", source: "Website form" },
      { company: "Oakline Studio", amount: "$14,200", owner: "RS", source: "Event" },
    ],
  },
  {
    name: "Negotiation",
    count: 2,
    total: "$41,000",
    deals: [
      { company: "Meridian Freight", amount: "$26,000", owner: "AM", source: "Salesforce import" },
      { company: "Sable & Co.", amount: "$15,000", owner: "JT", source: "Referral" },
    ],
  },
  {
    name: "Won",
    count: 5,
    total: "$73,900",
    deals: [
      { company: "Lumen Clinics", amount: "$21,300", owner: "PK", source: "Website form" },
      { company: "Brightpath Tutors", amount: "$8,400", owner: "JT", source: "Referral" },
    ],
  },
];

const SELECTED = "Northwind Dental";

const record = [
  { team: "Sales", app: "Zoho CRM", line: "Proposal sent", meta: "12 Nov" },
  { team: "Support", app: "Zoho Desk", line: "1 open ticket", meta: "Today" },
  { team: "Finance", app: "Zoho Books", line: "Deposit paid $4,500", meta: "18 Nov" },
  { team: "Website", app: "Contact form", line: "First enquiry", meta: "28 Oct" },
];

function PipelinePreview() {
  return (
    <div
      aria-label="Example: a Zoho CRM pipeline with one customer record open"
      role="img"
      className="relative rounded-[20px] border border-line bg-canvas p-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
    >
      <div className="overflow-hidden rounded-[12px] border border-line bg-sheet text-left">
        {/* Window bar */}
        <div className="flex h-12 items-center justify-between border-b border-line px-4">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/img/zoho.svg"
              alt=""
              width={40}
              height={16}
              style={{ height: 14, width: "auto" }}
            />
            <span className="text-sm font-medium text-fg">Deals</span>
            <span className="hidden text-sm text-fg-3 sm:inline">Pipeline · FY 2026</span>
          </div>
          <span className="font-mono text-xs text-fg-3">Synced 2 min ago</span>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px]">
          {/* Board */}
          <div className="grid grid-cols-2 gap-3 p-4 md:grid-cols-4">
            {stages.map((stage, i) => (
              <div key={stage.name} className={i > 1 ? "hidden md:block" : undefined}>
                <div className="flex items-baseline justify-between px-1">
                  <span className="text-[13px] font-medium text-fg">
                    {stage.name}
                    <span className="ml-2 font-mono text-xs font-normal text-fg-3">
                      {stage.count}
                    </span>
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      stage.name === "Won" ? "text-brand-ink" : "text-fg-3"
                    }`}
                  >
                    {stage.total}
                  </span>
                </div>

                <ul className="mt-3 space-y-2">
                  {stage.deals.map((d) => {
                    const selected = d.company === SELECTED;
                    return (
                      <li
                        key={d.company}
                        className={`rounded-[10px] border bg-white p-3 dark:bg-raised ${
                          selected ? "border-brand ring-1 ring-brand" : "border-line"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="truncate text-[13px] font-medium text-fg">
                            {d.company}
                          </span>
                          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-raised font-mono text-[11px] text-fg-2 dark:bg-canvas">
                            {d.owner}
                          </span>
                        </div>
                        <div className="mt-2 flex items-baseline justify-between gap-2">
                          <span className="text-sm tabular-nums text-fg">{d.amount}</span>
                          <span className="truncate text-xs text-fg-3">{d.source}</span>
                        </div>
                      </li>
                    );
                  })}
                  <li className="px-1 pt-1 font-mono text-xs text-fg-3">
                    +{stage.count - stage.deals.length} more
                  </li>
                </ul>
              </div>
            ))}
          </div>

          {/* Open record */}
          <aside className="hidden border-l border-line p-5 lg:block">
            <p className="text-xs text-fg-3">Customer record</p>
            <p className="mt-1 text-lg font-medium text-fg">{SELECTED}</p>
            <p className="mt-1 text-sm tabular-nums text-fg-2">Proposal · $18,500</p>

            <ol className="mt-6 space-y-4 border-t border-line pt-5">
              {record.map((r) => (
                <li key={r.team} className="grid grid-cols-[64px_1fr_auto] items-baseline gap-3">
                  <span className="text-xs text-fg-3">{r.team}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] text-fg">{r.line}</span>
                    <span className="block text-xs text-fg-3">{r.app}</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-fg-3">{r.meta}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </div>
  );
}
