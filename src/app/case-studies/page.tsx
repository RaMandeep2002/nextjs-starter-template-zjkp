import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import FinalCta from "@/components/sections/FinalCTA";
import { ProjectList } from "@/components/sections/ProjectList";
import { HeroItem, HeroStagger } from "@/components/Motions";
import { Reveal } from "@/components/ui/Reveal";
import {
  btnPrimary,
  btnSecondary,
  focusRing,
  h2,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import { caseStudies } from "@/data/projects";

export const metadata: Metadata = {
  title: "Case studies and projects",
  description:
    "Zoho, Salesforce and website projects from SRG Digi World: what we build, how the systems connect and what changes for your team.",
  alternates: { canonical: "/case-studies" },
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
              See the problems we take on, the systems we connect and what
              changes for the people who use them.
            </p>
          </HeroItem>
          <HeroItem>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projects" className={btnPrimary}>
                Browse projects
                <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <Link href="/contact" className={btnSecondary}>
                Discuss your project
              </Link>
            </div>
          </HeroItem>
        </HeroStagger>
      </section>

      {/* 2. CASE STUDIES */}
      <section className={sectionY}>
        <div className={wrap}>
          <h2 className={h2}>
            Case <Serif>studies</Serif>
          </h2>
          <ul className="mt-12 grid gap-6 lg:mt-16">
            {caseStudies.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/case-studies/${c.slug}`}
                  className={`group grid rounded-3xl border border-line bg-sheet p-2 transition-colors duration-150 hover:border-fg/20 ${
                    c.image ? "lg:grid-cols-[1.4fr_1fr]" : ""
                  } ${focusRing}`}
                >
                  {c.image && (
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-canvas">
                      <Image
                        src={c.image.src}
                        alt={c.image.alt}
                        fill
                        sizes="(min-width: 1024px) 710px, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="flex flex-col justify-between gap-10 p-6 sm:p-8">
                    <div>
                      <p className="text-sm text-fg-3">
                        {c.client} · {c.category}
                      </p>
                      <h3 className="mt-4 text-balance text-3xl font-medium leading-tight tracking-[-0.02em] text-fg">
                        {c.title}
                      </h3>
                      <p className="mt-4 text-[15px] leading-[24px] text-fg-2">
                        {c.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[15px] font-medium text-fg">
                      Read the case study
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="text-fg-3 transition-colors duration-150 group-hover:text-fg"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. PROJECTS WE WORK ON */}
      <section
        id="projects"
        className={`scroll-mt-24 border-t border-line ${sectionY}`}
      >
        <div className={wrap}>
          <Reveal>
            <h2 className={h2}>
              Projects we <Serif>work on</Serif>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-[30px] text-fg-2">
              Typical scopes rather than named clients. Each one shows the
              starting point, what we build and how the parts connect.
            </p>
          </Reveal>
          <ProjectList />
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
