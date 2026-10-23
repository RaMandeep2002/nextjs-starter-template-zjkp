import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  Compass,
  Handshake,
  Lightbulb,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { About29 } from "@/components/about29";

export const metadata: Metadata = {
  title: "About us",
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
    role: "Strategy & growth",
    letter: "S",
    color: "bg-blue-600",
    text: "Curious minds aligned around your next best move.",
  },
  {
    role: "Platform experts",
    letter: "P",
    color: "bg-violet-600",
    text: "Deep specialists in CRM, web, and marketing platforms.",
  },
  {
    role: "Design & content",
    letter: "D",
    color: "bg-amber-500",
    text: "Crafting experiences that feel clear and considered.",
  },
  {
    role: "Delivery & support",
    letter: "D",
    color: "bg-emerald-600",
    text: "Steady hands that keep the work moving after launch.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
       <section className="relative overflow-hidden bg-slate-50 pt-40 pb-24 sm:pt-48 sm:pb-32">
        {/* soft background glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] rounded-full bg-gradient-to-br from-blue-200/40 via-violet-200/30 to-transparent blur-3xl"
        />
        <Container>
          <div className="relative max-w-3xl">
            <p className="eyebrow">About SRG Digi World</p>
            <h1 className="mt-6 text-5xl font-bold tracking-[-0.06em] text-slate-950 sm:text-7xl">
              Technology is better when it feels human.
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-slate-600">
              We are a team of strategists, makers, and technologists helping
              businesses turn complexity into productive momentum.
            </p>
          </div>
        </Container>
      </section> 



      {/* ---------- Intro / positioning ---------- */}
      <section className="py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600">
                Who we are
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="text-2xl font-medium leading-relaxed tracking-[-0.01em] text-slate-800 sm:text-3xl">
                We are a one-stop destination to acquire excellent services in
                Customer Relationship Management{" "}
                <i className="font-normal italic text-slate-500">
                  (Zoho &amp; Salesforce)
                </i>
                , Website Design &amp; Development and Digital Marketing.
              </p>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                We pride ourselves on providing exceptional service and support
                to our clients. Our team of experts is passionate about helping
                businesses achieve their goals and is committed to providing
                personalized solutions.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Values ---------- */}
      <Section className="bg-slate-50">
        <Container>
          <SectionHeading
            eyebrow="What guides us"
            title="The right technology changes more than your tools."
            text="SRG Digi World started with a simple belief: businesses deserve better advice than a list of features. We get close to the work, understand what is holding a team back, and build a thoughtful path forward."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5">
                  <div className="grid size-12 place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <pillar.icon size={22} />
                  </div>
                  <h3 className="mt-6 font-bold text-slate-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------- Vision (dark) ---------- */}
      <Section className="relative overflow-hidden bg-[#0b1220] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-20 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-3xl"
        />
        <Container>
          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-blue-300">Our vision</p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
                Make meaningful progress feel possible.
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Simpler", "Relevant", "Transformative"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm">
              <p className="text-lg leading-8 text-slate-300">
                In the ever-changing digital landscape, we envision and deliver
                solutions that simplify challenges for the user and remain
                relevant. We wish to reinvent innovation by building digital
                capabilities that transform business landscapes.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------- Team ---------- */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="The people behind the progress"
            title="Small enough to care. Experienced enough to deliver."
            align="center"
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.role} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:border-slate-200 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5">
                  <div
                    className={`grid size-14 place-items-center rounded-2xl text-xl font-bold text-white shadow-lg shadow-slate-900/10 ${member.color}`}
                  >
                    {member.letter}
                  </div>
                  <h3 className="mt-8 font-bold text-slate-950">
                    {member.role}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {member.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------- CTA ---------- */}
      <Section className="pb-24">
        <Container>
          <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-violet-600 px-8 py-14 text-center sm:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Ready to build something that lasts?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
              Tell us where you want to go — we&rsquo;ll help you map the route.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-blue-700 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Start a conversation
              <ArrowRight size={16} />
            </a>
          </div>
        </Container>
      </Section>
    </>
  );
}