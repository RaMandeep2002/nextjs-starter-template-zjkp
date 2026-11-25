import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cloud,
  Code2,
  Lightbulb,
  Megaphone,
  Quote,
  Star,
  Target,
  Users,
} from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  AnimatedBar,
  CountUp,
  HeroItem,
  HeroStagger,
  Lift,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motions";

export const metadata: Metadata = {
  title: "About us | SRG Digi World",
  description:
    "Meet SRG Digi World, a digital systems partner for ambitious businesses.",
};

/* ---------------- Data (replace with your real content) ---------------- */
const stats = [
  { value: "10+", label: "Years of experience" },
  { value: "250+", label: "Projects delivered" },
  { value: "98%", label: "Client retention" },
  { value: "40+", label: "Team members" },
];

const services = [
  {
    icon: Cloud,
    title: "Zoho & Salesforce",
    text: "CRM implementation, workflow automation and integrations tailored to how your team actually sells and supports customers.",
    href: "/services",
  },
  {
    icon: Code2,
    title: "Web design & development",
    text: "Fast, accessible websites and web apps designed to convert — from marketing sites to custom dashboards.",
    href: "/website-development",
  },
  {
    icon: Megaphone,
    title: "Custom development",
    text: "Bespoke applications and integrations built around your workflows — APIs, internal tools and automation that scale with you.",
    href: "/custom-development",
  },
];

const skills = [
  { label: "CRM & automation", value: 95 },
  { label: "Web development", value: 90 },
  { label: "Custom development", value: 85 },
];

const pillars = [
  {
    icon: Lightbulb,
    title: "Inventive",
    text: "We stay curious and look for the smarter route.",
  },
  {
    icon: Target,
    title: "Purposeful",
    text: "We keep the work anchored to outcomes that matter.",
  },
  {
    icon: Users,
    title: "Human",
    text: "We build with your people, not around them.",
  },
  {
    icon: Check,
    title: "Committed",
    text: "We stay close enough to make progress stick.",
  },
];

