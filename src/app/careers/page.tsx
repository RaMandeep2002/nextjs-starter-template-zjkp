"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useId, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, MapPin, Upload } from "lucide-react";
import {
  btnPrimary,
  btnSecondary,
  fieldLabel,
  focusRing,
  h2,
  inputBase,
  Label,
  sectionY,
  Serif,
  wrap,
} from "@/components/sections/home-ui";
import Link from "next/link";

const roles = [
  {
    title: "Zoho Implementation Consultant",
    department: "Consulting",
    location: "Chandigarh / Hybrid",
    type: "Full-time",
    description:
      "Lead clients from first conversation to a Zoho system that actually makes their work simpler.",
    tags: ["Zoho CRM", "Client success", "2+ years"],
  },
  {
    title: "Salesforce Developer",
    department: "Technology",
    location: "Chandigarh / Hybrid",
    type: "Full-time",
    description:
      "Build thoughtful Salesforce solutions that connect people, processes, and better customer experiences.",
    tags: ["Salesforce", "Apex", "2+ years"],
  },
  {
    title: "Frontend Developer",
    department: "Technology",
    location: "Remote / India",
    type: "Full-time",
    description:
      "Shape fast, accessible web experiences with a team that cares about the details behind every interaction.",
    tags: ["React", "Next.js", "2+ years"],
  },
];

const benefits = [
  {
    title: "Work with purpose",
    text: "Solve real business problems for people who value good work.",
  },
  {
    title: "Small, kind team",
    text: "Have a voice, own your work, and learn alongside thoughtful people.",
  },
  {
    title: "Flexibility built in",
    text: "Do your best work with a flexible hybrid and remote-friendly rhythm.",
  },
];

/* Placeholder content: replace with your real hiring process */
const steps = [
  {
    title: "Apply",
    text: "Send your resume and a short note about the work you want to do.",
  },
  {
    title: "Talk with us",
    text: "A relaxed conversation about your experience and how we work.",
  },
  {
    title: "Join the team",
    text: "If it's a fit, we'll agree on a start date and get you set up.",
  },
];

const departments = [
  "All",
  ...Array.from(new Set(roles.map((r) => r.department))),
];

