import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Info, ShieldCheck } from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import { HeroItem, HeroStagger } from "@/components/Motions";
import {
  btnPrimary,
  btnSecondary,
  focusRing,
  sectionY,
  wrap,
} from "@/components/sections/home-ui";
import {
  categoryColor,
  kindLabel,
  projectBySlug,
  projects,
  publicView,
} from "@/data/projects";
import { siteConfig } from "@/data/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug.get(slug);
  if (!project) return {};

  /* Sharing tags and keywords for this page alone. Next.js replaces the root
     layout's openGraph and twitter objects instead of merging them, so the
     shared fields are repeated here. The client is named only if approved. */
  const view = project.kind === "case-study" ? publicView(project) : null;
  const url = `/case-studies/${slug}`;
  const keywords = [
    `${project.category} case study`,
    ...project.stack,
    ...(view ? [view.industry, view.client] : []),
    siteConfig.name,
  ];
  return {
    title: project.title,
    description: project.summary,
    keywords: [...new Set(keywords)],
    alternates: { canonical: url },
    openGraph: {
      title: project.title,
      description: project.summary,
      url,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
    },
  };
}

/* One easing for every hover on the page. */
const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
/* Delay between steps of the hover "current", so it reads as a record
   moving through the systems. */
const STEP_MS = 90;

/* The page reads like an article: one column, each heading directly above
   its text, and the same sizes and spacing in every section. */
const col = "mx-auto w-full max-w-[1440px] px-6 lg:px-8";
const h2 = "text-3xl font-medium tracking-[-0.02em] text-fg sm:text-[2rem]";
const h3 = "text-xl font-medium text-fg";
const prose = "max-w-4xl text-pretty text-lg leading-[30px] text-fg-2";
/* One card style for every grid on the page. */
const card = `rounded-2xl border border-line bg-sheet p-6 transition-colors duration-300 ${ease} hover:border-brand/30 motion-reduce:transition-none`;
const cardText = "text-pretty text-[17px] leading-[28px]";
/* Columns picked from the item count, so no card is left alone on a row:
   4 fill one row, 5 split 3 and 2, 7 split 4 and 3, 10 split in two. */
const gridCols = [
  "",
  "",
  "sm:grid-cols-2",
  "sm:grid-cols-2 lg:grid-cols-3",
  "sm:grid-cols-2 lg:grid-cols-4",
];
const colsFor = (count: number) =>
  count <= 4
    ? count
    : count % 4 === 0 || count % 4 === 3
      ? 4
      : count % 3 === 0 || count % 3 === 2
        ? 3
        : 2;
const gridFor = (count: number) => `grid gap-4 ${gridCols[colsFor(count)]}`;
const num = (n: number) => String(n).padStart(2, "0");
const crumb = `rounded transition-colors duration-150 hover:text-fg ${focusRing}`;

function CategoryDot({ category }: { category: keyof typeof categoryColor }) {
  return (
    <span
      aria-hidden="true"
      className="size-1.5 shrink-0 rounded-full"
      style={{ backgroundColor: categoryColor[category] }}
    />
  );
}

/* One article section: a hairline, its number and heading, then its
   content directly below. */
