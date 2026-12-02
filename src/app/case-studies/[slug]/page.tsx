import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import { HeroItem, HeroStagger } from "@/components/Motions";
import { Reveal } from "@/components/ui/Reveal";
import {
  focusRing,
  h2,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import { categoryColor, projectBySlug, projects } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug.get(slug);
  return project
    ? {
        title: project.title,
        description: project.summary,
        alternates: { canonical: `/case-studies/${slug}` },
      }
    : {};
}

/* One easing and two durations for every hover on the page. */
const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
/* Delay between steps of the hover "current", so it reads as a record
   moving through the systems. Same rhythm as the project list cards. */
const STEP_MS = 90;

const crumb = `rounded transition-colors duration-150 hover:text-fg ${focusRing}`;
const h3 = "text-2xl font-medium tracking-[-0.02em] text-fg";
const pad2 = (n: number) => String(n).padStart(2, "0");

/* Quiet surface card with a hover: border warms to brand, surface steps up. */
const card = `rounded-3xl border border-line bg-sheet transition-[background-color,border-color] duration-300 ${ease} hover:border-brand/40 hover:bg-raised/60 motion-reduce:transition-none`;

function CategoryDot({ category }: { category: keyof typeof categoryColor }) {
  return (
    <span
      aria-hidden="true"
      className="size-1.5 shrink-0 rounded-full"
      style={{ backgroundColor: categoryColor[category] }}
    />
  );
}

