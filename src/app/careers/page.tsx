"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Clock3,
  Mail,
  MapPin,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";
import { Container, Section } from "@/components/ui/Section";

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
    title: "Digital Marketing Strategist",
    department: "Growth",
    location: "Remote / India",
    type: "Full-time",
    description:
      "Turn sharp thinking into digital campaigns that help ambitious businesses get found and remembered.",
    tags: ["Strategy", "Content", "1+ year"],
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
  [
    Sparkles,
    "Work with purpose",
    "Solve real business problems for people who value good work.",
  ],
  [
    Users,
    "Small, kind team",
    "Have a voice, own your work, and learn alongside thoughtful people.",
  ],
  [
    Clock3,
    "Flexibility built in",
    "Do your best work with a flexible hybrid and remote-friendly rhythm.",
  ],
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(roles[0].title);
  const [submitted, setSubmitted] = useState(false);

  function chooseRole(title: string) {
    setSelectedRole(title);
    document
      .getElementById("apply")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="service-hero hero-grid relative overflow-hidden pb-20 pt-40 sm:pb-28 sm:pt-48">
        <div className="hero-blob hero-blob-one" />
        <div className="hero-blob hero-blob-two" />
        <Container className="relative">
          <div className="max-w-4xl">
            <p className="eyebrow">Careers at SRG Digi World</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.02] tracking-[-0.07em] text-slate-950 sm:text-7xl lg:text-[5.8rem]">
              Do work that moves{" "}
              <span className="gradient-text">businesses forward.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              Bring your curiosity, craft, and point of view to a team making
              technology feel more human for ambitious businesses.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#open-roles" className="button-primary">
                See open positions <ArrowDown size={17} />
              </a>
              <a href="#apply" className="button-secondary">
                Send a general application <ArrowRight size={17} />
              </a>
            </div>
          </div>
          <div className="mt-20 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-200/80 pt-7 sm:grid-cols-3">
            <Stat value="04" label="open positions" />
            <Stat value="02" label="ways to work" />
            <Stat value="01" label="team to grow with" />
          </div>
        </Container>
      </section>


         <Section className="py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
            <div>
              <p className="eyebrow">Why join us</p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.05em] text-slate-950 sm:text-5xl">
                Good people do their best work here.
              </h2>
              <p className="mt-5 max-w-md text-base leading-8 text-slate-500">
                We believe the best teams are built on trust, shared standards,
                and enough room for every person to bring their full self to the
                work.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {benefits.map(([Icon, title, text]) => {
                const BenefitIcon = Icon as typeof Sparkles;
                return (
                  <div
                    key={title as string}
                    className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5"
                  >
                    <div className="grid size-11 place-items-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                      <BenefitIcon size={19} />
                    </div>
                    <h3 className="mt-5 font-bold text-slate-950">
                      {title as string}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {text as string}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      <Section
        id="open-roles"
        className="bg-slate-50/80 py-12"
        aria-labelledby="roles-title"
      >
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Open positions</p>
              <h2
                id="roles-title"
                className="mt-4 text-4xl font-bold tracking-[-0.05em] text-slate-950 sm:text-5xl"
              >
                Find your next chapter.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-500">
              Don&apos;t see the perfect fit? We&apos;re always happy to meet
              great people.
            </p>
          </div>
          <div className="mt-10 grid gap-4">
            {roles.map((role) => (
              <article
                key={role.title}
                className="group rounded-[1.35rem] border border-slate-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
                  <div className="max-w-2xl">
                    <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
                      <span>{role.department}</span>
                      <span className="text-slate-300">/</span>
                      <span className="text-slate-400">{role.type}</span>
                    </div>
                    <h3 className="text-xl font-bold tracking-[-0.03em] text-slate-950 sm:text-2xl">
                      {role.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {role.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-start gap-4 lg:items-end">
                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                      <MapPin size={15} className="text-blue-500" />
                      {role.location}
                    </span>
                    <button
                      type="button"
                      onClick={() => chooseRole(role.title)}
                      className="button-primary px-5 py-3 text-sm"
                    >
                      Apply for this role{" "}
                      <ArrowRight
                        size={16}
                        className="transition group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section
        id="apply"
        className="scroll-mt-24 bg-[#f7f9fc] dark:bg-[#0b1220] py-12"
        aria-labelledby="apply-title"
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-24">
            <div className="lg:pt-5">
              <p className="eyebrow">Apply now</p>
              <h2
                id="apply-title"
                className="mt-4 text-4xl font-bold tracking-[-0.05em] text-slate-950 dark:text-slate-100 sm:text-5xl"
              >
                Let&apos;s make something meaningful.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-500 dark:text-slate-400">
                Tell us a little about yourself and the kind of work you want to
                do. We&apos;ll get back to you if there&apos;s a potential fit.
              </p>
              <div className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-300">
                <p className="flex items-center gap-3">
                  <Mail size={17} className="text-blue-600" />{" "}
                  careers@srgdigiworld.com
                </p>
                <p className="flex items-center gap-3">
                  <BriefcaseBusiness size={17} className="text-blue-600" />{" "}
                  Chandigarh · India
                </p>
              </div>
            </div>
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-slate-700/60 dark:bg-[#111c2e] dark:shadow-black/20 sm:p-9"
            >
              {submitted ? (
                <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
                  <div className="grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
                    <Check size={28} />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-slate-950 dark:text-slate-100">
                    Application received.
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Thanks for reaching out. Our team will review your
                    application and be in touch soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Send another application
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-7">
                    <p className="text-xl font-bold tracking-[-0.03em] text-slate-950 dark:text-slate-100">
                      Start a conversation
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Fields marked with * are required.
                    </p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name *">
                      <input
                        required
                        name="name"
                        placeholder="Jane Smith"
                        className="form-input"
                      />
                    </Field>
                    <Field label="Email address *">
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="jane@email.com"
                        className="form-input"
                      />
                    </Field>
                    <Field label="Phone number">
                      <input
                        name="phone"
                        placeholder="+91 98765 43210"
                        className="form-input"
                      />
                    </Field>
                    <Field label="Position applying for *">
                      <select
                        required
                        value={selectedRole}
                        onChange={(event) =>
                          setSelectedRole(event.target.value)
                        }
                        name="role"
                        className="form-input"
                      >
                        {roles.map((role) => (
                          <option key={role.title}>{role.title}</option>
                        ))}
                        <option>General application</option>
                      </select>
                    </Field>
                    <Field label="Resume / CV *" full>
                      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3.5 text-sm text-slate-500 transition hover:border-blue-400 hover:bg-blue-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
                        <Upload size={18} className="text-blue-600" />
                        <span>Choose a PDF, DOC, or DOCX file</span>
                        <input
                          required
                          type="file"
                          name="resume"
                          accept=".pdf,.doc,.docx"
                          className="sr-only"
                        />
                      </label>
                    </Field>
                    <Field label="A note about you *" full>
                      <textarea
                        required
                        name="message"
                        placeholder="What should we know about you?"
                        className="form-input min-h-32 resize-y"
                      />
                    </Field>
                  </div>
                  <button type="submit" className="button-primary mt-7">
                    Submit application <ArrowRight size={17} />
                  </button>
                </>
              )}
            </form>
          </div>
        </Container>
      </Section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-3xl font-bold tracking-[-0.06em] text-slate-950">
        {value}
      </p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
        {label}
      </p>
    </div>
  );
}
function Field({
  label,
  children,
  full = false,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label className={full ? "sm:col-span-2" : ""}>
      <span className="mb-2 block text-sm font-bold text-slate-700">
        {label}
      </span>
      {children}
    </label>
  );
}
