"use client";

import Image from "next/image";
import type { ChangeEvent, FormEvent } from "react";
import { useId, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Clock3,
  Mail,
  MapPin,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";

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
    icon: Sparkles,
    title: "Work with purpose",
    text: "Solve real business problems for people who value good work.",
  },
  {
    icon: Users,
    title: "Small, kind team",
    text: "Have a voice, own your work, and learn alongside thoughtful people.",
  },
  {
    icon: Clock3,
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

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

const fieldClasses =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-[#3F56F1] focus:bg-white focus:ring-4 focus:ring-[#3F56F1]/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-[#a3ff12] dark:focus:bg-white/10 dark:focus:ring-[#a3ff12]/10";

const labelClasses =
  "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300";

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
    <div className="min-h-screen p-3 transition-colors duration-500">
      <div className="relative isolate mx-auto max-w-560 overflow-hidden">
        {/* =====================================================
            1. HERO — text left, open roles card right
        ===================================================== */}
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#0b1220] pb-20 pt-36 text-white sm:pb-28 sm:pt-44">
          <Image
            src="/images/hero-1.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="absolute inset-0 -z-20 object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#3F56F1]/30 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[24rem] w-[24rem] rounded-full bg-[#a3ff12]/10 blur-[120px]"
          />

          <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-24 lg:px-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-slate-100 backdrop-blur">
                <span className="size-1.5 rounded-full bg-[#a3ff12]" />
                Careers at SRG Digi World
              </span>

              <h1 className="mt-8 max-w-3xl text-5xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
                Do work that moves businesses forward.
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
                Bring your curiosity, craft, and point of view to a team making
                technology feel more human for ambitious businesses.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#open-roles"
                  className={`group inline-flex h-14 items-center gap-3 rounded-full bg-[#a3ff12] py-1 pl-8 pr-1 text-sm font-bold text-slate-950 transition-colors hover:bg-[#b7ff45] focus-visible:outline-[#a3ff12] ${focusRing}`}
                >
                  See open positions
                  <span className="flex size-12 items-center justify-center rounded-full bg-slate-950 text-white">
                    <ArrowDown
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-y-0.5"
                    />
                  </span>
                </a>
                <a
                  href="#apply"
                  className={`inline-flex h-14 items-center rounded-full border border-white/25 px-8 text-sm font-bold transition-colors hover:bg-white/10 ${focusRing}`}
                >
                  Send a general application
                </a>
              </div>

              <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
                {[
                  { value: String(roles.length), label: "Open positions" },
                  { value: "2", label: "Ways to work" },
                  { value: "1", label: "Team to grow with" },
                ].map((s) => (
                  <div key={s.label}>
                    <dd className="text-4xl font-bold tracking-tight">
                      {s.value}
                    </dd>
                    <dt className="mt-1 text-sm text-slate-400">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            {/* Quick role list */}
            <aside
              aria-label="Open roles"
              className="rounded-[2rem] border border-white/15 bg-white/10 p-5 backdrop-blur-xl sm:p-7"
            >
              <div className="flex items-center justify-between px-2">
                <h2 className="text-lg font-bold">Now hiring</h2>
                <span className="rounded-full bg-[#a3ff12]/15 px-3 py-1 text-xs font-semibold text-[#a3ff12]">
                  {roles.length} roles
                </span>
              </div>
              <ul className="mt-4 grid gap-2">
                {roles.map((r) => (
                  <li key={r.title}>
                    <button
                      type="button"
                      onClick={() => chooseRole(r.title)}
                      className={`group flex w-full items-center justify-between gap-4 rounded-2xl bg-white/[0.07] p-4 text-left transition-colors hover:bg-white/[0.14] focus-visible:outline-[#a3ff12] ${focusRing}`}
                    >
                      <span>
                        <span className="block text-sm font-bold">
                          {r.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-300">
                          {r.location}
                        </span>
                      </span>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-slate-950 transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#a3ff12]">
                        <ArrowUpRight size={16} />
                      </span>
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
        <section className="mt-5 rounded-[2rem] bg-[#f7f5f0] py-16 dark:bg-[#090d1c] sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_1.6fr] lg:gap-24 lg:px-14">
            <div>
              <p className="text-sm font-semibold text-[#3F56F1] dark:text-[#a3ff12]">
                Why join us
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl">
                Good people do their best work here.
              </h2>
              <p className="mt-6 text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg">
                We believe the best teams are built on trust, shared standards,
                and enough room for every person to bring their full self to the
                work.
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-3">
              {benefits.map((b) => (
                <li
                  key={b.title}
                  className="rounded-3xl border border-black/5 bg-white p-7 transition-colors hover:border-[#3F56F1]/40 dark:border-white/10 dark:bg-[#11111a] dark:hover:border-[#a3ff12]/40"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#3F56F1] text-white dark:bg-[#a3ff12] dark:text-slate-950">
                    <b.icon size={22} />
                  </span>
                  <h3 className="mt-6 text-lg font-bold text-slate-950 dark:text-white">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {b.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* =====================================================
            3. OPEN ROLES — with department filter
        ===================================================== */}
        <section
          id="open-roles"
          className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold text-[#3F56F1] dark:text-[#a3ff12]">
                  Open positions
                </p>
                <h2 className="mt-4 text-4xl font-bold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl">
                  Find your next chapter.
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter by department"
                className="flex flex-wrap gap-2"
              >
                {departments.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDept(d)}
                    aria-pressed={dept === d}
                    className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${focusRing} ${
                      dept === d
                        ? "border-[#3F56F1] bg-[#3F56F1] text-white dark:border-[#a3ff12] dark:bg-[#a3ff12] dark:text-slate-950"
                        : "border-slate-300 text-slate-700 hover:border-[#3F56F1] dark:border-white/15 dark:text-slate-300 dark:hover:border-[#a3ff12]"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <ul className="grid gap-4">
              {visibleRoles.map((role) => (
                <li
                  key={role.title}
                  className="group flex flex-col gap-6 rounded-3xl border border-black/10 bg-white p-6 transition-colors hover:border-[#3F56F1]/50 dark:border-white/10 dark:bg-[#11111a] dark:hover:border-[#a3ff12]/40 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span className="rounded-full bg-[#3F56F1]/10 px-3 py-1 font-semibold text-[#3F56F1] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                        {role.department}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {role.type}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {role.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-400">
                      {role.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {role.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-5 md:items-end">
                    <span className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400">
                      <MapPin
                        size={16}
                        className="text-[#3F56F1] dark:text-[#a3ff12]"
                      />
                      {role.location}
                    </span>
                    <button
                      type="button"
                      onClick={() => chooseRole(role.title)}
                      className={`group/btn inline-flex h-12 items-center gap-3 rounded-full bg-slate-950 py-1 pl-6 pr-1 text-sm font-bold text-white transition-colors hover:bg-[#3F56F1] dark:bg-white dark:text-slate-950 dark:hover:bg-[#a3ff12] ${focusRing}`}
                    >
                      Apply for this role
                      <span className="grid size-10 place-items-center rounded-full bg-white/15 dark:bg-slate-950/10">
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                        />
                      </span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* =====================================================
            4. HOW HIRING WORKS (placeholder content)
        ===================================================== */}
        <section className="rounded-[2rem] bg-[#0b1220] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
            <p className="text-sm font-semibold text-[#a3ff12]">
              How hiring works
            </p>
            <h2 className="mt-4 max-w-2xl text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Simple, human and quick to respond.
            </h2>
            <ol className="mt-12 grid gap-4 md:grid-cols-3">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-7"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-[#a3ff12] text-sm font-bold text-slate-950">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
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
        <section id="apply" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_1.2fr] lg:gap-24 lg:px-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-sm font-semibold text-[#3F56F1] dark:text-[#a3ff12]">
                Apply now
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl">
                Let&apos;s make something meaningful.
              </h2>
              <p className="mt-6 text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg">
                Tell us a little about yourself and the kind of work you want to
                do. We&apos;ll get back to you if there&apos;s a potential fit.
              </p>

              <ul className="mt-10 space-y-4">
                <li className="flex items-center gap-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                  <span className="grid size-11 place-items-center rounded-full bg-[#3F56F1]/10 text-[#3F56F1] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                    <Mail size={18} />
                  </span>
                  careers@srgdigiworld.com
                </li>
                <li className="flex items-center gap-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                  <span className="grid size-11 place-items-center rounded-full bg-[#3F56F1]/10 text-[#3F56F1] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                    <BriefcaseBusiness size={18} />
                  </span>
                  Chandigarh · India
                </li>
              </ul>
            </div>

            <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#11111a] dark:shadow-none sm:p-10">
              {submitted ? (
                <div
                  role="status"
                  className="flex min-h-[460px] flex-col items-center justify-center text-center"
                >
                  <span className="grid size-20 place-items-center rounded-full bg-[#3F56F1] text-white dark:bg-[#a3ff12] dark:text-slate-950">
                    <Check size={32} strokeWidth={3} />
                  </span>
                  <h3 className="mt-8 text-3xl font-bold text-slate-950 dark:text-white">
                    Application received!
                  </h3>
                  <p className="mt-4 max-w-sm text-base leading-7 text-slate-600 dark:text-slate-400">
                    Thanks for reaching out. Our team will review your
                    application and be in touch within 2-3 business days.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFileName("");
                    }}
                    className={`mt-8 rounded-full text-sm font-bold text-[#3F56F1] hover:underline dark:text-[#a3ff12] ${focusRing}`}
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
                        className={fieldClasses}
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
                        className={fieldClasses}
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
                        className={fieldClasses}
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
                        className={fieldClasses}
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
                      Resume / CV *
                    </label>
                    <div className="relative flex items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 transition-colors focus-within:border-[#3F56F1] hover:border-[#3F56F1] dark:border-white/20 dark:bg-white/5 dark:focus-within:border-[#a3ff12] dark:hover:border-[#a3ff12]">
                      <div className="flex items-center gap-3">
                        <span className="grid size-9 place-items-center rounded-lg bg-[#3F56F1]/10 text-[#3F56F1] dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                          <Upload size={16} />
                        </span>
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                          {fileName || "Upload PDF, DOC, or DOCX"}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-[#3F56F1] dark:text-[#a3ff12]">
                        Browse
                      </span>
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
                      className={`${fieldClasses} resize-y`}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#3F56F1] text-sm font-bold text-white transition-colors hover:bg-[#3347d1] dark:bg-[#a3ff12] dark:text-slate-950 dark:hover:bg-[#b7ff45] ${focusRing}`}
                  >
                    Submit application
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
