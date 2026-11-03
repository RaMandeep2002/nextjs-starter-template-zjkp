import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Lightbulb,
  Sparkles,
  Target,
  Users,
  Quote,
} from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About us | SRG Digi World",
  description:
    "Meet SRG Digi World, a digital systems partner for ambitious businesses.",
};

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

const team = [
  {
    role: "Strategy & Growth",
    letter: "S",
    color: "bg-blue-600",
    text: "Curious minds aligned around your next best move.",
  },
  {
    role: "Platform Experts",
    letter: "P",
    color: "bg-violet-600",
    text: "Deep specialists in CRM, web, and marketing platforms.",
  },
  {
    role: "Design & Content",
    letter: "D",
    color: "bg-amber-500",
    text: "Crafting experiences that feel clear and considered.",
  },
  {
    role: "Delivery & Support",
    letter: "D",
    color: "bg-emerald-600",
    text: "Steady hands that keep the work moving after launch.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#f7f6f2] text-[#1a1a1a] transition-colors duration-500 dark:bg-[#0a0a0f] dark:text-[#f7f6f2]">
      
      {/* ---------- Hero Section ---------- */}
      <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
        {/* Background Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-0 h-[40rem] w-[40rem] rounded-full bg-gradient-to-br from-blue-200/40 via-violet-200/30 to-transparent blur-3xl dark:from-[#3F56F1]/20 dark:via-[#a3ff12]/10"
        />
        
        <Container className="relative z-10">
          <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
            <div className="max-w-2xl">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#3F56F1] shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-[#a3ff12]">
                  <Sparkles size={14} className="text-[#3F56F1] dark:text-[#a3ff12]" />
                  About SRG Digi World
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <h1 className="mt-8 text-5xl font-bold leading-[1.05] tracking-[-0.04em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
                  Technology is better when it feels <span className="bg-gradient-to-r from-[#3F56F1] to-[#7c5cff] bg-clip-text text-transparent dark:from-[#a3ff12] dark:to-[#71d7ff]">human.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-8 text-lg leading-relaxed text-slate-600 dark:text-neutral-400 sm:text-xl">
                  We are a team of strategists, makers, and technologists helping
                  businesses turn complexity into productive momentum.
                </p>
              </Reveal>
            </div>

            {/* Hero Image composition */}
            <Reveal delay={0.15} className="relative">
              <div className="relative aspect-square w-full max-w-lg mx-auto lg:mx-0 overflow-hidden rounded-[2rem] border border-black/5 bg-slate-100 dark:border-white/10 dark:bg-slate-800">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
                  alt="Team collaborating"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Floating stat card over image */}
                <div className="absolute bottom-6 -left-6 rounded-2xl border border-white/20 bg-white/90 p-6 shadow-xl backdrop-blur-md dark:bg-[#11111a]/90">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#a3ff12]/20 text-[#10b981] dark:text-[#a3ff12]">
                      <Check size={24} strokeWidth={3} />
                    </div>
                    <div>
                      <span className="block text-2xl font-black text-slate-900 dark:text-white">98%</span>
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Retention Rate</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Intro / Positioning ---------- */}
      <section className="relative py-24 bg-white dark:bg-[#11111a]">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#3F56F1] dark:text-[#a3ff12]">
                Who we are
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-2xl font-medium leading-relaxed tracking-[-0.01em] text-slate-800 dark:text-slate-200 sm:text-3xl">
                We are a one-stop destination to acquire excellent services in
                Customer Relationship Management{" "}
                <i className="font-normal italic text-slate-500 dark:text-slate-400">
                  (Zoho &amp; Salesforce)
                </i>
                , Website Design &amp; Development, and Digital Marketing.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-neutral-400">
                We pride ourselves on providing exceptional service and support
                to our clients. Our team of experts is passionate about helping
                businesses achieve their goals and is committed to providing
                personalized solutions that drive real growth.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Values / Pillars ---------- */}
      <Section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="What guides us"
            title="The right technology changes more than your tools."
            text="SRG Digi World started with a simple belief: businesses deserve better advice than a list of features. We get close to the work, understand what is holding a team back, and build a thoughtful path forward."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-black/5 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#3F56F1]/30 hover:shadow-xl dark:border-white/10 dark:bg-[#11111a] dark:hover:border-[#a3ff12]/30">
                  <div className="grid size-14 place-items-center rounded-2xl bg-slate-50 text-[#3F56F1] transition-colors duration-300 group-hover:bg-[#3F56F1] group-hover:text-white dark:bg-white/5 dark:text-[#a3ff12] dark:group-hover:bg-[#a3ff12] dark:group-hover:text-[#0a0a0f]">
                    <pillar.icon size={24} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-slate-950 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-neutral-400">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------- Vision (Dark Block) ---------- */}
      <Section className="relative overflow-hidden bg-[#0b1220] py-24 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-20 h-[30rem] w-[30rem] rounded-full bg-[#3F56F1]/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-20 h-[30rem] w-[30rem] rounded-full bg-[#a3ff12]/10 blur-[120px]"
        />
        
        <Container>
          <div className="relative grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#a3ff12] backdrop-blur-md">
                Our Vision
              </div>
              <h2 className="mt-6 text-4xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                Make meaningful progress feel possible.
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Simpler", "Relevant", "Transformative"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md sm:p-12">
              <Quote className="absolute -top-6 -left-6 h-16 w-16 text-white/5" />
              <p className="text-lg leading-relaxed text-slate-300 sm:text-xl">
                "In the ever-changing digital landscape, we envision and deliver
                solutions that simplify challenges for the user and remain
                relevant. We wish to reinvent innovation by building digital
                capabilities that transform business landscapes."
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------- Team ---------- */}
      <Section className="py-24 bg-white dark:bg-[#11111a]">
        <Container>
          <SectionHeading
            eyebrow="The people behind the progress"
            title="Small enough to care. Experienced enough to deliver."
            align="center"
          />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.role} delay={i * 0.08}>
                <div className="group h-full rounded-3xl border border-black/5 bg-[#f7f6f2] p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0f] dark:hover:bg-[#161622]">
                  <div
                    className={`grid size-16 place-items-center rounded-2xl text-2xl font-bold text-white shadow-lg ${member.color}`}
                  >
                    {member.letter}
                  </div>
                  <h3 className="mt-8 text-lg font-bold text-slate-950 dark:text-white">
                    {member.role}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-neutral-400">
                    {member.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------- Final CTA ---------- */}
    <Section className="bg-white py-24 dark:bg-[#0a0a0f]">
      <Container>
        <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#0a0f1c] px-6 py-20 text-center shadow-2xl sm:px-12 sm:py-28 lg:px-20">
          
          {/* --- Background Effects --- */}
          {/* Subtle Dot Grid Pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
            }}
          />

          {/* Glowing Orbs (Brand Blue & Lime) */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-[400px] w-[400px] rounded-full bg-[#3F56F1]/40 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-[400px] w-[400px] rounded-full bg-[#a3ff12]/20 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70" />

          {/* Top Highlight Border */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* --- Content --- */}
          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#a3ff12] backdrop-blur-md">
              <Sparkles size={14} />
              Let's make it happen
            </div>

            <h2 className="font-display text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Ready to build something <br className="hidden sm:block" />
              that <span className="bg-gradient-to-r from-blue-400 to-[#a3ff12] bg-clip-text text-transparent">lasts?</span>
            </h2>
            
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Tell us where you want to go — we'll help you map the route to get there.
            </p>

            {/* Premium CTA Button */}
            <div className="mt-10 flex justify-center">
              <Link
                href="/contact"
                className="group/btn relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-8 text-sm font-bold text-slate-950 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(163,255,18,0.3)]"
              >
                <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover/btn:text-slate-900">
                  Start a conversation
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                </span>
                {/* Lime Green Hover Gradient */}
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#a3ff12] to-[#8ce800] opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
              </Link>
            </div>

            {/* Trust Microcopy */}
            <p className="mt-6 text-xs font-medium text-slate-400">
              No commitment required. Response within 24 hours.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  

    </div>
  );
}