function Section({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-20 border-t border-line pt-10 first:mt-0 first:border-t-0 first:pt-0 sm:mt-24 sm:pt-12">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm tabular-nums text-brand-ink">
          {num(n)}
        </span>
        <h2 className={h2}>{title}</h2>
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}

/* Ticked cards, used for objectives and results so both read the same. */
function TickGrid({ items, accent }: { items: string[]; accent?: boolean }) {
  return (
    <ul className={gridFor(items.length)}>
      {items.map((item) => (
        <li key={item} className={`flex gap-4 ${card}`}>
          <span
            aria-hidden="true"
            className={`grid size-8 shrink-0 place-items-center rounded-full ${
              accent ? "bg-brand text-white" : "bg-brand/10 text-brand-ink"
            }`}
          >
            <Check size={16} strokeWidth={2} />
          </span>
          <span className={`pt-0.5 text-fg ${cardText}`}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* A short aside inside a section, for a conclusion or a note. */
function Note({ label, children }: { label: string; children: string }) {
  return (
    <div className="mt-6 rounded-2xl border border-brand/15 bg-brand/[0.04] p-6">
      <p className="text-sm font-medium text-brand-ink">{label}</p>
      <p className={`mt-2 text-fg ${cardText}`}>{children}</p>
    </div>
  );
}

/* Numbered cards, for challenges, evaluation points and process steps. */
function NumberedGrid({ items }: { items: string[] }) {
  return (
    <ol className={gridFor(items.length)}>
      {items.map((item, i) => (
        <li key={item} className={card}>
          <span className="font-mono text-sm tabular-nums text-brand-ink">
            {num(i + 1)}
          </span>
          <p className={`mt-4 text-fg ${cardText}`}>{item}</p>
        </li>
      ))}
    </ol>
  );
}

/* The features that were built, as titled cards. */
function BuildGrid({ build }: { build: { title: string; text: string }[] }) {
  return (
    <ul className={gridFor(build.length)}>
      {build.map((b, i) => (
        <li key={b.title} className={card}>
          <span className="font-mono text-sm tabular-nums text-fg-3">
            {num(i + 1)}
          </span>
          <h4 className="mt-4 text-lg font-medium leading-[28px] text-fg">
            {b.title}
          </h4>
          <p className={`mt-2 text-fg-2 ${cardText}`}>{b.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* The path a record takes: down the page on phones, across on desktop.
   Hovering sends a blue current through it, step by step. */
function FlowSteps({ flow }: { flow: { name: string; does: string }[] }) {
  return (
    <ol className="group/flow grid gap-4 lg:auto-cols-fr lg:grid-flow-col">
      {flow.map((s, i) => {
        const last = i === flow.length - 1;
        return (
          <li key={`${s.name}-${i}`} className={`relative ${card}`}>
            {!last && (
              <span
                aria-hidden="true"
                className="absolute -bottom-4 left-[41.5px] h-4 w-px overflow-hidden bg-line lg:-right-4 lg:bottom-auto lg:left-auto lg:top-[41.5px] lg:h-px lg:w-4"
              >
                <span
                  className={`absolute inset-0 origin-top scale-y-0 bg-brand transition-transform duration-200 ${ease} group-hover/flow:scale-y-100 motion-reduce:transition-none lg:origin-left lg:scale-x-0 lg:scale-y-100 lg:group-hover/flow:scale-x-100`}
                  style={{ transitionDelay: `${(i * 2 + 1) * STEP_MS}ms` }}
                />
              </span>
            )}
            <span
              aria-hidden="true"
              className={`grid size-9 place-items-center rounded-full border border-line bg-canvas text-sm tabular-nums text-fg-2 transition-[background-color,border-color,color] duration-300 ${ease} group-hover/flow:border-brand group-hover/flow:bg-brand group-hover/flow:text-white motion-reduce:transition-none`}
              style={{ transitionDelay: `${i * 2 * STEP_MS}ms` }}
            >
              {i + 1}
            </span>
            <p className="mt-5 text-lg font-medium leading-[28px] text-fg">
              {s.name}
            </p>
            <p className={`mt-1 text-fg-2 ${cardText}`}>{s.does}</p>
          </li>
        );
      })}
    </ol>
  );
}

export default async function ProjectPage({
  params,
}: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const project = projectBySlug.get(slug);
  if (!project) notFound();

  const study = project.kind === "case-study" ? project : null;
  /* Only what the client approved: anonymised name, no images, results or
     quote unless each was cleared. */
  const view = study ? publicView(study) : null;
  const outcomes = view ? view.changes : project.changes;
  // Same platform first, then the rest, so there are always three.
  const others = projects.filter((p) => p.slug !== slug);
  const related = [
    ...others.filter((p) => p.category === project.category),
    ...others.filter((p) => p.category !== project.category),
  ].slice(0, 3);

  let n = 0;
  const next = () => ++n;

  const facts = [
    study && { label: "Project", value: study.projectName },
    view && { label: "Client", value: view.client, logo: view.logo },
    view && { label: "Industry", value: view.industry },
    study?.profile.location && {
      label: "Location",
      value: study.profile.location,
    },
    study?.duration && { label: "Duration", value: study.duration },
    !view && { label: "Platform", value: project.category },
  ].filter(Boolean) as { label: string; value: string; logo?: string }[];
  const factCols =
    facts.length >= 5
      ? "sm:grid-cols-3 lg:grid-cols-5"
      : facts.length === 4
        ? "sm:grid-cols-4"
        : "sm:grid-cols-3";

  return (
    <div>
      {/* HEADER: what the project is, who it was for, and what it achieved */}
      <header className={`${col} pt-12 lg:pt-20`}>
        <HeroStagger>
          <HeroItem>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-sm text-fg-3"
            >
              <Link href="/" className={crumb}>
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/case-studies" className={crumb}>
                Case studies
              </Link>
            </nav>
          </HeroItem>

          <HeroItem>
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
                  study
                    ? "bg-brand/10 text-brand dark:text-brand-ink"
                    : "bg-raised text-fg-2"
                }`}
              >
                {study ? (
                  <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Info size={14} strokeWidth={2} aria-hidden="true" />
                )}
                {kindLabel[project.kind]}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm text-fg-2">
                <CategoryDot category={project.category} />
                {project.category}
              </span>
            </div>
          </HeroItem>
          <HeroItem>
            <h1 className="mt-6 text-balance text-[2.5rem] font-medium leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl lg:text-[3.5rem]">
              {project.title}
            </h1>
          </HeroItem>
          <HeroItem>
            <p className="mt-6 text-pretty text-xl leading-[32px] text-fg-2">
              {project.summary}
            </p>
          </HeroItem>

          {/* Byline: the project facts */}
          <HeroItem>
            <dl
              className={`mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 ${factCols}`}
            >
              {facts.map((f) => (
                <div
                  key={f.label}
                  className={f.logo ? "col-span-2 sm:col-span-1" : undefined}
                >
                  <dt className="text-sm text-fg-3">{f.label}</dt>
                  <dd className="mt-2 text-[15px] font-medium leading-[22px] text-fg">
                    {f.logo && (
                      <span className="mb-2 flex h-9 w-fit items-center rounded-lg bg-white px-2 ring-1 ring-line">
                        <Image
                          src={f.logo}
                          alt={`${f.value} logo`}
                          width={96}
                          height={36}
                          className="h-6 w-auto object-contain"
                        />
                      </span>
                    )}
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </HeroItem>
          <HeroItem>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
              <p className="shrink-0 text-sm text-fg-3">Products and tools</p>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line px-3 py-1 text-sm text-fg-2"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </HeroItem>

          {/* Publication statement: named clients only once their written
              approval is recorded (approvedOn); anonymous ones say so. Our
              own projects show nothing. */}
          {study && view && (study.approvedOn || !study.approvals.name) && (
            <HeroItem>
              <p className="mt-6 flex items-center gap-2 text-sm text-fg-3">
                <ShieldCheck
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0"
                />
                {study.approvals.name
                  ? `Published with permission from ${view.client}.`
                  : "Published anonymously. Client details are withheld."}
              </p>
            </HeroItem>
          )}

          {!study && (
            <HeroItem>
              <p className="mt-10 flex gap-3 rounded-2xl border border-line bg-sheet p-4 text-[15px] leading-[24px] text-fg-2">
                <Info
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-fg-3"
                />
                <span>
                  This is an illustrative example of a typical scope, not a
                  completed client engagement. It shows the kind of work we do,
                  so it names no client and claims no results.
                </span>
              </p>
            </HeroItem>
          )}

          {/* The approved results: the one bright block on the page */}
          {view?.results && (
            <HeroItem>
              <figure className="mt-10 rounded-3xl bg-brand p-8 text-white">
                <figcaption className="text-sm font-medium text-white/85">
                  Results
                </figcaption>
                <dl className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-0">
                  {view.results.map((r) => (
                    <div
                      key={r.label}
                      className="flex flex-col-reverse border-t border-white/20 pt-6 first:border-t-0 first:pt-0 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 sm:first:border-l-0 sm:first:pl-0"
                    >
                      <dt className="mt-2 text-[15px] leading-[22px] text-white/90">
                        {r.label}
                      </dt>
                      <dd className="text-4xl font-medium tabular-nums tracking-[-0.03em]">
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </figure>
            </HeroItem>
          )}

          {/* {view?.image && (
            <HeroItem>
              <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-raised">
                <Image
                  src={view.image.src}
                  alt={view.image.alt}
                  fill
                  preload
                  sizes="(min-width: 1440px) 1376px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </HeroItem>
          )} */}
        </HeroStagger>
      </header>

      {/* ARTICLE: the story, top to bottom. Case studies follow the
          sections of the client case study documents. */}
      <article className={`${col} mt-20 pb-24 sm:mt-24 lg:pb-32`}>
        {study ? (
          <>
            {study.overview && (
              <Section n={next()} title="Overview">
                <p className={prose}>{study.overview}</p>
                {study.takeaways && (
                  <>
                    <h3 className={`mt-12 ${h3}`}>Key takeaways</h3>
                    <div className="mt-5">
                      <TickGrid items={study.takeaways} />
                    </div>
                  </>
                )}
              </Section>
            )}

            {study.executive && (
              <Section n={next()} title="Executive summary">
                <p className={prose}>{study.executive.text}</p>
                {study.executive.steps && (
                  <div className="mt-8">
                    <NumberedGrid items={study.executive.steps} />
                  </div>
                )}
                {study.profile.facts && (
                  <>
                    <h3 className={`mt-12 ${h3}`}>Company profile</h3>
                    <dl className={`mt-5 ${gridFor(study.profile.facts.length)}`}>
                      {study.profile.facts.map((f) => (
                        <div key={f.label} className={card}>
                          <dt className="text-sm text-fg-3">{f.label}</dt>
                          <dd className="mt-2 text-pretty text-lg font-medium leading-[28px] text-fg">
                            {f.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}
              </Section>
            )}

            <Section n={next()} title="Problem statement and key challenges">
              <p className={prose}>{project.situation}</p>
              {study.challenges && (
                <>
                  <h3 className={`mt-12 ${h3}`}>Key challenges</h3>
                  <div className="mt-5">
                    <NumberedGrid items={study.challenges} />
                  </div>
                </>
              )}
              {study.objectives && (
                <>
                  <h3 className={`mt-12 ${h3}`}>Objectives and requirements</h3>
                  <div className="mt-5">
                    <TickGrid items={study.objectives} />
                  </div>
                </>
              )}
            </Section>

            {study.approach && (
              <Section n={next()} title="Evaluation of the problem">
                <p className={prose}>{study.approach.intro}</p>
                <div className="mt-8">
                  <NumberedGrid items={study.approach.points} />
                </div>
                {study.approach.finding && (
                  <Note label="What we concluded">
                    {study.approach.finding}
                  </Note>
                )}
              </Section>
            )}

            <Section n={next()} title="Proposed solution">
              <p className={prose}>{study.solution}</p>
              {study.roles && (
                <>
                  <h3 className={`mt-12 ${h3}`}>Products and their roles</h3>
                  <dl className={`mt-5 ${gridFor(study.roles.length)}`}>
                    {study.roles.map((r) => (
                      <div key={r.name} className={card}>
                        <dt className="flex items-center gap-2 text-lg font-medium text-fg">
                          <CategoryDot category={project.category} />
                          {r.name}
                        </dt>
                        <dd className={`mt-2 text-fg-2 ${cardText}`}>
                          {r.role}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
              <h3 className={`mt-12 ${h3}`}>Key capabilities</h3>
              <div className="mt-5">
                <BuildGrid build={project.build} />
              </div>
              <h3 className={`mt-12 ${h3}`}>Solution architecture</h3>
              <div className="mt-5">
                <FlowSteps flow={project.flow} />
              </div>
            </Section>

            {study.delivery && (
              <Section n={next()} title="Implementation">
                {study.duration && (
                  <p className="text-fg-2">
                    <span className="text-sm">Initial implementation</span>
                    <span className="mt-1 block text-3xl font-medium tracking-[-0.02em] text-fg">
                      {study.duration}
                    </span>
                  </p>
                )}
                {study.delivery.phases && (
                  <ol
                    aria-label="Delivery phases"
                    className={`grid gap-x-3 gap-y-6 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col ${
                      study.duration ? "mt-10" : ""
                    }`}
                  >
                    {study.delivery.phases.map((phase, i, all) => (
                      <li key={phase}>
                        <span
                          aria-hidden="true"
                          className="block h-1 rounded-full bg-brand"
                          style={{ opacity: 0.35 + (0.65 * (i + 1)) / all.length }}
                        />
                        <p className="mt-4 font-mono text-sm tabular-nums text-fg-3">
                          Phase {i + 1}
                        </p>
                        <p className="mt-1 text-pretty text-[17px] font-medium leading-[26px] text-fg">
                          {phase}
                        </p>
                      </li>
                    ))}
                  </ol>
                )}
                <h3 className={`mt-12 ${h3}`}>Key complexity addressed</h3>
                <ul className={`mt-5 ${gridFor(study.delivery.complexity.length)}`}>
                  {study.delivery.complexity.map((item) => (
                    <li key={item} className={card}>
                      <span
                        aria-hidden="true"
                        className="block h-0.5 w-8 rounded-full bg-brand"
                      />
                      <p className={`mt-4 text-fg ${cardText}`}>{item}</p>
                    </li>
                  ))}
                </ul>
                {study.delivery.aftercare && (
                  <Note label="After launch">{study.delivery.aftercare}</Note>
                )}
              </Section>
            )}

            {(outcomes.length > 0 || view?.metrics) && (
              <Section n={next()} title="Results">
                {outcomes.length > 0 && (
                  <>
                    <h3 className={h3}>Business and operational outcomes</h3>
                    <div className="mt-5">
                      <TickGrid items={outcomes} accent />
                    </div>
                  </>
                )}
                {view?.metrics && (
                  <div className="mt-12 overflow-x-auto rounded-2xl border border-line bg-sheet">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-line text-sm text-fg-3">
                          <th scope="col" className="px-6 py-4 font-normal">
                            Metric
                          </th>
                          <th scope="col" className="px-6 py-4 font-normal">
                            Result
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {view.metrics.map((m) => (
                          <tr
                            key={m.metric}
                            className="border-b border-line last:border-b-0"
                          >
                            <th
                              scope="row"
                              className="px-6 py-4 text-[17px] font-normal leading-[26px] text-fg-2"
                            >
                              {m.metric}
                            </th>
                            <td className="px-6 py-4 text-[17px] font-medium leading-[26px] tabular-nums text-fg">
                              {m.result}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {study.businessValue && (
                  <Note label="The business value">{study.businessValue}</Note>
                )}
              </Section>
            )}
          </>
        ) : (
          <>
            <Section n={next()} title="A typical starting point">
              <p className={prose}>{project.situation}</p>
            </Section>
            <Section n={next()} title="How it connects">
              <FlowSteps flow={project.flow} />
            </Section>
            <Section n={next()} title="What we build">
              <BuildGrid build={project.build} />
            </Section>
            {outcomes.length > 0 && (
              <Section n={next()} title="What changes">
                <TickGrid items={outcomes} accent />
                <p className="mt-6 text-[15px] text-fg-3">
                  Typical outcomes for this kind of project, not results from
                  a specific client.
                </p>
              </Section>
            )}
          </>
        )}

        {view?.quote && (
          <figure className="mt-20 rounded-3xl border border-line bg-sheet p-8 sm:mt-24 sm:p-12">
            <blockquote className="max-w-4xl text-pretty text-2xl leading-[36px] text-fg sm:text-[1.75rem] sm:leading-[40px]">
              &ldquo;{view.quote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[15px] text-fg-3">
              {view.quote.author}, {view.quote.role}
            </figcaption>
          </figure>
        )}

        {/* Related service, as the article's closing note */}
        <aside className="mt-20 grid gap-8 rounded-3xl border border-line bg-sheet p-8 sm:mt-24 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className={h2}>Planning something similar?</h2>
            <p className={`mt-3 ${prose}`}>
              See how we approach {project.service.label}, or tell us what
              you&apos;re working on.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={project.service.href} className={btnPrimary}>
              Explore {project.service.label}
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={btnSecondary}>
              Discuss your project
            </Link>
          </div>
        </aside>
      </article>

      {/* MORE */}
      <section className={`border-t border-line ${sectionY}`}>
        <div className={wrap}>
          <div className="flex items-end justify-between gap-6">
            <h2 className={h2}>More projects</h2>
            <Link
              href="/case-studies"
              className={`hidden rounded text-[15px] font-medium text-fg-2 underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-fg hover:decoration-fg sm:inline ${focusRing}`}
            >
              All case studies
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-6">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/case-studies/${p.slug}`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-sheet p-6 transition-[background-color,border-color] duration-300 ${ease} hover:border-brand/40 hover:bg-raised/60 focus-visible:border-brand/40 motion-reduce:transition-none sm:p-8 ${focusRing}`}
                >
                  {/* Hairline along the top edge, drawn in from the centre */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-8 top-0 h-px origin-center scale-x-0 bg-brand transition-transform duration-500 ${ease} group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none`}
                  />

                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-sm text-fg-2">
                      <CategoryDot category={p.category} />
                      {p.category}
                      <span className="text-fg-3">
                        · {p.kind === "case-study" ? "Case study" : "Example"}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid size-10 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-[background-color,border-color,color] duration-300 ${ease} group-hover:border-brand group-hover:bg-brand group-hover:text-white group-focus-visible:border-brand group-focus-visible:bg-brand group-focus-visible:text-white motion-reduce:transition-none`}
                    >
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.75}
                        className={`transition-transform duration-300 ${ease} group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none`}
                      />
                    </span>
                  </div>

                  <h3 className="mt-8 text-balance text-xl font-medium leading-snug tracking-[-0.02em] text-fg">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-fg-2">
                    {p.summary}
                  </p>

                  <p className="mt-auto pt-8 text-sm text-fg-3">
                    {p.stack.slice(0, 3).join(" · ")}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
