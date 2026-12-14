"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { HeroItem, HeroStagger, useSplashReady } from "../Motions";
import { btnSecondary, EASE, focusRing, Serif, SwapCta, wrap } from "./home-ui";

/* ---------- Hero ----------
   app/page.tsx pulls the page up under the navbar (-mt-24); the top
   padding here clears it. The first screen is the headline, one row with
   the two actions and the pitch, then two photo panels (wide and narrow)
   rising from the bottom edge and running past it. */
export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate pt-36 lg:pt-44"
    >
      <HeroBackdrop />
      <div className={wrap}>
        <HeroStagger>
          <Headline />

          {/* Pitch on the left, actions on the right, on one baseline;
              phones stack them, pitch first */}
          <HeroItem className="mt-10 grid gap-8 md:grid-cols-12 md:items-end lg:mt-12">
            <p className="max-w-[40rem] text-pretty text-lg leading-8 text-fg-2 md:col-span-7 lg:text-xl lg:leading-[32px]">
              We help businesses streamline operations, connect systems and
              accelerate growth through Zoho and Salesforce solutions, custom
              software development, business automation and AI-powered
              applications.
            </p>
            <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
              <SwapCta href="/contact">Book a consultation</SwapCta>
              <Link href="/services" className={btnSecondary}>
                Explore our services
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </HeroItem>
        </HeroStagger>

      </div>

      {/* Two photo panels, nearly edge to edge with a slim gutter: a wide
          one and a narrow one side by side from lg up, stacked below. Each
          opens from an inset clip after the splash and drifts gently on
          scroll. */}
      <HeroStagger className="mt-16 grid gap-3 px-3 md:gap-4 md:px-4 lg:mt-20 lg:grid-cols-12">
        <HeroItem className="lg:col-span-8">
          <Stage image={STAGE_IMAGES.services} />
        </HeroItem>
        <HeroItem className="lg:col-span-4">
          <Stage image={STAGE_IMAGES.projects} />
        </HeroItem>
      </HeroStagger>
    </section>
  );
}

/* ---------- Backdrop ----------
   Brand-blue light behind the hero: a beam falls from the top edge once
   the splash has finished, with a thin bright line where it starts.
   Decorative only: hidden from assistive tech, never takes clicks.
   Reduced motion: the beam is just there. */
function HeroBackdrop() {
  const reduce = useReducedMotion();
  const ready = useSplashReady();
  const show = reduce || ready;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Beam from above */}
      <motion.span
        className="absolute inset-x-0 top-0 h-[min(900px,85%)] origin-top bg-[radial-gradient(ellipse_50%_70%_at_50%_0%,rgb(63_86_241/0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_50%_70%_at_50%_0%,rgb(122_140_255/0.22),transparent_70%)]"
        initial={reduce ? false : { opacity: 0, scaleY: 0.5 }}
        animate={show ? { opacity: 1, scaleY: 1 } : undefined}
        transition={{ duration: 1.4, ease: EASE }}
      />
      <motion.span
        className="absolute inset-x-[20%] top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(63_86_241/0.6),transparent)] dark:bg-[linear-gradient(90deg,transparent,rgb(122_140_255/0.75),transparent)]"
        initial={reduce ? false : { opacity: 0, scaleX: 0.3 }}
        animate={show ? { opacity: 1, scaleX: 1 } : undefined}
        transition={{ duration: 1, ease: EASE }}
      />
    </div>
  );
}

/* ---------- Headline ----------
   "technology," in brand blue and "AI" in the serif italic. Each word
   slides up from behind a mask once the splash has finished; reduced
   motion shows it in place. */
type HeadlineSeg = { text: string; style?: "brand" | "serif" };

const HEADLINE: HeadlineSeg[] = [
  { text: "Transforming businesses through " },
  { text: "technology,", style: "brand" },
  { text: " automation & " },
  { text: "AI", style: "serif" },
];

function Headline() {
  const reduce = useReducedMotion();
  const ready = useSplashReady();

  const words = HEADLINE.flatMap((seg) =>
    seg.text
      .trim()
      .split(/\s+/)
      .map((w) => ({ w, style: seg.style })),
  );

  return (
    // About 40px on phones, up to 92px on wide screens; balanced wrap
    <h1
      id="hero-heading"
      className="text-balance text-[clamp(2.5rem,5.6vw,5.75rem)] font-medium leading-[1.02] tracking-[-0.04em] text-fg"
    >
      {words.map(({ w, style }, i) => {
        const word =
          style === "brand" ? (
            <span className="text-brand dark:text-brand-ink">{w}</span>
          ) : style === "serif" ? (
            <Serif>{w}</Serif>
          ) : (
            w
          );
        return (
          <Fragment key={i}>
            {/* Mask: padded so descenders and the italic aren't clipped */}
            <span className="-mb-[0.14em] -mr-[0.1em] inline-block overflow-hidden pb-[0.14em] pr-[0.1em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "110%" }}
                animate={ready ? { y: "0%" } : undefined}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.06 }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        );
      })}
    </h1>
  );
}

/* ---------- Stage ----------
   A rounded panel holding one image. Effects, all off under
   reduced motion:
   - reveal: the panel opens from a slightly inset clip once the splash ends
   - drift: the photo settles from a gentle zoom, then parallaxes on scroll
   - light: a soft spotlight follows the pointer across the photo */
/* One photo per panel, both low-key so the white page reads against them:
   a team talking a project through around their laptops (wide panel), and
   website wireframes sketched in blue (narrow panel). Free Unsplash photos. */
type StageImage = { src: string; className: string };

const STAGE_IMAGES: Record<"services" | "projects", StageImage> = {
  services: {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=2000&q=75",
    className: "object-[50%_50%]",
  },
  projects: {
    src: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1400&q=75",
    className: "object-[45%_50%]",
  },
};

function Stage({
  children,
  image,
}: {
  children?: ReactNode;
  image: StageImage;
}) {
  const reduce = useReducedMotion();
  const ready = useSplashReady();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  // Pointer spotlight, eased so it trails the cursor a touch
  const mx = useSpring(useMotionValue(50), { stiffness: 120, damping: 20 });
  const my = useSpring(useMotionValue(40), { stiffness: 120, damping: 20 });
  const lightOpacity = useSpring(0, { stiffness: 120, damping: 20 });
  const light = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, rgba(255,255,255,0.22), transparent 60%)`;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();  
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
    lightOpacity.set(1);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => lightOpacity.set(0)}
      initial={reduce ? false : { clipPath: "inset(6% 4% 0% 4% round 32px)" }}
      animate={
        ready ? { clipPath: "inset(0% 0% 0% 0% round 32px)" } : undefined
      }
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      // The panel sets its own height, so it holds its shape with or without content
      className="relative isolate min-h-[16rem] overflow-hidden rounded-[24px] sm:min-h-[22rem] sm:rounded-[32px] lg:min-h-[min(78vh,760px)]"
    >
      {/* Photo: taller than the panel so the parallax never shows an edge */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y }}
        className="absolute inset-x-0 -inset-y-[8%] -z-20"
      >
        <motion.div
          initial={reduce ? false : { scale: 1.15 }}
          animate={ready ? { scale: 1.02 } : undefined}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={image.src}
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 66vw, 100vw"
            className={`object-cover ${image.className}`}
          />
        </motion.div>
      </motion.div>

      {/* Pointer light */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ backgroundImage: light, opacity: lightOpacity }}
          className="pointer-events-none absolute inset-0 -z-10 mix-blend-soft-light"
        />
      )}

      {children}
    </motion.div>
  );
}


/* =====================================================================
   PRODUCT VIEW (not shown at the moment)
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