const labelClasses = `mb-2 block ${fieldLabel}`;

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(roles[0].title);
  const [dept, setDept] = useState("All");
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");
  const uid = useId();

  const visibleRoles = roles.filter(
    (r) => dept === "All" || r.department === dept,
  );

  function scrollTo(id: string) {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }

  function chooseRole(title: string) {
    setSelectedRole(title);
    scrollTo("apply");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: send the form data (including the file) to your backend or email service.
    setSubmitted(true);
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    setFileName(e.target.files?.[0]?.name ?? "");
  }

  return (
    <div>
      {/* =====================================================
          1. HERO: text left, open roles card right
      ===================================================== */}
      <section className={`${wrap} pt-12 lg:pt-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <Label>Careers at SRG Digi World</Label>
            <h1 className="mt-6 max-w-3xl text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.5rem]">
              Do work that moves businesses <Serif>forward</Serif>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[30px] text-fg-2">
              Bring your curiosity, craft, and point of view to a team making
              technology feel more human for ambitious businesses.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="#open-roles"
                className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.175rem] transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none ${focusRing}`}
              >
                {/* Text pill */}
                <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
                  See open positions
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
              <a href="#apply" className={btnSecondary}>
                Send a general application
              </a>
            </div>
          </div>

          {/* Quick role list */}
          <aside
            aria-label="Open roles"
            className="rounded-3xl border border-line bg-canvas p-2"
          >
            <div className="flex items-baseline justify-between px-4 pb-2 pt-4">
              <h2 className="text-[15px] font-medium text-fg">Now hiring</h2>
              <span className="font-mono text-xs tabular-nums text-fg-3">
                {roles.length} roles
              </span>
            </div>
            <ul className="divide-y divide-line">
              {roles.map((r) => (
                <li key={r.title}>
                  <button
                    type="button"
                    onClick={() => chooseRole(r.title)}
                    className={`group flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left transition-colors duration-150 hover:bg-sheet ${focusRing}`}
                  >
                    <span>
                      <span className="block text-[15px] font-medium text-fg">
                        {r.title}
                      </span>
                      <span className="mt-1 block text-sm text-fg-3">
                        {r.location}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      className="shrink-0 text-fg-3 transition-colors duration-150 group-hover:text-fg"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* =====================================================
          2. WHY JOIN US
      ===================================================== */}
      <section className={sectionY}>
        <div className={wrap}>
          <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <div>
              <Label>Why join us</Label>
              <h2 className={`mt-4 ${h2}`}>
                Good people do their best work <Serif>here</Serif>
              </h2>
            </div>
            <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
              We believe the best teams are built on trust, shared standards,
              and enough room for every person to bring their full self to the
              work.
            </p>
          </div>

          <ol className="mt-12 grid border-t border-line sm:grid-cols-3 lg:mt-16">
            {benefits.map((b, i) => (
              <li
                key={b.title}
                className={`border-b border-line py-8 sm:border-b-0 sm:pr-8 ${
                  i > 0 ? "sm:border-l sm:pl-8" : ""
                }`}
              >
                <span className="font-mono text-sm tabular-nums text-fg-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-medium text-fg">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-fg-2">
                  {b.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =====================================================
          3. OPEN ROLES: with department filter
      ===================================================== */}
      <section
        id="open-roles"
        className={`scroll-mt-24 border-t border-line ${sectionY}`}
      >
        <div className={wrap}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Label>Open positions</Label>
              <h2 className={`mt-4 ${h2}`}>
                Find your next <Serif>chapter</Serif>
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter by department"
              className="inline-flex w-fit gap-1 rounded-full border border-line p-1"
            >
              {departments.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDept(d)}
                  aria-pressed={dept === d}
                  className={`flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors duration-150 ${focusRing} ${
                    dept === d
                      ? "bg-fg text-canvas"
                      : "text-fg-2 hover:bg-raised hover:text-fg"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-12 border-t border-line">
            {visibleRoles.map((role) => (
              <li
                key={role.title}
                className="flex flex-col gap-6 border-b border-line py-8 md:flex-row md:items-center md:justify-between md:gap-12"
              >
                <div className="max-w-2xl">
                  <p className="text-sm text-fg-3">
                    {role.department} · {role.type}
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-fg">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-fg-2">
                    {role.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {role.tags.map((t) => (
                      <li
                        key={t}
                        className="flex h-8 items-center rounded-full border border-line px-3 text-sm text-fg-2"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex shrink-0 flex-col items-start gap-4 md:items-end">
                  <span className="flex items-center gap-2 text-sm text-fg-2">
                    <MapPin size={16} strokeWidth={1.5} className="text-fg-3" />
                    {role.location}
                  </span>
                  <button
                    type="button"
                    onClick={() => chooseRole(role.title)}
                    className={btnSecondary}
                  >
                    Apply for this role
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =====================================================
          4. HOW HIRING WORKS: the one inverted panel
      ===================================================== */}
      <section className="px-4 sm:px-6">
        <div className="mx-auto max-w-[1280px] rounded-3xl bg-fg px-6 py-20 text-canvas sm:px-12 lg:px-16 lg:py-24">
          <p className="text-sm font-medium text-canvas/60">How hiring works</p>
          <h2 className="mt-4 max-w-2xl text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            Simple, human and quick to respond
          </h2>
          <ol className="mt-12 grid border-t border-canvas/15 md:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`border-b border-canvas/15 py-8 md:border-b-0 md:pr-8 ${
                  i > 0 ? "md:border-l md:pl-8" : ""
                }`}
              >
                <span className="font-mono text-sm tabular-nums text-canvas/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-canvas/70">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =====================================================
          5. APPLY FORM
      ===================================================== */}
      <section id="apply" className={`scroll-mt-24 ${sectionY}`}>
        <div
          className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24`}
        >
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Label>Apply now</Label>
            <h2 className={`mt-4 ${h2}`}>
              Let&apos;s make something <Serif>meaningful</Serif>
            </h2>
            <p className="mt-6 text-lg leading-[30px] text-fg-2">
              Tell us a little about yourself and the kind of work you want to
              do. We&apos;ll get back to you if there&apos;s a potential fit.
            </p>

            <dl className="mt-10 border-t border-line">
              <div className="grid grid-cols-[96px_1fr] gap-4 border-b border-line py-4 text-[15px]">
                <dt className="text-fg-3">Email</dt>
                <dd>
                  <a
                    href="mailto:careers@srgdigiworld.com"
                    className={`rounded text-fg underline decoration-fg/20 underline-offset-4 transition-colors duration-150 hover:decoration-fg ${focusRing}`}
                  >
                    careers@srgdigiworld.com
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[96px_1fr] gap-4 border-b border-line py-4 text-[15px]">
                <dt className="text-fg-3">Office</dt>
                <dd className="text-fg">Chandigarh, India</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-line bg-canvas p-6 sm:p-10">
            {submitted ? (
              <div
                role="status"
                className="flex min-h-[460px] flex-col items-center justify-center text-center"
              >
                <span className="grid size-12 place-items-center rounded-full bg-raised text-fg">
                  <Check size={20} strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-fg">
                  Application received
                </h3>
                <p className="mt-2 max-w-sm text-[15px] leading-[24px] text-fg-2">
                  Thanks for reaching out. Our team will review your application
                  and be in touch within 2 to 3 business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFileName("");
                  }}
                  className={`mt-8 ${btnSecondary}`}
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${uid}-name`} className={labelClasses}>
                      Full name *
                    </label>
                    <input
                      id={`${uid}-name`}
                      required
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Smith"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-email`} className={labelClasses}>
                      Email address *
                    </label>
                    <input
                      id={`${uid}-email`}
                      required
                      type="email"
                      autoComplete="email"
                      placeholder="jane@email.com"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${uid}-phone`} className={labelClasses}>
                      Phone number
                    </label>
                    <input
                      id={`${uid}-phone`}
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-role`} className={labelClasses}>
                      Position applying for *
                    </label>
                    <select
                      id={`${uid}-role`}
                      required
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className={inputBase}
                    >
                      {roles.map((r) => (
                        <option key={r.title}>{r.title}</option>
                      ))}
                      <option>General application</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor={`${uid}-cv`} className={labelClasses}>
                    Resume or CV *
                  </label>
                  <div className="relative flex items-center justify-between gap-4 rounded-[10px] border border-dashed border-fg/20 bg-sheet px-4 py-4 transition-colors duration-150 focus-within:border-brand hover:border-fg/40">
                    <span className="flex min-w-0 items-center gap-3 text-[15px] text-fg-2">
                      <Upload
                        size={16}
                        strokeWidth={1.5}
                        className="shrink-0 text-fg-3"
                      />
                      <span className="truncate">
                        {fileName || "PDF, DOC or DOCX"}
                      </span>
                    </span>
                    <span className="text-sm font-medium text-fg">Browse</span>
                    <input
                      id={`${uid}-cv`}
                      required
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="absolute inset-0 size-full cursor-pointer opacity-0"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${uid}-note`} className={labelClasses}>
                    A note about you *
                  </label>
                  <textarea
                    id={`${uid}-note`}
                    required
                    rows={4}
                    placeholder="What should we know about you?"
                    className={`${inputBase} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  className={`${btnPrimary} w-full justify-center`}
                >
                  Submit application
                  <ArrowRight size={16} strokeWidth={1.75} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
