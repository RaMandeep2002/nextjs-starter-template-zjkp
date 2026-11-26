"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { HeroItem, HeroStagger } from "../Motions";
import { Heading } from "../ui/motion-kit";
import { btnPrimary, btnSecondary, focusRing, Serif } from "./home-ui";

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
              <Link
                href="/contact"
                className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.175rem] transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${focusRing}`}
              >
                {/* Text pill */}
                <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
                  Get a free consultation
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

              <Link href="/services" className={btnSecondary}>
                See services
              </Link>
            </div>
          </HeroItem>

          <HeroItem className="mt-16 w-full lg:mt-20">
            <PipelinePreview />
          </HeroItem>
        </HeroStagger>
      </div>
    </section>
  );
}

/* =====================================================================
   PRODUCT VIEW
   A Zoho CRM deal pipeline you can click around in. Pick any deal to open
   its record, which pulls sales, support and finance history from the
   connected apps (the promise the hero copy makes). "Move to …" carries
   the deal to the next stage and the column totals update with it.
===================================================================== */

const STAGES = ["Qualified", "Proposal", "Negotiation", "Won"] as const;
type StageName = (typeof STAGES)[number];

type HistoryItem = { team: string; app: string; line: string; meta: string };
type Deal = {
  id: string;
  company: string;
  amount: number;
  owner: string;
  source: string;
  stage: StageName;
  history: HistoryItem[];
};

/* Deals that sit behind the "+N more" line, so the totals stay realistic. */
const hiddenDeals: Record<StageName, { count: number; total: number }> = {
  Qualified: { count: 2, total: 16000 },
  Proposal: { count: 1, total: 21900 },
  Negotiation: { count: 0, total: 0 },
  Won: { count: 3, total: 44200 },
};

const initialDeals: Deal[] = [
  {
    id: "harbor",
    company: "Harbor Logistics",
    amount: 12400,
    owner: "RS",
    source: "Website form",
    stage: "Qualified",
    history: [
      { team: "Sales", app: "Zoho CRM", line: "Discovery call booked", meta: "21 Nov" },
      { team: "Website", app: "Contact form", line: "Requested a demo", meta: "19 Nov" },
    ],
  },
  {
    id: "kestrel",
    company: "Kestrel Foods",
    amount: 9800,
    owner: "AM",
    source: "Referral",
    stage: "Qualified",
    history: [
      { team: "Sales", app: "Zoho CRM", line: "Needs assessment done", meta: "20 Nov" },
      { team: "Support", app: "Zoho Desk", line: "No tickets yet", meta: "—" },
    ],
  },
  {
    id: "northwind",
    company: "Northwind Dental",
    amount: 18500,
    owner: "PK",
    source: "Website form",
    stage: "Proposal",
    history: [
      { team: "Sales", app: "Zoho CRM", line: "Proposal sent", meta: "12 Nov" },
      { team: "Support", app: "Zoho Desk", line: "1 open ticket", meta: "Today" },
      { team: "Finance", app: "Zoho Books", line: "Deposit paid $4,500", meta: "18 Nov" },
      { team: "Website", app: "Contact form", line: "First enquiry", meta: "28 Oct" },
    ],
  },
  {
    id: "oakline",
    company: "Oakline Studio",
    amount: 14200,
    owner: "RS",
    source: "Event",
    stage: "Proposal",
    history: [
      { team: "Sales", app: "Zoho CRM", line: "Proposal viewed 3×", meta: "24 Nov" },
      { team: "Finance", app: "Zoho Books", line: "Quote QT-0192 issued", meta: "22 Nov" },
    ],
  },
  {
    id: "meridian",
    company: "Meridian Freight",
    amount: 26000,
    owner: "AM",
    source: "Salesforce import",
    stage: "Negotiation",
    history: [
      { team: "Sales", app: "Salesforce", line: "Contract redlines back", meta: "25 Nov" },
      { team: "Finance", app: "Zoho Books", line: "Credit check passed", meta: "23 Nov" },
      { team: "Support", app: "Zoho Desk", line: "Onboarding plan drafted", meta: "20 Nov" },
    ],
  },
  {
    id: "sable",
    company: "Sable & Co.",
    amount: 15000,
    owner: "JT",
    source: "Referral",
    stage: "Negotiation",
    history: [
      { team: "Sales", app: "Zoho CRM", line: "Discount approved 5%", meta: "Yesterday" },
      { team: "Finance", app: "Zoho Books", line: "Payment terms: net 30", meta: "21 Nov" },
    ],
  },
  {
    id: "lumen",
    company: "Lumen Clinics",
    amount: 21300,
    owner: "PK",
    source: "Website form",
    stage: "Won",
    history: [
      { team: "Finance", app: "Zoho Books", line: "Invoice INV-2207 paid", meta: "15 Nov" },
      { team: "Support", app: "Zoho Desk", line: "Go-live checklist 8/10", meta: "Today" },
      { team: "Sales", app: "Zoho CRM", line: "Closed won", meta: "02 Nov" },
    ],
  },
  {
    id: "brightpath",
    company: "Brightpath Tutors",
    amount: 8400,
    owner: "JT",
    source: "Referral",
    stage: "Won",
    history: [
      { team: "Finance", app: "Zoho Books", line: "Subscription active", meta: "10 Nov" },
      { team: "Sales", app: "Zoho CRM", line: "Closed won", meta: "08 Nov" },
    ],
  },
];

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const SPRING = { type: "spring", stiffness: 420, damping: 36 } as const;

function PipelinePreview() {
  const reduce = useReducedMotion();
  const [deals, setDeals] = useState(initialDeals);
  const [selectedId, setSelectedId] = useState("northwind");
  const [synced, setSynced] = useState("Synced 2 min ago");

  const selected = deals.find((d) => d.id === selectedId) ?? deals[0];
  const stageIndex = STAGES.indexOf(selected.stage);
  const nextStage = STAGES[stageIndex + 1];
  const changed = deals !== initialDeals;

  function advance() {
    if (!nextStage) return;
    setDeals((prev) => {
      const moved: Deal = {
        ...selected,
        stage: nextStage,
        history: [
          {
            team: "Sales",
            app: "Zoho CRM",
            line: nextStage === "Won" ? "Closed won" : `Moved to ${nextStage}`,
            meta: "Just now",
          },
          ...selected.history,
        ],
      };
      // Moved deal goes to the top of its new column
      return [moved, ...prev.filter((d) => d.id !== selected.id)];
    });
    setSynced("Synced just now");
  }

  function reset() {
    setDeals(initialDeals);
    setSelectedId("northwind");
    setSynced("Synced 2 min ago");
  }

  return (
    <div
      role="group"
      aria-label="Interactive example: a Zoho CRM pipeline. Select a deal to open its customer record."
      className="relative rounded-[20px] border border-line bg-canvas p-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
    >
      <div className="overflow-hidden rounded-[12px] border border-line bg-sheet text-left">
        {/* Window bar */}
        <div className="flex h-12 items-center justify-between gap-3 border-b border-line px-4">
          <div className="flex min-w-0 items-center gap-3">
            <Image
              src="/assets/img/zoho.svg"
              alt=""
              width={40}
              height={16}
              style={{ height: 14, width: "auto" }}
            />
            <span className="text-sm font-medium text-fg">Deals</span>
            <span className="hidden text-sm text-fg-3 sm:inline">
              Pipeline · FY 2026
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            {changed && (
              <button
                type="button"
                onClick={reset}
                className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-fg-2 transition-colors hover:bg-raised hover:text-fg ${focusRing}`}
              >
                <RotateCcw size={12} strokeWidth={2} aria-hidden="true" />
                Reset
              </button>
            )}
            <span
              aria-live="polite"
              className="font-mono text-xs text-fg-3"
            >
              {synced}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px]">
          {/* Board: swipeable columns on phones, four-up from md */}
          <LayoutGroup>
            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto p-4 [scrollbar-width:none] md:grid md:grid-cols-4 md:overflow-visible [&::-webkit-scrollbar]:hidden">
              {STAGES.map((stage) => {
                const inStage = deals.filter((d) => d.stage === stage);
                const hidden = hiddenDeals[stage];
                const count = hidden.count + inStage.length;
                const total =
                  hidden.total + inStage.reduce((s, d) => s + d.amount, 0);

                return (
                  <div
                    key={stage}
                    className="w-[72%] shrink-0 snap-start sm:w-[45%] md:w-auto"
                  >
                    <div className="flex items-baseline justify-between px-1">
                      <span className="text-[13px] font-medium text-fg">
                        {stage}
                        <span className="ml-2 font-mono text-xs font-normal text-fg-3">
                          {count}
                        </span>
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          stage === "Won" ? "text-brand-ink" : "text-fg-3"
                        }`}
                      >
                        {money(total)}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-2">
                      {inStage.map((d) => {
                        const isSelected = d.id === selected.id;
                        return (
                          <motion.li
                            key={d.id}
                            layoutId={reduce ? undefined : `deal-${d.id}`}
                            transition={SPRING}
                          >
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => setSelectedId(d.id)}
                              className={`block w-full cursor-pointer rounded-[10px] border bg-white p-3 text-left transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:bg-raised ${focusRing} ${
                                isSelected
                                  ? "border-brand ring-1 ring-brand"
                                  : "border-line hover:border-fg-3/40"
                              }`}
                            >
                              <span className="flex items-start justify-between gap-2">
                                <span className="truncate text-[13px] font-medium text-fg">
                                  {d.company}
                                </span>
                                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-raised font-mono text-[11px] text-fg-2 dark:bg-canvas">
                                  {d.owner}
                                </span>
                              </span>
                              <span className="mt-2 flex items-baseline justify-between gap-2">
                                <span className="text-sm tabular-nums text-fg">
                                  {money(d.amount)}
                                </span>
                                <span className="truncate text-xs text-fg-3">
                                  {d.source}
                                </span>
                              </span>
                            </button>
                          </motion.li>
                        );
                      })}
                      {hidden.count > 0 && (
                        <li className="px-1 pt-1 font-mono text-xs text-fg-3">
                          +{hidden.count} more
                        </li>
                      )}
                    </ul>
                  </div>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Open record: below the board on small screens, side panel on lg */}
          <aside className="border-t border-line p-5 lg:border-l lg:border-t-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected.id}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-xs text-fg-3">Customer record</p>
                <p className="mt-1 text-lg font-medium text-fg">
                  {selected.company}
                </p>
                <p className="mt-1 text-sm tabular-nums text-fg-2">
                  {selected.stage} · {money(selected.amount)}
                </p>

                {/* Stage progress */}
                <div className="mt-4 flex gap-1" aria-hidden="true">
                  {STAGES.map((s, i) => (
                    <span
                      key={s}
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        i <= stageIndex ? "bg-brand" : "bg-line"
                      }`}
                    />
                  ))}
                </div>

                <ol className="mt-5 space-y-4 border-t border-line pt-5">
                  {selected.history.slice(0, 4).map((r, i) => (
                    <motion.li
                      key={`${r.line}-${r.meta}`}
                      initial={reduce ? false : { opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduce ? 0 : 0.04 * i, duration: 0.2 }}
                      className="grid grid-cols-[64px_1fr_auto] items-baseline gap-3"
                    >
                      <span className="text-xs text-fg-3">{r.team}</span>
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] text-fg">
                          {r.line}
                        </span>
                        <span className="block text-xs text-fg-3">{r.app}</span>
                      </span>
                      <span className="font-mono text-xs tabular-nums text-fg-3">
                        {r.meta}
                      </span>
                    </motion.li>
                  ))}
                </ol>

                <div className="mt-6">
                  {nextStage ? (
                    <button
                      type="button"
                      onClick={advance}
                      className={`group/move inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.98] ${focusRing}`}
                    >
                      Move to {nextStage}
                      <ArrowRight
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover/move:translate-x-0.5"
                      />
                    </button>
                  ) : (
                    <p className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-line text-sm text-brand-ink">
                      <Check size={14} strokeWidth={2} aria-hidden="true" />
                      Closed won
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </div>
  );
}
