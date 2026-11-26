"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { HeroItem, HeroStagger, useSplashReady } from "../Motions";
import { focusRing, Serif } from "./home-ui";

/* ---------- Hero ----------
   app/page.tsx pulls the page up under the transparent navbar (-mt-24);
   pt-32 here clears it. A full-height opening: left-aligned headline and
   a short pitch + CTA on top, the brand fluid render rising from the
   bottom, and two frosted cards (services, track record) resting on it.
   The interactive pipeline demo follows straight after. */
export default function Hero() {
  const stat = siteConfig.stats[0];
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll indicator: glide to the content right below the hero
  const scrollPast = () => {
    const el = sectionRef.current;
    if (!el) return;
    window.scrollTo({
      top: el.offsetTop + el.offsetHeight - 72,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <>
      <section ref={sectionRef} className="relative pt-32">
        <div className="mx-auto w-full max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-10 lg:pt-14">
          <HeroStagger>
            {/* Top row: headline left, pitch + CTA right */}
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
              {/* Typed out on load, after the splash */}
              <TypedHeadline />

              <HeroItem className="lg:justify-self-end lg:pt-3">
                <p className="max-w-[26rem] text-pretty text-base leading-7 text-fg-2 lg:text-lg lg:leading-[30px]">
                  We set up Zoho and Salesforce, build the websites and apps
                  around them, and connect it all, so sales, support and finance
                  work from one place.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.375rem] transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${focusRing}`}
                  >
                    {/* Text pill */}
                    <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
                      Get a free consultation
                    </span>
                    {/* Arrow circle: slides from the right end to the left while
                        the padding carries the pill right, so the two swap places.
                        Width stays the same (3.375rem = 48px circle + 6px gap). */}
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
                </div>
              </HeroItem>
            </div>

            {/* Contained stage: the brand fluid render in a rounded panel
                (static), with the cards resting on its lower edge */}
            <HeroItem className="relative isolate mt-10 overflow-hidden rounded-[24px] sm:rounded-[32px] lg:mt-14">
              <Image
                src="https://personal1234-development.zohostratus.in/img-42.jpg"
                alt=""
                fill
                preload
                sizes="(min-width: 1440px) 1360px, 100vw"
                className="-z-10 object-cover object-[60%_100%] sm:object-[50%_70%] dark:brightness-[0.8]"
              />
              {/* Scroll indicator: a little mouse whose wheel keeps rolling down */}
              <button
                type="button"
                onClick={scrollPast}
                aria-label="Scroll to explore"
                className={`group absolute left-1/2 top-4 z-10 inline-flex -translate-x-1/2 cursor-pointer items-center gap-2.5 rounded-full border border-white/40 bg-[#0b1440]/30 py-1.5 pl-2 pr-2 text-sm text-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.3)] backdrop-blur-md transition-colors duration-200 hover:bg-[#0b1440]/45 sm:pr-4 lg:bottom-6 lg:top-auto ${focusRing}`}
              >
                <span
                  aria-hidden="true"
                  className="relative block h-7 w-[18px] rounded-full border-[1.5px] border-white/90"
                >
                  <span className="absolute left-1/2 top-1.5 block h-1.5 w-[3px] -translate-x-1/2 rounded-full motion-safe:translate-x-0 bg-white animate-[scroll-wheel_1.6s_cubic-bezier(0.65,0,0.35,1)_infinite] motion-reduce:animate-none" />
                </span>
                <span className="hidden sm:inline">Scroll to explore</span>
                <ChevronDown
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="hidden animate-[scroll-nudge_1.6s_ease-in-out_infinite] sm:block motion-reduce:animate-none"
                />
              </button>

              <div className="grid min-h-[27rem] grid-cols-1 content-end items-end gap-2.5 p-2.5 sm:min-h-[26rem] sm:gap-4 sm:grid-cols-2 sm:p-5 lg:min-h-[30rem] lg:grid-cols-3 lg:p-6">
                <HeroItem>
                  <ServicesCard />
                </HeroItem>

                <HeroItem className="sm:justify-self-end lg:col-start-3">
                  {/* Phones: number + logos on one row, line of copy below.
                      sm+: right-aligned stack. */}
                  <div
                    className={`${glass} flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 p-4 sm:max-w-xs sm:flex-col sm:flex-nowrap sm:items-end sm:p-5 sm:text-right`}
                  >
                    <p className="text-[2rem] font-medium leading-none tracking-[-0.03em] text-fg sm:text-4xl">
                      {stat.value}
                      {stat.suffix}{" "}
                      <span className="text-lg text-fg-2 sm:text-2xl">projects</span>
                    </p>
                    <div className="flex -space-x-2 sm:order-3 sm:mt-3">
                      {PLATFORM_LOGOS.map((l) => (
                        <span
                          key={l.src}
                          className="grid size-9 place-items-center rounded-full border-2 border-white bg-white shadow-sm sm:size-10 dark:border-sheet dark:bg-raised"
                        >
                          <Image
                            src={l.src}
                            alt={l.alt}
                            width={28}
                            height={28}
                            className="h-3.5 w-auto sm:h-4"
                          />
                        </span>
                      ))}
                    </div>
                    <p className="basis-full text-[13px] leading-5 text-fg-2 sm:order-2 sm:mt-2 sm:basis-auto sm:text-sm sm:leading-6">
                      delivered for teams from clinics to logistics, across
                      India and the US
                    </p>
                  </div>
                </HeroItem>
              </div>
            </HeroItem>
          </HeroStagger>
        </div>
      </section>

      {/* Interactive demo, straight after the hero */}
      {/* <section id="hero-demo" className="scroll-mt-28 pt-12 lg:pt-16">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <PipelinePreview />
        </div>
      </section> */}
    </>
  );
}

const glass =
  "rounded-3xl border border-white/60 bg-white/70 shadow-[0_24px_60px_-30px_rgba(16,24,64,0.45)] backdrop-blur-xl dark:border-white/10 dark:bg-sheet/70";

const PLATFORM_LOGOS = [
  { src: "/assets/img/zoho.svg", alt: "Zoho" },
  { src: "/assets/img/salesforce-original.svg", alt: "Salesforce" },
  { src: "/assets/img/zoho-catalyst.svg", alt: "Zoho Catalyst" },
];

/* "Our services" card: team photo + a link through to the services page */
function ServicesCard() {
  return (
    <Link
      href="/services"
      className={`${glass} group flex w-full items-center gap-1 p-2 transition-transform sm:max-w-[17rem] sm:flex-col sm:items-stretch sm:gap-0 duration-300 hover:-translate-y-1 motion-reduce:transition-none ${focusRing}`}
    >
      <span className="relative block size-16 shrink-0 overflow-hidden rounded-[14px] sm:h-36 sm:w-auto sm:rounded-[18px]">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=700"
          alt="The SRG team planning a project together"
          fill
          sizes="(min-width: 640px) 272px, 64px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none"
        />
      </span>
      <span className="flex min-w-0 flex-1 items-center justify-between gap-3 px-2.5 sm:items-end sm:px-3 sm:pb-2 sm:pt-3.5">
        <span>
          <span className="block text-[15px] font-medium text-fg">
            Our services
          </span>
          <span className="mt-0.5 block text-[13px] leading-5 text-fg-2">
            Zoho, Salesforce, websites and integrations
          </span>
        </span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-fg text-canvas transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transition-none">
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

/* ---------- Typewriter headline ----------
   Every character is rendered from the start (invisible), so the layout
   never shifts while typing; a blinking caret sits after the last typed
   character. Screen readers get the plain sentence once, via the sr-only copy. */
type Seg = {
  text: string;
  /** Highlighter behind the word */
  mark?: boolean;
  /** Colour classes for this run */
  tone?: string;
  /** Line break after this run on large screens */
  br?: boolean;
};

/* Broad on purpose: CRM (Zoho, Salesforce) and websites/custom builds */
const HEADLINE: Seg[] = [
  { text: "CRMs", mark: true },
  { text: " and " },
  { text: "websites", mark: true },
  { text: " ", br: true },
  { text: "built around how", tone: "text-brand dark:text-brand-ink" },
  { text: " ", br: true },
  { text: "you " },
];
/* The last word is typed, held, backspaced and swapped for the next one */
const WORDS = ["work", "sell", "support", "grow"];
// Plain sentence for screen readers and search, built from the same parts
const HEADLINE_TEXT = HEADLINE.map((s) => s.text).join("") + WORDS[0];
const BASE = HEADLINE.reduce((n, s) => n + s.text.length, 0);

/* ms. Slower, steadier typing; letters also fade in (see LETTER) so each
   keystroke eases on instead of popping */
const TIMING = {
  start: 600,
  type: 90,
  jitter: 20,
  hold: 3200,
  erase: 60,
  swap: 500,
};
const LETTER =
  "transition-opacity duration-300 ease-out motion-reduce:transition-none";

function TypedHeadline() {
  const reduce = useReducedMotion();
  const ready = useSplashReady();
  const [typed, setTyped] = useState(0); // progress through the fixed part
  const [word, setWord] = useState(0);
  const [len, setLen] = useState(0); // letters of the current word showing
  const [erasing, setErasing] = useState(false);

  const count = reduce ? BASE : typed;
  const current = WORDS[reduce ? 0 : word];
  const shown = reduce ? current.length : len;
  const holding =
    !reduce && typed >= BASE && !erasing && len === current.length;

  useEffect(() => {
    if (!ready || reduce) return;
    let delay: number;
    let step: () => void;

    if (typed < BASE) {
      delay =
        typed === 0
          ? TIMING.start
          : TIMING.type + Math.random() * TIMING.jitter;
      step = () => setTyped((n) => n + 1);
    } else if (erasing) {
      if (len > 0) {
        delay = TIMING.erase;
        step = () => setLen((n) => n - 1);
      } else {
        delay = TIMING.swap;
        step = () => {
          setWord((w) => (w + 1) % WORDS.length);
          setErasing(false);
        };
      }
    } else if (len < current.length) {
      delay = TIMING.type + Math.random() * TIMING.jitter;
      step = () => setLen((n) => n + 1);
    } else {
      delay = TIMING.hold;
      step = () => setErasing(true);
    }

    const t = setTimeout(step, delay);
    return () => clearTimeout(t);
  }, [ready, reduce, typed, len, erasing, current]);

  // Caret after the last visible character; blinks while waiting
  const caretAt = count < BASE ? count - 1 : BASE + shown - 1;
  const blink = reduce || holding || (typed >= BASE && erasing && len === 0);
  const caret = (
    <span
      aria-hidden="true"
      className="relative inline-block w-0 align-baseline"
    >
      <span
        className={`absolute -top-[0.78em] left-[0.03em] h-[0.9em] w-[0.06em] rounded-full bg-brand ${
          blink ? "animate-[caret-blink_1s_steps(1)_infinite]" : ""
        }`}
      />
    </span>
  );

  let idx = 0;
  const chars = (text: string) =>
    Array.from(text).map((ch) => {
      const i = idx++;
      return (
        <span key={i}>
          <span className={`${LETTER} ${i < count ? "" : "opacity-0"}`}>
            {ch}
          </span>
          {i === caretAt && caret}
        </span>
      );
    });

  return (
    <h1 className="text-left text-[2.75rem] font-medium leading-[1.04] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4.5rem] lg:leading-[1.02] xl:text-[5.25rem]">
      <span className="sr-only">{HEADLINE_TEXT}</span>
      <span aria-hidden="true">
        {caretAt === -1 && caret}
        {HEADLINE.map((s, k) => {
          if (s.mark) {
            // Highlighter swipes across once the whole word is typed
            const typedOut = idx + s.text.length <= count;
            return (
              <span key={k} className="relative isolate inline-block">
                <Highlight show={typedOut} />
                {chars(s.text)}
              </span>
            );
          }
          return (
            <span key={k} className={s.tone}>
              {chars(s.text)}
              {s.br && <br className="hidden lg:inline" />}
            </span>
          );
        })}
        {/* Rotating word: letters not yet typed (or erased) keep their space */}
        <Serif>
          {/* Every word is stacked in one grid cell, so the slot is always as
              wide as the longest word and the lines never re-balance */}
          <span className="inline-grid text-left">
            {WORDS.filter((w) => w !== current).map((w) => (
              <span key={w} className="invisible col-start-1 row-start-1">
                {w}
              </span>
            ))}
            <span className="col-start-1 row-start-1">
              {Array.from(current).map((ch, j) => (
                <span key={`${word}-${j}`}>
                  <span className={`${LETTER} ${j < shown ? "" : "opacity-0"}`}>
                    {ch}
                  </span>
                  {BASE + j === caretAt && caret}
                </span>
              ))}
            </span>
          </span>
        </Serif>
      </span>
    </h1>
  );
}

/* Marker-pen stroke behind a word: a soft brand-blue band, slightly tilted,
   drawn left to right */
function Highlight({ show }: { show: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={{ scaleX: show ? 1 : 0 }}
      transition={{
        duration: reduce ? 0 : 0.7,
        ease: [0.65, 0, 0.35, 1],
        delay: reduce ? 0 : 0.15,
      }}
      className="absolute -inset-x-[0.08em] bottom-[0.06em] -z-10 h-[0.36em] origin-left -rotate-[1.5deg] rounded-[0.12em_0.2em_0.14em_0.22em] bg-gradient-to-r from-brand/15 via-brand/25 to-brand/20 dark:from-brand-ink/20 dark:via-brand-ink/30 dark:to-brand-ink/25"
    />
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
      {
        team: "Sales",
        app: "Zoho CRM",
        line: "Discovery call booked",
        meta: "21 Nov",
      },
      {
        team: "Website",
        app: "Contact form",
        line: "Requested a demo",
        meta: "19 Nov",
      },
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
      {
        team: "Sales",
        app: "Zoho CRM",
        line: "Needs assessment done",
        meta: "20 Nov",
      },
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
      {
        team: "Support",
        app: "Zoho Desk",
        line: "1 open ticket",
        meta: "Today",
      },
      {
        team: "Finance",
        app: "Zoho Books",
        line: "Deposit paid $4,500",
        meta: "18 Nov",
      },
      {
        team: "Website",
        app: "Contact form",
        line: "First enquiry",
        meta: "28 Oct",
      },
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
      {
        team: "Sales",
        app: "Zoho CRM",
        line: "Proposal viewed 3×",
        meta: "24 Nov",
      },
      {
        team: "Finance",
        app: "Zoho Books",
        line: "Quote QT-0192 issued",
        meta: "22 Nov",
      },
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
      {
        team: "Sales",
        app: "Salesforce",
        line: "Contract redlines back",
        meta: "25 Nov",
      },
      {
        team: "Finance",
        app: "Zoho Books",
        line: "Credit check passed",
        meta: "23 Nov",
      },
      {
        team: "Support",
        app: "Zoho Desk",
        line: "Onboarding plan drafted",
        meta: "20 Nov",
      },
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
      {
        team: "Sales",
        app: "Zoho CRM",
        line: "Discount approved 5%",
        meta: "Yesterday",
      },
      {
        team: "Finance",
        app: "Zoho Books",
        line: "Payment terms: net 30",
        meta: "21 Nov",
      },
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
      {
        team: "Finance",
        app: "Zoho Books",
        line: "Invoice INV-2207 paid",
        meta: "15 Nov",
      },
      {
        team: "Support",
        app: "Zoho Desk",
        line: "Go-live checklist 8/10",
        meta: "Today",
      },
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
      {
        team: "Finance",
        app: "Zoho Books",
        line: "Subscription active",
        meta: "10 Nov",
      },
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
            <span aria-live="polite" className="font-mono text-xs text-fg-3">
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
                      transition={{
                        delay: reduce ? 0 : 0.04 * i,
                        duration: 0.2,
                      }}
                      className="grid grid-cols-[64px_1fr_auto] items-baseline gap-3"
                    >
                      <span className="text-xs text-fg-3">{r.team}</span>
                      <span className="min-w-0 align-baseline">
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
