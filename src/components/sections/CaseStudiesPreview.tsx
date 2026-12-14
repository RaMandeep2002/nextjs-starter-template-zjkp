"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import {
  categoryColor,
  kindLabel,
  projectBySlug,
  publicView,
  type Project,
} from "@/data/projects";
import { btnSecondary, focusRing, h2, Label, Serif } from "./home-ui";
import { Heading, TopLight, Watermark } from "../ui/motion-kit";

/* The case studies shown on the home page, in order. Pick any slug from
   projects.ts; one that's missing is skipped. */
const FEATURED = [
  "agricultural-order-management-zoho",
  "volleyball-tryouts-zoho",
  "manufacturing-erp-zoho-creator",
  "referral-and-client-portals-zoho-catalyst",
];

const slides: Project[] = FEATURED.map((s) => projectBySlug.get(s)).filter(
  (p): p is Project => p !== undefined,
);

/* What each slide puts on its right-hand side. Measured results win, and
   only when the client approved them (publicView). Then what changed,
   then what we built. Nothing here is invented for the home page. */
function proofOf(p: Project) {
  const view = p.kind === "case-study" ? publicView(p) : undefined;
  if (view?.results?.length)
    return { kind: "results" as const, results: view.results };
  const changes = view ? view.changes : p.changes;
  if (changes.length)
    return {
      kind: "list" as const,
      title:
        p.kind === "case-study"
          ? "What changed for the team"
          : "What changes for your team",
      items: changes.slice(0, 3),
    };
  return {
    kind: "list" as const,
    title: "What we built",
    items: p.build.slice(0, 3).map((b) => b.title),
  };
}

const clientOf = (p: Project) =>
  p.kind === "case-study" ? publicView(p).client : undefined;

/* Pinned on desktop screens tall enough to show the heading and a full
   slide at once, when motion is allowed; a swipeable row otherwise. */
const DESKTOP = "(min-width: 1024px) and (min-height: 760px)";
function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const useDesktop = () =>
  useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );

/* Slide width lives in --slide (set on the track), so the track's left
   padding can be half the leftover space: the first slide starts centred.
   The row ends with the last slide on the header's right edge. */
const slideWidth = "w-[var(--slide)] shrink-0 snap-center";

