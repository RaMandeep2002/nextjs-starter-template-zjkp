import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import { ArrowDown, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import { HeroItem, HeroStagger } from "@/components/Motions";
import { Reveal } from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import {
  btnPrimary,
  btnSecondary,
  focusRing,
  h2,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import {
  caseStudies,
  categoryColor,
  kindLabel,
  publicView,
} from "@/data/projects";

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
/* Delay between steps of the hover "current" on each card's flow. */
const STEP_MS = 90;

export const metadata: Metadata = {
  title: "Case studies and projects",
  description:
    "Zoho and website case studies from SRG Digi World, published with each client's permission.",
  keywords: [
    "Zoho case studies",
    "Zoho Creator projects",
    "Zoho CRM implementation",
    "Zoho Catalyst",
    "website case study",
    "SRG Digi World",
  ],
  alternates: { canonical: "/case-studies" },
  // Replaces the root layout's sharing tags (they describe the home page).
  openGraph: {
    title: "Case studies and projects | SRG Digi World",
    description:
      "Zoho and website case studies from SRG Digi World, published with each client's permission.",
    url: "/case-studies",
    siteName: "SRG Digi World",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case studies and projects | SRG Digi World",
    description:
      "Zoho and website case studies from SRG Digi World, published with each client's permission.",
  },
};

export default function CaseStudiesPage() {
  return (
    <div>
      {/* 1. HERO */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
        <HeroStagger>
          <HeroItem>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-sm text-fg-3"
            >
              <Link
                href="/"
                className={`rounded transition-colors duration-150 hover:text-fg ${focusRing}`}
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-fg-2">
                Case studies
              </span>
            </nav>
          </HeroItem>
          <HeroItem>
            <h1 className="mt-10 max-w-5xl text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[5rem]">
              Zoho, Salesforce and web work, from the{" "}
              <Serif glow={false}>inside</Serif>
            </h1>
          </HeroItem>
          <HeroItem>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-[30px] text-fg-2">
              Finished client projects, published with each client&apos;s
              permission: the problem, what we built and what changed.
            </p>
          </HeroItem>
          <HeroItem>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#case-studies" className={btnPrimary}>
                View case studies
                <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <Link href="/contact" className={btnSecondary}>
                Discuss your project
              </Link>
            </div>
          </HeroItem>
        </HeroStagger>
      </section>

      {/* 2. CLIENT CASE STUDIES: verified, finished work, shown only as far
          as each client has approved (see publicView in data/projects) */}
      {caseStudies.length > 0 && (
        <section
          id="case-studies"
          aria-labelledby="case-studies-heading"
          className={`scroll-mt-24 ${sectionY}`}
        >
          <div className={wrap}>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand dark:text-brand-ink">
                <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
                Verified client work
              </p>
              <h2 id="case-studies-heading" className={`mt-6 ${h2}`}>
                Client case <Serif>studies</Serif>
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-[30px] text-fg-2">
                Finished projects, published with the client&apos;s permission.
                Any results we show are measured and approved by the client.
              </p>
            </Reveal>
            <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
              {caseStudies.map((c) => {
                const view = publicView(c);
                return (
                  <li key={c.slug}>
                    <SpotlightCard
                      href={`/case-studies/${c.slug}`}
                      className={`flex h-full flex-col rounded-3xl border border-line bg-sheet p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow] duration-300 ${ease} hover:shadow-[0_16px_40px_-24px_rgba(15,23,42,0.25)] motion-reduce:transition-none sm:p-8 ${focusRing}`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand dark:text-brand-ink">
                          <ShieldCheck
                            size={14}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          {kindLabel[c.kind]}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm text-fg-2">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full"
                            style={{
                              backgroundColor: categoryColor[c.category],
                            }}
                          />
                          {c.category}
                        </span>
                      </div>

                      <h3
                        className={`mt-5 text-balance text-2xl font-medium leading-tight tracking-[-0.02em] text-fg transition-colors duration-300 ${ease} group-hover:text-brand group-focus-visible:text-brand dark:group-hover:text-brand-ink motion-reduce:transition-none`}
                      >
                        {c.title}
                      </h3>
                      <p className="mt-2 text-sm text-fg-3">
                        {view.client} · {view.industry}
                      </p>
                      <p className="mt-4 text-[15px] leading-[24px] text-fg-2">
                        {c.summary}
                      </p>

                      {/* Approved outcomes only (empty until cleared) */}
                      {view.changes.length > 0 && (
                        <ul className="mt-5 space-y-2">
                          {view.changes.slice(0, 2).map((ch) => (
                            <li
                              key={ch}
                              className="flex gap-2 text-[15px] leading-[22px] text-fg"
                            >
                              <Check
                                size={16}
                                strokeWidth={2}
                                aria-hidden="true"
                                className="mt-0.5 shrink-0 text-brand dark:text-brand-ink"
                              />
                              {ch}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-auto pt-8">
                        {/* How it connects: lit one step after another on hover */}
                        <ol
                          aria-label="How it connects"
                          className="grid gap-3"
                          style={{
                            gridTemplateColumns: `repeat(${c.flow.length}, minmax(0, 1fr))`,
                          }}
                        >
                          {c.flow.map((s, i) => (
                            <li key={`${s.name}-${i}`} className="min-w-0">
                              <div
                                aria-hidden="true"
                                className="flex items-center"
                              >
                                <span
                                  className={`size-2.5 shrink-0 rounded-full border border-fg-3/40 bg-sheet transition-[background-color,border-color] duration-300 ${ease} group-hover:border-brand group-hover:bg-brand group-focus-visible:border-brand group-focus-visible:bg-brand motion-reduce:transition-none`}
                                  style={{
                                    transitionDelay: `${i * 2 * STEP_MS}ms`,
                                  }}
                                />
                                {i < c.flow.length - 1 && (
                                  <span className="relative -mr-3 ml-2 h-px flex-1 overflow-hidden bg-line">
                                    <span
                                      className={`absolute inset-0 origin-left scale-x-0 bg-brand transition-transform duration-200 ${ease} group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none`}
                                      style={{
                                        transitionDelay: `${(i * 2 + 1) * STEP_MS}ms`,
                                      }}
                                    />
                                  </span>
                                )}
                              </div>
                              <p
                                className="mt-3 pr-2 text-[13px] leading-[18px] text-fg-3 transition-colors duration-300 group-hover:text-fg group-focus-visible:text-fg motion-reduce:transition-none"
                                style={{
                                  transitionDelay: `${i * 2 * STEP_MS}ms`,
                                }}
                              >
                                {s.name}
                              </p>
                            </li>
                          ))}
                        </ol>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                          <p className="text-[13px] text-fg-3">
                            <span className="sr-only">Built with: </span>
                            {c.stack.slice(0, 3).join(" · ")}
                          </p>
                          <span className="inline-flex shrink-0 items-center gap-3 text-[15px] font-medium text-fg">
                            Read the case study
                            <span
                              aria-hidden="true"
                              className={`grid size-10 place-items-center rounded-full border border-line text-fg-2 transition-[background-color,border-color,color] duration-300 ${ease} group-hover:border-brand group-hover:bg-brand group-hover:text-white group-focus-visible:border-brand group-focus-visible:bg-brand group-focus-visible:text-white motion-reduce:transition-none`}
                            >
                              <ArrowUpRight
                                size={18}
                                strokeWidth={1.75}
                                className={`transition-transform duration-300 ${ease} group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none`}
                              />
                            </span>
                          </span>
                        </div>
                      </div>
                    </SpotlightCard>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <FinalCta />
    </div>
  );
}
