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
  DriftBlob,
  Float,
  HeroItem,
  HeroStagger,
  ImageReveal,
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

/* const team = [
  {
    name: "Rahul Sharma",
    role: "Founder & CEO",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Priya Mehta",
    role: "Head of Strategy",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Arjun Singh",
    role: "Lead Developer",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Neha Kapoor",
    role: "Design Director",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
  },
]; */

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

/* const clients = [
  "Northwind",
  "Brightpath",
  "Lumina",
  "Orbitly",
  "Cedar & Co",
  "Vertex",
]; */

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

export default function AboutPage() {
  return (
    <div className="min-h-screen p-3 transition-colors duration-500 sm:p-5">
      <div className="relative isolate mx-auto max-w-560 overflow-hidden">
        {/* =====================================================
            1. PAGE BANNER — breadcrumb + title + overlapping images
        ===================================================== */}
        <section className="relative overflow-hidden rounded-[2rem] bg-[#0b1220] pb-40 pt-36 text-white sm:pt-44">
          <DriftBlob className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-[#3F56F1]/30 blur-[120px]" />
          <DriftBlob className="pointer-events-none absolute -bottom-40 left-0 h-[26rem] w-[26rem] rounded-full bg-[#a3ff12]/10 blur-[120px]" />

          <Container className="relative z-10">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <HeroStagger>
                  <HeroItem>
                    <Reveal>
                      <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-2 text-sm text-slate-300"
                      >
                        <Link
                          href="/"
                          className={`rounded-full hover:text-white ${focusRing}`}
                        >
                          Home
                        </Link>
                        <span className="opacity-40">/</span>
                        <span className="font-semibold text-white">
                          About us
                        </span>
                      </nav>
                    </Reveal>
                  </HeroItem>
                  <HeroItem>
                    <Reveal delay={0.1}>
                      <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                        Technology is better when it feels human.
                      </h1>
                    </Reveal>
                  </HeroItem>
                  <HeroItem>
                    <Reveal delay={0.2}>
                      <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                        We are a team of strategists, makers and technologists
                        helping businesses turn complexity into productive
                        momentum.
                      </p>
                    </Reveal>
                  </HeroItem>
                </HeroStagger>

                <Reveal delay={0.3}>
                  <div className="mt-10 flex flex-wrap items-center gap-5">
                    <Lift>
                      <Link
                        href="/contact"
                        className={`group inline-flex h-14 items-center gap-3 rounded-full bg-[#a3ff12] py-1 pl-7 pr-1 text-sm font-bold text-slate-950 transition-colors hover:bg-[#b7ff45] ${focusRing}`}
                      >
                        Work with us
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white transition-transform duration-300 group-hover:rotate-45">
                          <ArrowUpRight size={18} />
                        </span>
                      </Link>
                    </Lift>
                  </div>
                </Reveal>
              </div>

              {/* Image composition */}
              <Reveal delay={0.15}>
                <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
                  <ImageReveal
                    parallax={30}
                    className="relative ml-auto aspect-[4/4.4] w-[80%] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-800"
                  >
                    <Image
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
                      alt="Team collaborating"
                      fill
                      priority
                      sizes="(min-width: 1024px) 32rem, 80vw"
                      className="object-cover"
                    />
                  </ImageReveal>
                  <ImageReveal className="absolute -bottom-10 left-0 aspect-square w-[44%] overflow-hidden rounded-3xl border-[6px] border-[#0b1220] bg-slate-800 shadow-2xl">
                    <Image
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600"
                      alt="Team meeting"
                      fill
                      sizes="(min-width: 1024px) 14rem, 40vw"
                      className="object-cover"
                    />
                  </ImageReveal>

                  {/* Rating badge — uses Float (pops in + slow bob) */}
                  <Float
                    delay={0.2}
                    className="absolute right-[-0.5rem] top-8 hidden rounded-2xl bg-white p-4 text-slate-950 shadow-xl sm:block"
                  >
                    <div className="flex gap-0.5 text-[#d4af37]">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill="currentColor"
                          strokeWidth={0}
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-2xl font-black">4.9/5</p>
                    <p className="text-xs text-slate-500">
                      Client satisfaction
                    </p>
                  </Float>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* =====================================================
            2. COUNTER BAR — overlaps the banner
        ===================================================== */}
        <div className="relative z-20 -mt-24 px-3 sm:px-8">
          <StaggerGroup
            as="dl"
            className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-3xl border border-black/5 bg-white shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#11111a] dark:shadow-black/40 lg:grid-cols-4"
          >
            {stats.map((s, i) => (
              <StaggerItem
                key={s.label}
                className={`flex flex-col-reverse px-6 py-8 text-center sm:py-10 ${
                  i > 0
                    ? "lg:border-l lg:border-black/5 dark:lg:border-white/10"
                    : ""
                } ${
                  i % 2 === 1
                    ? "border-l border-black/5 dark:border-white/10 lg:border-l"
                    : ""
                } ${
                  i > 1
                    ? "border-t border-black/5 dark:border-white/10 lg:border-t-0"
                    : ""
                }`}
              >
                <dt className="mt-2 text-sm font-medium text-slate-600 dark:text-neutral-400">
                  {s.label}
                </dt>
                <dd className="text-4xl font-bold tracking-tight text-[#3F56F1] dark:text-[#a3ff12] sm:text-5xl">
                  <CountUp value={s.value} />
                </dd>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* =====================================================
            3. WHO WE ARE — images, text, checklist, skill bars
        ===================================================== */}
        <section id="story" className="scroll-mt-28 py-24 sm:py-32">
          <Container>
            <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-28">
              <Reveal>
                <div className="relative mx-auto w-full max-w-xl lg:mx-0">
                  <div
                    className="absolute -left-4 -top-4 h-3/4 w-3/4 rounded-[2rem] bg-[#3F56F1]/10 dark:bg-[#a3ff12]/10"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[4/4.6] w-[85%] overflow-hidden rounded-[2rem] bg-slate-200 dark:bg-slate-800">
                    <Image
                      src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=900"
                      alt="Our team at work"
                      fill
                      sizes="(min-width: 1024px) 30rem, 80vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-6 right-0 rounded-3xl bg-[#3F56F1] px-7 py-6 text-white shadow-xl dark:bg-[#a3ff12] dark:text-slate-950">
                    <p className="text-5xl font-black leading-none">10+</p>
                    <p className="mt-2 text-sm font-semibold">
                      Years of digital excellence
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <p className="text-sm font-semibold text-[#3F56F1] dark:text-[#a3ff12]">
                    Who we are
                  </p>
                  <h2 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
                    Your one-stop destination for digital excellence.
                  </h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                    We pride ourselves on exceptional service and support. Our
                    experts are passionate about helping businesses reach their
                    goals, with personalised solutions that drive real growth.
                  </p>

                  <div className="mt-8 space-y-5">
                    {skills.map((s, i) => (
                      <div key={s.label}>
                        <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-800 dark:text-slate-200">
                          <span>{s.label}</span>
                          <span>{s.value}%</span>
                        </div>
                        <div
                          role="progressbar"
                          aria-label={s.label}
                          aria-valuenow={s.value}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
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
        <Section className="py-4">
          <div className="mx-3 rounded-[2rem] bg-[#f7f6f2] py-20 dark:bg-[#090d18] sm:mx-5 sm:py-24">
            <Container>
              <SectionHeading
                eyebrow="What we do"
                title="Everything your business needs to grow online."
                align="center"
              />
              <div className="mt-14 grid gap-6 md:grid-cols-3">
                {services.map((s, i) => (
                  <Reveal key={s.title} delay={i * 0.08}>
                    <Lift className="h-full">
                      <Link
                        href={s.href}
                        className={`group flex h-full flex-col rounded-3xl border border-black/5 bg-white p-8 transition-colors hover:border-[#3F56F1]/40 dark:border-white/10 dark:bg-[#11111a] dark:hover:border-[#a3ff12]/40 ${focusRing}`}
                      >
                        <span className="grid size-14 place-items-center rounded-2xl bg-[#3F56F1] text-white dark:bg-[#a3ff12] dark:text-slate-950">
                          <s.icon size={26} />
                        </span>
                        <h3 className="mt-7 text-xl font-bold text-slate-950 dark:text-white">
                          {s.title}
                        </h3>
                        <p className="mt-3 flex-1 text-sm leading-7 text-slate-600 dark:text-neutral-400">
                          {s.text}
                        </p>
                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#3F56F1] dark:text-[#a3ff12]">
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
        <Section className="py-24">
          <Container>
            <SectionHeading
              eyebrow="What guides us"
              title="The right technology changes more than your tools."
              text="SRG Digi World started with a simple belief: businesses deserve better advice than a list of features. We get close to the work, understand what is holding a team back, and build a thoughtful path forward."
            />
            <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-black/5 bg-black/5 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="bg-white p-8 dark:bg-[#0a0a0f]">
                    <p.icon
                      size={28}
                      className="text-[#3F56F1] dark:text-[#a3ff12]"
                    />
                    <h3 className="mt-6 text-lg font-bold text-slate-950 dark:text-white">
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
        <Section className="relative isolate mx-3 overflow-hidden rounded-[2rem] bg-[#0b1220] py-24 text-white sm:mx-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-20 h-[30rem] w-[30rem] rounded-full bg-[#3F56F1]/20 blur-[120px]"
          />
          <Container>
            <div className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <p className="text-sm font-semibold text-[#a3ff12]">
                  Our vision
                </p>
                <h2 className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                  Make meaningful progress feel possible.
                </h2>

                <StaggerGroup
                  as="ul"
                  className="mt-8 flex flex-wrap gap-3"
                >
                  {["Simpler", "Relevant", "Transformative"].map((tag) => (
                    <StaggerItem key={tag}>
                      <li className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-slate-200">
                        {tag}
                      </li>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
              <figure className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-12">
                <Quote
                  className="h-10 w-10 text-[#a3ff12]"
                  aria-hidden="true"
                />
                <blockquote className="mt-5 text-lg leading-relaxed text-slate-200 sm:text-xl">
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
            7. TEAM — photo cards with hover contact bar
        ===================================================== */}
        {/* <Section className="py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="The people behind the progress"
              title="Small enough to care. Experienced enough to deliver."
              align="center"
            />
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.08}>
                  <article className="group">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-slate-200 dark:bg-slate-800">
                      <Image
                        src={m.img}
                        alt={`${m.name}, ${m.role}`}
                        fill
                        sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 90vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between rounded-2xl bg-white/90 px-4 py-3 opacity-0 backdrop-blur transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 dark:bg-[#11111a]/90">
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Get in touch</span>
                        <Link
                          href="/contact"
                          aria-label={`Contact ${m.name}`}
                          className={`grid size-9 place-items-center rounded-full bg-[#3F56F1] text-white dark:bg-[#a3ff12] dark:text-slate-950 ${focusRing}`}
                        >
                          <Mail size={16} />
                        </Link>
                      </div>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">{m.name}</h3>
                    <p className="text-sm text-slate-500 dark:text-neutral-400">{m.role}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section> */}

        {/* =====================================================
            8. TESTIMONIALS + CLIENT STRIP
        ===================================================== */}
        <Section className="py-4">
          <div className="mx-3 rounded-[2rem] bg-[#f7f6f2] py-20 dark:bg-[#090d18] sm:mx-5 sm:py-24">
            <Container>
              <SectionHeading
                eyebrow="Kind words"
                title="What our clients say."
                align="center"
              />
              <div className="mt-14 grid gap-6 lg:grid-cols-2">
                {testimonials.map((t, i) => (
                  <Reveal key={t.name} delay={i * 0.08}>
                    <Lift className="h-full">
                      <figure className="h-full rounded-3xl border border-black/5 bg-white p-8 dark:border-white/10 dark:bg-[#11111a] sm:p-10">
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
                        <blockquote className="mt-5 text-lg leading-relaxed text-slate-800 dark:text-slate-200">
                          {t.quote}
                        </blockquote>
                        <figcaption className="mt-6 flex items-center gap-3">
                          <span className="grid size-11 place-items-center rounded-full bg-[#3F56F1] text-sm font-bold text-white dark:bg-[#a3ff12] dark:text-slate-950">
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
        <Section className="px-3 pb-8 pt-6 sm:px-5">
          <Container>
            <div className="relative overflow-hidden rounded-[2rem] bg-[#3F56F1] px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-20 dark:bg-[#0b1220]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl dark:bg-[#a3ff12]/10"
              />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <h2 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                    Ready to build something that lasts?
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                    Tell us where you want to go and we will help you map the
                    route. No commitment, and we reply within 24 hours.
                  </p>
                </div>
                <div className="lg:justify-self-end">
                  <Lift>
                    <Link
                      href="/contact"
                      className={`group inline-flex h-14 items-center gap-3 rounded-full bg-white py-1 pl-8 pr-1 text-sm font-bold text-slate-950 transition-colors hover:bg-slate-100 ${focusRing}`}
                    >
                      Start a conversation
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3F56F1] text-white transition-transform duration-300 group-hover:translate-x-0.5 dark:bg-[#a3ff12] dark:text-slate-950">
                        <ArrowRight size={18} />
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