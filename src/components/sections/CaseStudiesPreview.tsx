"use client";

import Link from "@/components/ui/Link";
import { ArrowUpRight, Check, Users, Wrench } from "lucide-react";
import {
  categoryColor,
  kindLabel,
  projectBySlug,
  publicView,
  type Project,
} from "@/data/projects";
import {
  btnSecondary,
  focusRing,
  h2,
  Label,
  sectionY,
  Serif,
} from "./home-ui";
import { Heading, Item, Stagger } from "../ui/motion-kit";

/* The four case studies shown on the home page, in order. Pick any slug
   from projects.ts; one that's missing is skipped. */
const FEATURED = [
  "agricultural-order-management-zoho",
  "volleyball-tryouts-zoho",
  "manufacturing-erp-zoho-creator",
  "referral-and-client-portals-zoho-catalyst",
];

const cards: Project[] = FEATURED.map((s) => projectBySlug.get(s)).filter(
  (p): p is Project => p !== undefined,
);

/* Every card gets a highlight box. It shows what changed once the client
   has approved its outcomes (publicView), and until then what we built:
   the key features, which the case study page already shows. */
function highlightOf(p: Project) {
  const changes = p.kind === "case-study" ? publicView(p).changes : p.changes;
  if (changes.length > 0)
    return {
      title:
        p.kind === "case-study"
          ? "What changed for the team"
          : "What changes for your team",
      Icon: Users,
      items: changes.slice(0, 2),
    };
  return {
    title: "What we built",
    Icon: Wrench,
    items: p.build.slice(0, 2).map((b) => b.title),
  };
}

/* Wider than the page's usual wrap, so four cards get room to breathe */
const wideWrap = "mx-auto w-full max-w-[1920px] px-6 lg:px-8";

const cardBase = `group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-sheet transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_28px_56px_-30px_rgba(63,86,241,0.55)] focus-visible:border-brand/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`;

function Tags({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas/60 px-3 py-1 text-sm text-fg-2">
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full"
          style={{ backgroundColor: categoryColor[project.category] }}
        />
        {project.category}
      </span>
      <span
        className={`rounded-full px-3 py-1 text-sm ${
          project.kind === "case-study"
            ? "bg-brand/10 text-brand dark:text-brand-ink"
            : "bg-raised text-fg-3"
        }`}
      >
        {kindLabel[project.kind]}
      </span>
    </div>
  );
}

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-[background-color,border-color,color] duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white motion-reduce:transition-none"
    >
      <ArrowUpRight
        size={18}
        strokeWidth={1.75}
        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
      />
    </span>
  );
}

export default function CaseStudiesPreview() {
  if (cards.length === 0) return null;

  return (
    <section
      aria-labelledby="work-heading"
      className={`border-t border-line ${sectionY}`}
    >
      <div className={wideWrap}>
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <Label>Our work</Label>
            <Heading id="work-heading" className={`mt-4 max-w-3xl ${h2}`}>
              Projects, from problem to <Serif>result</Serif>
            </Heading>
          </div>
          <div className="lg:justify-self-end">
            <p className="max-w-md text-lg leading-[30px] text-fg-2">
              A selection of the projects we&apos;ve delivered, published with
              each client&apos;s permission: the problem, what we built and
              what changed.
            </p>
            <Link href="/case-studies" className={`mt-8 ${btnSecondary}`}>
              View all case studies
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        {/* The featured case studies, all as the same card */}
        <Stagger
          as="ul"
          className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6 xl:grid-cols-4"
        >
          {cards.map((p) => (
            <Item as="li" key={p.slug}>
              <Link
                href={`/case-studies/${p.slug}`}
                className={`${cardBase} p-6 sm:p-8`}
              >
                <div className="flex items-start justify-between gap-4">
                  <Tags project={p} />
                  <Arrow />
                </div>
                <h3 className="mt-8 text-balance text-xl font-medium leading-snug tracking-[-0.01em] text-fg">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[24px] text-fg-2">
                  {p.summary}
                </p>

                {/* The highlight: what changed (approved) or what we built */}
                <div className="mt-auto pt-6">
                  {(() => {
                    const h = highlightOf(p);
                    return (
                      <div className="rounded-2xl border border-line bg-canvas/60 p-4 transition-colors duration-300 group-hover:border-brand/30 group-hover:bg-brand/5 motion-reduce:transition-none">
                        <p className="flex items-center gap-2 text-[13px] font-medium text-fg">
                          <span
                            aria-hidden="true"
                            className="grid size-6 place-items-center rounded-full bg-brand/10 text-brand dark:text-brand-ink"
                          >
                            <h.Icon size={13} strokeWidth={2} />
                          </span>
                          {h.title}
                        </p>
                        <ul className="mt-3 space-y-2">
                          {h.items.map((c) => (
                            <li
                              key={c}
                              className="flex gap-2 text-sm leading-[20px] text-fg-2"
                            >
                              <Check
                                size={15}
                                strokeWidth={2}
                                aria-hidden="true"
                                className="mt-0.5 shrink-0 text-brand dark:text-brand-ink"
                              />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })()}
                  <p className="mt-4 text-[13px] text-fg-3">
                    <span className="sr-only">Built with: </span>
                    {p.stack.slice(0, 3).join(" · ")}
                  </p>
                </div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