function Slide({
  project,
  index,
  onFocus,
}: {
  project: Project;
  index: number;
  onFocus: (e: FocusEvent<HTMLElement>) => void;
}) {
  const proof = proofOf(project);
  const client = clientOf(project);

  return (
    <li className={slideWidth}>
      <Link
        href={`/case-studies/${project.slug}`}
        onFocus={onFocus}
        className={`group grid h-full overflow-hidden rounded-3xl lg:min-h-[clamp(460px,58svh,560px)] border border-line bg-sheet transition-[border-color] duration-300 hover:border-fg/20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] ${focusRing}`}
      >
        {/* The story */}
        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <div className="flex items-center justify-between gap-4">
            <p className="flex items-center gap-2 text-sm text-fg-2">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full"
                style={{ backgroundColor: categoryColor[project.category] }}
              />
              {project.category}
              <span aria-hidden="true" className="text-fg-3">
                ·
              </span>
              <span className="text-fg-3">{kindLabel[project.kind]}</span>
            </p>
            <span className="font-mono text-sm tabular-nums text-fg-3">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          {client && (
            <p className="mt-10 text-[15px] font-medium text-fg">
              {client}
            </p>
          )}
          <h3
            className={`${client ? "mt-2" : "mt-10"} text-balance text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-fg sm:text-[1.75rem]`}
          >
            {project.title}
          </h3>
          <p className="mt-4 max-w-lg text-[15px] leading-[24px] text-fg-2 sm:text-base sm:leading-[26px]">
            {project.summary}
          </p>

          <div className="mt-auto flex items-end justify-between gap-6 pt-8">
            <p className="text-[13px] text-fg-3">
              <span className="sr-only">Built with: </span>
              {project.stack.slice(0, 3).join(" · ")}
            </p>
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-[background-color,border-color,color] duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white"
            >
              <ArrowUpRight
                size={18}
                strokeWidth={1.75}
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </span>
          </div>
        </div>

        {/* The proof: approved figures set large, or what changed */}
        <div className="m-2 mt-0 flex flex-col justify-between gap-10 rounded-[20px] bg-canvas p-6 sm:p-8 lg:m-2 lg:p-10">
          <p className="text-sm text-fg-3">
            {proof.kind === "results" ? "Results the client approved" : proof.title}
          </p>
          {proof.kind === "results" ? (
            <div>
              <p className="text-[clamp(3.5rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.04em] text-fg tabular-nums">
                {proof.results[0].value}
              </p>
              <p className="mt-3 text-lg text-fg-2">{proof.results[0].label}</p>
              {proof.results.length > 1 && (
                <dl className="mt-8 border-t border-line">
                  {proof.results.slice(1).map((r) => (
                    <div
                      key={r.label}
                      className="flex items-baseline justify-between gap-6 border-b border-line py-3"
                    >
                      <dt className="text-[15px] text-fg-2">{r.label}</dt>
                      <dd className="shrink-0 font-mono text-[15px] tabular-nums text-fg">
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          ) : (
            <ul className="space-y-4">
                {proof.items.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 text-[17px] leading-[26px] text-fg"
                  >
                    <Check
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-brand dark:text-brand-ink"
                    />
                    {c}
                  </li>
                ))}
            </ul>
          )}
        </div>
      </Link>
    </li>
  );
}

export default function CaseStudiesPreview({ index }: { index?: string } = {}) {
  const reduce = useReducedMotion();
  const desktop = useDesktop();
  const pinned = desktop && !reduce;

  const section = useRef<HTMLElement>(null);
  // The frame that stays on screen while pinned; lit while it's in view
  const frame = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  // How far the track has to travel sideways, and so how long the pin lasts
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      const t = track.current;
      const v = viewport.current;
      if (t && v) setDistance(Math.max(0, t.scrollWidth - v.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    if (viewport.current) ro.observe(viewport.current);
    return () => ro.disconnect();
  }, [pinned]);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, (p) => -p * distance);
  const drift = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  /* Keyboard: focusing a slide that sits off to the side scrolls the page
     to where the pin shows it, instead of letting the browser shift the
     clipped track by itself. */
  const onSlideFocus = (e: FocusEvent<HTMLElement>) => {
    if (!pinned || !section.current || !viewport.current) return;
    viewport.current.scrollLeft = 0;
    const li = e.currentTarget.closest("li");
    if (!li) return;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + Math.min(li.offsetLeft, distance),
      behavior: "instant",
    });
  };

  if (slides.length === 0) return null;

  return (
    <section
      ref={section}
      aria-labelledby="work-heading"
      className="relative border-t border-line"
      // The vertical scroll the pin lasts equals the sideways travel
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div
        ref={frame}
        className={
          pinned
            ? "sticky top-0 isolate flex h-svh flex-col justify-center overflow-hidden pt-24"
            : "relative isolate py-20"
        }
      >
        {/* Same spotlight and watermark as the other home sections, which
            get them from SectionFlow; this one is pinned outside it */}
        {!reduce && <TopLight target={frame} />}
        <Watermark text="Work" drift={reduce ? undefined : drift} />
        <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <div>
              <Label index={index}>Our work</Label>
              <Heading id="work-heading" className={`mt-4 max-w-3xl ${h2}`}>
                Projects, from problem to <Serif>result</Serif>
              </Heading>
            </div>
            <div className="lg:justify-self-end">
              <p className="max-w-md text-lg leading-[30px] text-fg-2">
                Finished client projects, published with each client&apos;s
                permission: the problem, what we built and what changed.
              </p>
              <Link href="/case-studies" className={`mt-6 ${btnSecondary}`}>
                View all projects
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>

        {/* The track. Pinned: moved by the page scroll. Otherwise: its own
            horizontal scroller with snap points. */}
        <div
          ref={viewport}
          className={
            pinned
              ? "mt-10 overflow-hidden"
              : "mt-10 snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          <motion.ul
            ref={track}
            style={pinned ? { x } : undefined}
            className="flex w-max gap-4 pb-2 pl-[calc((100vw_-_var(--slide))/2)] pr-6 [--slide:86vw] sm:[--slide:70vw] lg:gap-6 lg:pr-[max(2rem,calc((100vw_-_1600px)/2_+_2rem))] lg:[--slide:min(62vw,940px)]"
          >
            {slides.map((p, i) => (
              <Slide key={p.slug} project={p} index={i} onFocus={onSlideFocus} />
            ))}
          </motion.ul>
        </div>

        {/* How far along the row the reader is (pinned only) */}
        {pinned && (
          <div
            aria-hidden="true"
            className="mx-auto mt-8 w-full max-w-[1600px] px-8"
          >
            <div className="relative h-px w-full bg-line">
              <motion.span
                className="absolute inset-0 origin-left bg-fg"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