export default async function ProjectPage({
  params,
}: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const project = projectBySlug.get(slug);
  if (!project) notFound();

  const study = project.kind === "case-study" ? project : null;
  // Same platform first, then the rest, so there are always three.
  const others = projects.filter((p) => p.slug !== slug);
  const related = [
    ...others.filter((p) => p.category === project.category),
    ...others.filter((p) => p.category !== project.category),
  ].slice(0, 3);

  return (
    <div>
      {/* 1. HERO: headline on the left, the project's facts on the right */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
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
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-fg-2">
                {project.title}
              </span>
            </nav>
          </HeroItem>

          <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
            <div>
              <HeroItem>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-fg-2">
                  <CategoryDot category={project.category} />
                  {study ? "Case study" : "Example project"}
                </p>
              </HeroItem>
              <HeroItem>
                <h1 className="mt-5 max-w-4xl text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4rem]">
                  {project.title}
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-6 max-w-2xl text-pretty text-lg leading-[30px] text-fg-2">
                  {project.summary}
                </p>
              </HeroItem>
            </div>

            <HeroItem>
              <dl className="grid gap-x-8 border-t border-line text-[15px] sm:grid-cols-2 lg:grid-cols-1">
                {study && (
                  <div className="flex justify-between gap-6 border-b border-line py-4">
                    <dt className="text-fg-3">Client</dt>
                    <dd className="text-right text-fg">{study.client}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-6 border-b border-line py-4">
                  <dt className="text-fg-3">Platform</dt>
                  <dd className="text-right text-fg">{project.category}</dd>
                </div>
                <div className="flex justify-between gap-6 border-b border-line py-4">
                  <dt className="text-fg-3">Service</dt>
                  <dd>
                    <Link
                      href={project.service.href}
                      className={`group inline-flex items-center gap-1 rounded text-fg underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-fg ${focusRing}`}
                    >
                      {project.service.label}
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`text-fg-3 transition-[transform,color] duration-150 ${ease} group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg`}
                      />
                    </Link>
                  </dd>
                </div>
                <div className="border-b border-line py-4 sm:col-span-2 lg:col-span-1">
                  <dt className="text-fg-3">Products and tools</dt>
                  <dd className="mt-3">
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-line bg-sheet px-3 py-1 text-sm text-fg-2"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </HeroItem>
          </div>

          {study?.image && (
            <HeroItem>
              <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-raised lg:mt-16">
                <Image
                  src={study.image.src}
                  alt={study.image.alt}
                  fill
                  preload
                  sizes="(min-width: 1600px) 1536px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </HeroItem>
          )}
        </HeroStagger>
      </section>

      {/* 2. SITUATION AND FLOW */}
      <section className={sectionY}>
        <div className={wrap}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className={h2}>
              The <Serif glow={false}>situation</Serif>
            </h2>
            <p className="self-end text-pretty text-xl leading-[32px] text-fg-2">
              {project.situation}
            </p>
          </div>

          {/* The page's moment: the path a record takes. Hovering the rail
              sends a blue current through it, node by node. */}
          <div className="mt-16 flex items-baseline justify-between gap-6 lg:mt-24">
            <h3 className={h3}>How it connects</h3>
            <p className="hidden text-sm text-fg-3 sm:block">
              {project.flow.length} steps, in order
            </p>
          </div>
          <ol className="group/flow mt-6 grid gap-4 md:grid-cols-4 md:gap-6">
            {project.flow.map((s, i) => {
              const last = i === project.flow.length - 1;
              return (
                <li key={`${s.name}-${i}`} className="group/step flex flex-col">
                  {/* Rail: node, then a connector that bridges the gap */}
                  <div aria-hidden="true" className="flex items-center">
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full border border-line bg-sheet font-mono text-sm tabular-nums text-fg-2 transition-[background-color,border-color,color] duration-300 ${ease} group-hover/flow:border-brand group-hover/flow:bg-brand group-hover/flow:text-white motion-reduce:transition-none`}
                      style={{ transitionDelay: `${i * 2 * STEP_MS}ms` }}
                    >
                      {pad2(i + 1)}
                    </span>
                    {!last && (
                      <span className="relative ml-3 hidden h-px flex-1 overflow-hidden bg-line md:-mr-6 md:block">
                        <span
                          className={`absolute inset-0 origin-left scale-x-0 bg-brand transition-transform duration-200 ${ease} group-hover/flow:scale-x-100 motion-reduce:transition-none`}
                          style={{ transitionDelay: `${(i * 2 + 1) * STEP_MS}ms` }}
                        />
                      </span>
                    )}
                  </div>
                  <div className={`mt-4 flex-1 p-6 ${card}`}>
                    <p className="text-lg font-medium text-fg">{s.name}</p>
                    <p className="mt-2 text-[15px] leading-[24px] text-fg-2">
                      {s.does}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. WHAT WE BUILD */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={wrap}>
            <h2 className={h2}>
              What we <Serif glow={false}>{study ? "built" : "build"}</Serif>
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6">
              {project.build.map((b, i) => (
                <li key={b.title} className={`group/build p-6 sm:p-8 ${card}`}>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-hover/build:text-brand dark:group-hover/build:text-brand-ink"
                  >
                    {pad2(i + 1)}
                  </span>
                  <h3 className={`mt-8 ${h3}`}>{b.title}</h3>
                  <p className="mt-3 max-w-xl text-[17px] leading-[28px] text-fg-2">
                    {b.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* 4. WHAT CHANGES */}
      <Reveal>
        <section className={`border-t border-line ${sectionY}`}>
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
            <h2 className={h2}>
              What <Serif glow={false}>{study ? "changed" : "changes"}</Serif>
            </h2>
            <div>
              <ul className="border-t border-line">
                {project.changes.map((c) => (
                  <li
                    key={c}
                    className="flex gap-4 border-b border-line py-6 text-xl leading-[30px] text-fg"
                  >
                    <Check
                      size={20}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="mt-1.5 shrink-0 text-brand dark:text-brand-ink"
                    />
                    {c}
                  </li>
                ))}
              </ul>
              {study?.results && (
                <dl className="mt-12 grid gap-8 sm:grid-cols-3">
                  {study.results.map((r) => (
                    <div key={r.label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-2 text-[15px] text-fg-2">{r.label}</dt>
                      <dd className="text-4xl font-medium tabular-nums tracking-[-0.03em] text-fg">
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {study?.quote && (
                <figure className="mt-12 rounded-3xl border border-line bg-sheet p-8">
                  <blockquote className="text-2xl leading-[1.35] text-fg">
                    &ldquo;{study.quote.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 text-[15px] text-fg-2">
                    {study.quote.author}, {study.quote.role}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 5. MORE */}
      <section className={`border-t border-line ${sectionY}`}>
        <div className={wrap}>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg sm:text-4xl">
              More <Serif glow={false}>projects</Serif>
            </h2>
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

                  {/* Its path, lit in turn on hover */}
                  <ol
                    aria-label="How it connects"
                    className="mt-auto flex flex-wrap items-center gap-x-1.5 gap-y-2 pt-8 text-sm"
                  >
                    {p.flow.map((s, i) => (
                      <li key={`${s.name}-${i}`} className="flex items-center gap-1.5">
                        <span
                          className="rounded-full border border-line bg-canvas px-3 py-1 text-fg-2 transition-[background-color,border-color,color] duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white group-focus-visible:border-brand group-focus-visible:bg-brand group-focus-visible:text-white motion-reduce:transition-none"
                          style={{ transitionDelay: `${i * 2 * STEP_MS}ms` }}
                        >
                          {s.name}
                        </span>
                        {i < p.flow.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="relative h-px w-3 overflow-hidden bg-line"
                          >
                            <span
                              className="absolute inset-0 origin-left scale-x-0 bg-brand transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                              style={{ transitionDelay: `${(i * 2 + 1) * STEP_MS}ms` }}
                            />
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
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