const testimonials = [
  {
    quote:
      "They understood our business before touching a single tool. Our sales process finally feels connected.",
    name: "Amit Verma",
    role: "Operations Head, Northwind Retail",
  },
  {
    quote:
      "Clear communication, steady delivery and real support after launch. We have worked with them for three years now.",
    name: "Sana Khan",
    role: "Founder, Brightpath Learning",
  },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

export default function AboutPage() {
  return (
    <div className="min-h-screen p-2 transition-colors duration-500 sm:p-4 lg:p-5">
      <div className="relative isolate mx-auto overflow-hidden">
        {/* =====================================================
            1. PAGE BANNER — breadcrumb + title + overlapping images
        ===================================================== */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-[#0b0d14] text-white dark:border dark:border-white/10">
          <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 pb-28 pt-16 sm:px-10 sm:pb-36 sm:pt-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20 lg:px-12 lg:pb-44 lg:pt-28">
            {/* Text */}
            <HeroStagger>
              <HeroItem>
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-wrap items-center gap-2 text-sm text-white/60"
                >
                  <Link
                    href="/"
                    className={`rounded transition-colors duration-150 hover:text-white ${focusRing}`}
                  >
                    Home
                  </Link>
                  <span aria-hidden="true" className="text-white/30">
                    /
                  </span>
                  <span aria-current="page" className="text-white">
                    About us
                  </span>
                </nav>
              </HeroItem>

              <HeroItem>
                <h1 className="mt-8 max-w-[16ch] text-balance text-[40px] font-medium leading-[1.05] tracking-[-0.025em] sm:text-[56px] lg:text-[64px] lg:tracking-[-0.03em]">
                  Technology is better when it feels human
                </h1>
              </HeroItem>

              <HeroItem>
                <p className="mt-6 max-w-[34rem] text-pretty text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                  We are a team of strategists, makers and technologists
                  helping businesses turn complexity into productive momentum.
                </p>
              </HeroItem>

              <HeroItem>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  {/* Same yellow pill as the service pages */}
                  <Link
                    href="/contact"
                    className={`group inline-flex h-12 items-center justify-between gap-4 rounded-full bg-[#FFD84D] py-1 pl-6 pr-1.5 text-[15px] font-medium text-[#111111] transition-colors duration-300 hover:bg-[#FFCB1F] ${focusRing}`}
                  >
                    <span>Work with us</span>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#FFD84D] transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={18} />
                    </span>
                  </Link>
                  <a
                    href="#story"
                    className={`inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-white/10 ${focusRing}`}
                  >
                    Our story
                  </a>
                </div>
              </HeroItem>
            </HeroStagger>

            {/* Visual: one photo, no stacked or floating extras */}
            <HeroStagger>
              <HeroItem>
                <figure>
                  <div className="relative aspect-[4/3.2] overflow-hidden rounded-[20px] border border-white/10 bg-[#11141c]">
                    <Image
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1400"
                      alt="The team working together around a table"
                      fill
                      priority
                      sizes="(min-width: 1024px) 44rem, 92vw"
                      className="object-cover"
                    />
                  </div>
                </figure>
              </HeroItem>
            </HeroStagger>
          </div>
        </section>

        {/* =====================================================
            2. COUNTER BAR — overlaps the banner
        ===================================================== */}
        <div className="relative z-20 -mt-16 px-2 sm:-mt-24 sm:px-8">
          <StaggerGroup
            as="dl"
            className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-2xl border border-black/5 bg-white shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#11111a] dark:shadow-black/40 sm:rounded-3xl lg:grid-cols-4"
          >
            {stats.map((s, i) => (
              <StaggerItem
                key={s.label}
                className={`flex flex-col-reverse px-4 py-6 text-center sm:px-6 sm:py-8 lg:py-10 ${
                  i % 2 === 1
                    ? "border-l border-black/5 dark:border-white/10"
                    : ""
                } ${
                  i > 1 ? "border-t border-black/5 dark:border-white/10" : ""
                } ${
                  i === 0
                    ? "lg:border-l-0"
                    : "lg:border-l lg:border-black/5 dark:lg:border-white/10"
                } ${i > 1 ? "lg:border-t-0" : ""}`}
              >
                <dt className="mt-1 text-xs font-medium text-slate-600 dark:text-neutral-400 sm:mt-2 sm:text-sm">
                  {s.label}
                </dt>
                <dd className="text-2xl font-bold tracking-tight text-[#3F56F1] dark:text-[#a3ff12] sm:text-4xl lg:text-5xl">
                  <CountUp value={s.value} />
                </dd>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* =====================================================
            3. WHO WE ARE — images, text, checklist, skill bars
        ===================================================== */}
        <section id="story" className="scroll-mt-28 py-16 sm:py-24 lg:py-32">
          <Container>
            <div className="grid items-center gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-28">
              <Reveal>
                <div className="relative mx-auto w-full max-w-md sm:max-w-xl lg:mx-0">
                  <div
                    className="absolute -left-3 -top-3 h-3/4 w-3/4 rounded-2xl bg-[#3F56F1]/10 dark:bg-[#a3ff12]/10 sm:-left-4 sm:-top-4 sm:rounded-[2rem]"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[4/4.6] w-[85%] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 sm:rounded-[2rem]">
                    <Image
                      src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=900"
                      alt="Our team at work"
                      fill
                      sizes="(min-width: 1024px) 30rem, 80vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 right-0 rounded-2xl bg-[#3F56F1] px-5 py-4 text-white shadow-xl dark:bg-[#a3ff12] dark:text-slate-950 sm:-bottom-6 sm:rounded-3xl sm:px-7 sm:py-6">
                    <p className="text-3xl font-black leading-none sm:text-5xl">
                      10+
                    </p>
                    <p className="mt-1 text-xs font-semibold sm:mt-2 sm:text-sm">
                      Years of digital excellence
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-6 lg:mt-0">
                  <p className="text-xs font-semibold text-[#3F56F1] dark:text-[#a3ff12] sm:text-sm">
                    Who we are
                  </p>
                  <h2 className="mt-2 text-2xl font-bold leading-[1.15] tracking-tight text-slate-950 dark:text-white sm:mt-3 sm:text-3xl md:text-4xl lg:text-5xl">
                    Your one-stop destination for digital excellence.
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-6 sm:text-lg">
                    We pride ourselves on exceptional service and support. Our
                    experts are passionate about helping businesses reach their
                    goals, with personalised solutions that drive real growth.
                  </p>

                  <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
                    {skills.map((s, i) => (
                      <div key={s.label}>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 sm:mb-2 sm:text-sm">
                          <span>{s.label}</span>
                          <span>{s.value}%</span>
                        </div>
                        <div
                          role="progressbar"
                          aria-label={s.label}
                          aria-valuenow={s.value}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10 sm:h-2.5"
                        >
                          <AnimatedBar
                            value={s.value}
                            delay={i * 0.1}
                            className="h-full rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* =====================================================
            4. SERVICES — icon boxes
        ===================================================== */}
        <Section className="py-2 sm:py-4">
          <div className="mx-2 rounded-2xl bg-[#f7f6f2] py-14 dark:bg-[#090d18] sm:mx-4 sm:rounded-[2rem] sm:py-20 md:mx-5 md:py-24 p-4">
            <Container>
              <SectionHeading
                eyebrow="What we do"
                title="Everything your business needs to grow online."
                align="center"
              />
              <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-3">
                {services.map((s, i) => (
                  <Reveal key={s.title} delay={i * 0.08}>
                    <Lift className="h-full">
                      <Link
                        href={s.href}
                        className={`group flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 transition-colors hover:border-[#3F56F1]/40 dark:border-white/10 dark:bg-[#11111a] dark:hover:border-[#a3ff12]/40 sm:rounded-3xl sm:p-8 ${focusRing}`}
                      >
                        <span className="grid size-12 place-items-center rounded-xl bg-[#3F56F1] text-white dark:bg-[#a3ff12] dark:text-slate-950 sm:size-14 sm:rounded-2xl">
                          <s.icon
                            size={22}
                            className="sm:h-[26px] sm:w-[26px]"
                          />
                        </span>
                        <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white sm:mt-7 sm:text-xl">
                          {s.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-7 text-slate-600 dark:text-neutral-400 sm:mt-3">
                          {s.text}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#3F56F1] dark:text-[#a3ff12] sm:mt-6">
                          Learn more
                          <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </span>
                      </Link>
                    </Lift>
                  </Reveal>
                ))}
              </div>
            </Container>
          </div>
        </Section>

        {/* =====================================================
            5. VALUES
        ===================================================== */}
        <Section className="py-16 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="What guides us"
              title="The right technology changes more than your tools."
              text="SRG Digi World started with a simple belief: businesses deserve better advice than a list of features. We get close to the work, understand what is holding a team back, and build a thoughtful path forward."
            />
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 dark:border-white/10 dark:bg-white/10 sm:mt-14 sm:grid-cols-2 sm:rounded-3xl lg:grid-cols-4">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="h-full bg-white p-6 dark:bg-[#0a0a0f] sm:p-8">
                    <p.icon
                      size={26}
                      className="text-[#3F56F1] dark:text-[#a3ff12] sm:h-7 sm:w-7"
                    />
                    <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white sm:mt-6">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-neutral-400">
                      {p.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* =====================================================
            6. VISION — dark block with quote
        ===================================================== */}
        <Section className="relative isolate mx-2 overflow-hidden rounded-2xl bg-[#0b1220] py-16 text-white sm:mx-4 sm:rounded-[2rem] sm:py-24 md:mx-5 p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-20 h-[20rem] w-[20rem] rounded-full bg-[#3F56F1]/20 blur-[100px] sm:h-[26rem] sm:w-[26rem] sm:blur-[120px] lg:h-[30rem] lg:w-[30rem]"
          />
          <Container>
            <div className="relative grid items-center gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <p className="text-xs font-semibold text-[#a3ff12] sm:text-sm">
                  Our vision
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] sm:mt-4 sm:text-4xl md:text-5xl lg:text-6xl">
                  Make meaningful progress feel possible.
                </h2>

                <StaggerGroup
                  as="ul"
                  className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3"
                >
                  {["Simpler", "Relevant", "Transformative"].map((tag) => (
                    <StaggerItem key={tag}>
                      <li className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-200 sm:px-5 sm:py-2 sm:text-sm">
                        {tag}
                      </li>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
              <figure className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:rounded-3xl sm:p-8 md:p-12">
                <Quote
                  className="h-8 w-8 text-[#a3ff12] sm:h-10 sm:w-10"
                  aria-hidden="true"
                />
                <blockquote className="mt-4 text-base leading-relaxed text-slate-200 sm:mt-5 sm:text-lg lg:text-xl">
                  In the ever-changing digital landscape, we envision and
                  deliver solutions that simplify challenges for the user and
                  remain relevant. We wish to reinvent innovation by building
                  digital capabilities that transform business landscapes.
                </blockquote>
              </figure>
            </div>
          </Container>
        </Section>

        {/* =====================================================
            8. TESTIMONIALS + CLIENT STRIP
        ===================================================== */}
        <Section className="py-2 sm:py-4">
          <div className="mx-2 rounded-2xl bg-[#f7f6f2] py-14 dark:bg-[#090d18] sm:mx-4 sm:rounded-[2rem] sm:py-20 md:mx-5 md:py-24 p-8">
            <Container>
              <SectionHeading
                eyebrow="Kind words"
                title="What our clients say."
                align="center"
              />
              <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 lg:grid-cols-2">
                {testimonials.map((t, i) => (
                  <Reveal key={t.name} delay={i * 0.08}>
                    <Lift className="h-full">
                      <figure className="h-full rounded-2xl border border-black/5 bg-white p-6 dark:border-white/10 dark:bg-[#11111a] sm:rounded-3xl sm:p-8 md:p-10">
                        <div
                          className="flex gap-0.5 text-[#d4af37]"
                          aria-label="5 out of 5 stars"
                        >
                          {[...Array(5)].map((_, k) => (
                            <Star
                              key={k}
                              size={16}
                              fill="currentColor"
                              strokeWidth={0}
                            />
                          ))}
                        </div>
                        <blockquote className="mt-4 text-base leading-relaxed text-slate-800 dark:text-slate-200 sm:mt-5 sm:text-lg">
                          {t.quote}
                        </blockquote>
                        <figcaption className="mt-5 flex items-center gap-3 sm:mt-6">
                          <span className="grid size-10 place-items-center rounded-full bg-[#3F56F1] text-sm font-bold text-white dark:bg-[#a3ff12] dark:text-slate-950 sm:size-11">
                            {t.name[0]}
                          </span>
                          <span>
                            <span className="block text-sm font-bold text-slate-950 dark:text-white">
                              {t.name}
                            </span>
                            <span className="block text-xs text-slate-500 dark:text-neutral-400">
                              {t.role}
                            </span>
                          </span>
                        </figcaption>
                      </figure>
                    </Lift>
                  </Reveal>
                ))}
              </div>
            </Container>
          </div>
        </Section>

        {/* =====================================================
            9. FINAL CTA
        ===================================================== */}
        <Section className="px-2 pb-6 pt-4 sm:px-4 sm:pb-8 sm:pt-6 md:px-5">
          <Container>
            <div className="relative overflow-hidden rounded-2xl bg-[#3F56F1] px-5 py-12 text-white dark:bg-[#0b1220] sm:rounded-[2rem] sm:px-8 sm:py-16 md:px-12 md:py-20 lg:px-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl dark:bg-[#a3ff12]/10 sm:h-80 sm:w-80"
              />
              <div className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <h2 className="text-2xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                    Ready to build something that lasts?
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base lg:text-lg">
                    Tell us where you want to go and we will help you map the
                    route. No commitment, and we reply within 24 hours.
                  </p>
                </div>
                <div className="lg:justify-self-end">
                  <Lift>
                    <Link
                      href="/contact"
                      className={`group inline-flex h-12 items-center gap-2 rounded-full bg-white py-1 pl-6 pr-1 text-xs font-bold text-slate-950 transition-colors hover:bg-slate-100 sm:h-14 sm:gap-3 sm:pl-8 sm:text-sm ${focusRing}`}
                    >
                      Start a conversation
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3F56F1] text-white transition-transform duration-300 group-hover:translate-x-0.5 dark:bg-[#a3ff12] dark:text-slate-950 sm:h-12 sm:w-12">
                        <ArrowRight size={16} className="sm:hidden" />
                        <ArrowRight size={18} className="hidden sm:block" />
                      </span>
                    </Link>
                  </Lift>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </div>
    </div>
  );
}
