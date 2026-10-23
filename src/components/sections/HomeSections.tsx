"use client";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Code2,
  Headphones,
  Layers3,
  Megaphone,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site-config";
import Image from "next/image";

export function Hero() {
  return (
    <section className="hero-grid relative overflow-hidden pt-36 sm:pt-44">
      <div className="hero-blob hero-blob-one" />
      <div className="hero-blob hero-blob-two" />
      <Container className="relative pb-24 sm:pb-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-10">
          <div>
            <Reveal>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/75 px-3 py-1.5 text-xs font-bold text-blue-600 shadow-sm">
                <span className="size-1.5 rounded-full bg-blue-500" /> Digital
                systems, thoughtfully built
              </div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] tracking-[-0.065em] text-slate-950 sm:text-7xl lg:text-[5.6rem]">
                The World of{" "}
                <span className="gradient-text">Digital Innovation.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                We make technology simple and deliver productive outcomes for
                businesses ready to move forward.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="button-primary">
                  Get started <ArrowRight size={17} />
                </Link>
                <Link href="/website-development" className="button-secondary">
                  Our services <ArrowRight size={17} />
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-3 text-sm text-slate-500">
                <div className="flex -space-x-2">
                  {["A", "M", "R", "K"].map((letter, i) => (
                    <span
                      key={letter}
                      className={`grid size-8 place-items-center rounded-full border-2 border-white text-[10px] font-bold text-white ${["bg-blue-500", "bg-violet-500", "bg-amber-500", "bg-emerald-500"][i]}`}
                    >
                      {letter}
                    </span>
                  ))}
                </div>
                <span>Trusted by teams building what&apos;s next</span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <DashboardMockup />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[550px] lg:mr-0">
      <div className="absolute -right-6 top-1/4 z-10 flex animate-float items-center gap-3 rounded-2xl border border-white/80 bg-white/90 p-3 shadow-2xl shadow-blue-900/10 backdrop-blur">
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-50 text-emerald-500">
          <Zap size={18} fill="currentColor" />
        </span>
        <span>
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Productivity
          </span>
          <span className="block text-sm font-bold text-slate-800">
            +28.4% this month
          </span>
        </span>
      </div>
      <div className="dashboard-window">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex gap-1.5">
            <i className="size-2 rounded-full bg-red-300" />
            <i className="size-2 rounded-full bg-amber-300" />
            <i className="size-2 rounded-full bg-emerald-300" />
          </div>
          <div className="h-2 w-24 rounded-full bg-slate-100" />
          <div className="size-7 rounded-full bg-blue-50" />
        </div>
        <div className="grid grid-cols-[58px_1fr] sm:grid-cols-[78px_1fr]">
          <div className="min-h-[340px] border-r border-slate-100 bg-slate-50/70 p-3">
            <div className="grid gap-5 pt-4">
              {[Layers3, BarChart3, Users, Headphones, Workflow].map(
                (Icon, i) => (
                  <div
                    key={i}
                    className={`grid size-8 place-items-center rounded-lg ${i === 1 ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30" : "text-slate-300"}`}
                  >
                    <Icon size={16} />
                  </div>
                ),
              )}
            </div>
          </div>
          <div className="bg-white p-5 sm:p-7">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Good morning, team
                </p>
                <p className="mt-2 text-xl font-bold text-slate-900">
                  Your growth overview
                </p>
              </div>
              <span className="rounded-lg border border-slate-100 px-2 py-1 text-[10px] text-slate-400">
                This week⌄
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Metric label="Active projects" value="24" change="+12%" />
              <Metric label="New pipeline" value="$84.2k" change="+18%" />
            </div>
            <div className="mt-5 rounded-2xl border border-slate-100 p-4">
              <div className="flex justify-between">
                <p className="text-xs font-bold text-slate-700">Performance</p>
                <span className="text-[10px] font-bold text-emerald-500">
                  +28.4%
                </span>
              </div>
              <div className="mt-5 flex h-24 items-end gap-2">
                {[25, 35, 31, 52, 45, 63, 59, 76, 69, 88, 80, 98].map(
                  (height, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-md ${i === 11 ? "bg-blue-600" : "bg-blue-100"}`}
                      style={{ height: `${height}%` }}
                    />
                  ),
                )}
              </div>
              <div className="mt-3 flex justify-between text-[9px] text-slate-300">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
                <span>Sun</span>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-950 px-4 py-3 text-white">
              <span className="flex items-center gap-2 text-xs">
                <span className="size-2 rounded-full bg-emerald-400" /> Systems
                connected
              </span>
              <span className="text-[10px] text-slate-400">All healthy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Metric({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 p-4">
      <p className="text-[10px] text-slate-400">{label}</p>
      <div className="mt-2 flex items-end justify-between">
        <span className="text-lg font-bold text-slate-900">{value}</span>
        <span className="text-[10px] font-bold text-emerald-500">{change}</span>
      </div>
    </div>
  );
}

export function TrustStrip() {
  return (
    <div className="border-y border-slate-100 bg-white">
      <Container className="flex flex-col items-center justify-between gap-6 py-7 sm:flex-row">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
          Certified partners & trusted platforms
        </p>
        <div className="flex items-center gap-8 text-sm font-bold text-slate-400 sm:gap-12">
          <span className="flex items-center gap-2 text-[#e42527]">
            <span className="grid size-7 place-items-center rounded-lg border-2 border-current text-xs">
              Z
            </span>{" "}
            ZOHO
          </span>
          <span className="flex items-center gap-2 text-[#0b78b9]">
            <span className="grid size-7 place-items-center rounded-lg bg-current text-xs text-white">
              ☁
            </span>{" "}
            salesforce
          </span>
          <span className="hidden text-slate-300 sm:block">+ more</span>
        </div>
      </Container>
    </div>
  );
}

export function AboutSnapshot() {
  return (
    <Section>
      <Container>
        <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="A better way forward"
              title=""
              text="With SRG DiGi World you choose inventiveness, clarity and productive outcome. Our team analyses your brand closely, studies the depths of it and formulates a plan of action that works the best for you. Each project is handled with utmost care and innovation so that you leave with a pleasant experience. We simplify technology and make it seem like cakewalk! "
            />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            <ValueCard
              icon={Sparkles}
              title="Inventiveness"
              text="Fresh thinking grounded in your real business context."
            />
            <ValueCard
              icon={ShieldCheck}
              title="Clarity"
              text="Simple systems, clear decisions, zero unnecessary noise."
            />
            <ValueCard
              icon={BarChart3}
              title="Productive outcomes"
              text="Technology that earns its place by moving work forward."
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
function ValueCard({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof Sparkles;
  title: string;
  text: string;
}) {
  return (
    <Reveal className="h-full" delay={0.1}>
      <div className="h-full rounded-2xl border border-slate-100 bg-slate-50/70 p-5 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-slate-900/5">
        <div className="mb-9 grid size-10 place-items-center rounded-xl bg-white text-blue-600 shadow-sm">
          <Icon size={19} />
        </div>
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
      </div>
    </Reveal>
  );
}

export function ServicesSection() {
  const cards = [
    {
      title: "Zoho",
      description: "Connected tools for teams that want to work smarter.",
      href: "/zoho/zoho-one",
      icon: Workflow,
      color: "bg-cyan-50 text-cyan-600",
    },
    {
      title: "Salesforce",
      description: "Customer relationships built for meaningful growth.",
      href: "/salesforce/sales-cloud",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Digital marketing",
      description: "Earn attention with strategy, creativity, and signal.",
      href: "/digital-marketing",
      icon: Megaphone,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Website development",
      description: "Digital experiences that feel unmistakably yours.",
      href: "/website-development",
      icon: Code2,
      color: "bg-amber-50 text-amber-600",
    },
  ];
  return (
    <Section className="bg-slate-50/70">
      <Container>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="What we do"
            title="Technology with a point of view."
            text="From the platform beneath your business to the story you share with the world, we connect the pieces that create momentum."
          />
          <Link
            href="/contact"
            className="hidden items-center gap-2 text-sm font-bold text-blue-600 sm:flex"
          >
            See how we can help <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ title, description, href, icon: Icon, color }, i) => (
            <Reveal key={href} delay={i * 0.08}>
              <Link
                href={href}
                className="group block rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/10"
              >
                <div
                  className={`grid size-12 place-items-center rounded-2xl ${color}`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="mt-12 text-xl font-bold text-slate-950">
                  {title}
                </h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                  {description}
                </p>
                <span className="mt-7 flex items-center gap-2 text-sm font-bold text-slate-800">
                  Learn more{" "}
                  <ArrowRight
                    size={15}
                    className="transition group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function StatsSection() {
  return (
    <Section className="bg-[#0b1220] py-20">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="border-l border-white/15 pl-5">
                <p className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {stat.value}
                  <span className="text-blue-400">{stat.suffix}</span>
                </p>
                <p className="mt-3 text-sm text-slate-400">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function ProcessSection() {
  const steps = [
    [
      "01",
      "Discover",
      "We ask better questions to understand what will actually make a difference.",
    ],
    [
      "02",
      "Plan",
      "We turn insight into a focused roadmap with clear priorities and momentum.",
    ],
    [
      "03",
      "Build",
      "We make the system, experience, or campaign feel as good as the idea.",
    ],
    [
      "04",
      "Support",
      "We stay close, measure what matters, and help your progress compound.",
    ],
  ];
  return (
    <Section>
      <Container>
        <div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <SectionHeading
            eyebrow="Our way of working"
            title="Learn the new language of business."
            text="The best digital work is a conversation, not a handoff. Our process keeps your people close and your outcomes in view."
          />
          <div className="grid gap-0 sm:grid-cols-2">
            {steps.map(([number, title, text], i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="group border-t border-slate-200 py-7 sm:even:border-l sm:even:pl-8">
                  <span className="text-xs font-bold text-blue-600">
                    {number}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function CertificationSection() {
  return (
    <Section className="bg-slate-50/70">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Proof in practice"
            title="Good partners keep learning."
            text="We stay close to the platforms we work with so our advice stays practical, current, and genuinely useful."
          />
          {/* <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="certificate-card">
              <span className="text-2xl font-black text-[#e42527]">Z</span>
              <p>Zoho partner</p>
            </div>
            <div className="certificate-card">
              <span className="text-2xl text-[#0b78b9]">☁</span>
              <p>Salesforce</p>
            </div>
            <div className="certificate-card">
              <span className="text-2xl text-blue-600">✦</span>
              <p>Certified</p>
            </div>
            <div className="certificate-card">
              <span className="text-2xl text-violet-600">∞</span>
              <p>Our craft</p>
            </div>
          </div> */}
        <div className="flex itmes-center justify-center p-4">
          <Image
            src="https://personal1234-development.zohostratus.in/certificate.jpg"
            alt="Certificate"
            width={480}
            height={340}
            className="h-auto w-auto object-contain grayscale transition duration-300 hover:grayscale-0"
          />
        </div>
        </div>
      </Container>
    </Section>
  );
}

export function TestimonialsSection() {
  const quotes = [
    {
      quote:
        "SRG helped us move from scattered tools to a business system our team actually trusts. The difference is felt every day.",
      name: "Amit Sharma",
      role: "Founder, Northstar Labs",
    },
    {
      quote:
        "They brought clarity to a complex project and kept the work human, focused, and commercially sharp.",
      name: "Rachel Morgan",
      role: "COO, Field & Form",
    },
  ];
  return (
    <Section>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <SectionHeading
            eyebrow="Kind words"
            title="Built on trust, measured by progress."
            text="The best partnerships show up in the work and in the way the work gets done."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {quotes.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.1}>
                <figure className="rounded-2xl border border-slate-100 bg-white p-7 shadow-xl shadow-slate-900/5">
                  <Quote
                    className="text-blue-500"
                    size={24}
                    fill="currentColor"
                  />
                  <blockquote className="mt-6 text-lg font-medium leading-8 text-slate-800">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white">
                      {item.name[0]}
                    </span>
                    <span>
                      <strong className="block text-sm text-slate-900">
                        {item.name}
                      </strong>
                      <span className="text-xs text-slate-400">
                        {item.role}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function FinalCta() {
  return (
    <Section className="pt-4">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 to-violet-700 px-7 py-14 text-center sm:px-14 sm:py-20">
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)] [background-size:32px_32px]" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
              Ready when you are
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
              Connect with us.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-blue-100">
              Bring us the challenge, the ambition, or just the question.
              We&apos;ll bring a practical way forward.
            </p>
            <Link href="/contact" className="button-light mt-8">
              Start a conversation <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
