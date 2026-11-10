import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Code2,
  Database,
  Globe2,
  LayoutDashboard,
  LockKeyhole,
  ServerCog,
} from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import FinalCta from "@/components/sections/FinalCTA";
import {
  CountUp,
  DriftBlob,
  HeroItem,
  HeroStagger,
  ImageReveal,
  Lift,
  ScrollProgress,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motions";

export const metadata: Metadata = {
  title: "Services | SRG Digi World",
  description:
    "Explore the digital, CRM, development, and marketing services from SRG Digi World.",
};

/* ---------------- Data ---------------- */
const services = [
  {
    title: "Custom Software Development",
    description:
      "Purpose-built software that turns complex workflows into a competitive advantage.",
    icon: Code2,
    href: "/custom-development",
  },
  {
    title: "Website Design & Development",
    description:
      "Fast, considered digital experiences that make your business easier to choose.",
    icon: Globe2,
    href: "/website-development",
  },
  {
    title: "CRM Implementation & Strategy",
    description:
      "Clearer pipelines, connected customer context, and systems your team will use.",
    icon: LayoutDashboard,
    href: "/salesforce",
  },
  {
    title: "Data & Business Intelligence",
    description:
      "Bring your data together so every decision is grounded in a sharper picture.",
    icon: BarChart3,
    href: "/zoho",
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "Reliable foundations that keep your tools, teams, and customers moving forward.",
    icon: ServerCog,
    href: "/contact",
  },
  {
    title: "Data Security & Compliance",
    description:
      "Practical safeguards that protect sensitive information without slowing people down.",
    icon: LockKeyhole,
    href: "/contact",
  },
  {
    title: "App Development & UI/UX",
    description:
      "Useful, intuitive products designed around the people who rely on them every day.",
    icon: Database,
    href: "/website-development",
  },
  // {
  //   title: "Digital Marketing & Growth",
  //   description:
  //     "Content, campaigns, and insight that turn attention into sustainable momentum.",
  //   icon: RefreshCw,
  //   href: "/digital-marketing",
  // },
] as const;

const highlights = [
  { value: "8", label: "Service areas" },
  { value: "250+", label: "Projects delivered" },
  { value: "24h", label: "Typical reply time" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

export default function ServicesPage() {
  return (
    <div className="min-h-screen p-3 transition-colors duration-500 sm:p-5">
      <ScrollProgress />

      <div className="relative isolate mx-auto max-w-560 overflow-hidden">
        {/* =====================================================
            1. PAGE BANNER
        ===================================================== */}
        <section className="relative overflow-hidden rounded-[2rem] bg-[#0b1220] pb-40 pt-36 text-white sm:pt-44">
          {/* Optional photo, kept subtle so the dark banner stays dominant */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
            style={{ backgroundImage: "url('/images/hero-1.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0b1220] via-[#0b1220]/85 to-[#0b1220]/40"
          />
          <DriftBlob className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-[#3F56F1]/30 blur-[120px]" />
          <DriftBlob className="pointer-events-none absolute -bottom-40 left-0 h-[26rem] w-[26rem] rounded-full bg-[#a3ff12]/10 blur-[120px]" />

          <Container className="relative z-10">
            <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
              <HeroStagger>
                <HeroItem>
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
                    <span className="font-semibold text-white">Services</span>
                  </nav>
                </HeroItem>

                <HeroItem>
                  <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                    How we help you build what&apos;s next.
                  </h1>
                </HeroItem>

                <HeroItem>
                  <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                    From the first idea to the systems that keep it running, we
                    bring strategy, design, and technology together around your
                    goals.
                  </p>
                </HeroItem>

                <HeroItem>
                  <div className="mt-10 flex flex-wrap items-center gap-5">
                    <Link
                      href="/contact"
                      className={`group inline-flex h-14 items-center gap-3 rounded-full bg-[#a3ff12] py-1 pl-7 pr-1 text-sm font-bold text-slate-950 transition-colors hover:bg-[#b7ff45] ${focusRing}`}
                    >
                      Talk to our team
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight size={18} />
                      </span>
                    </Link>
                  </div>
                </HeroItem>
              </HeroStagger>

              {/* Glass highlights card */}
              <ImageReveal delay={0.3} className="w-full lg:ml-auto lg:max-w-md">
                <dl className="divide-y divide-white/10 rounded-[2rem] border border-white/10 bg-white/[0.05] px-8 py-4">
                  {highlights.map((h) => (
                    <div
                      key={h.label}
                      className="flex flex-col-reverse gap-1 py-6"
                    >
                      <dt className="text-sm font-medium text-slate-300">
                        {h.label}
                      </dt>
                      <dd className="text-5xl font-bold tracking-tight text-[#a3ff12]">
                        <CountUp value={h.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </ImageReveal>
            </div>
          </Container>
        </section>

        {/* =====================================================
            2. SERVICES GRID
        ===================================================== */}
        <Section className="relative z-20 -mt-24 py-0">
          <div className="mx-3 rounded-[2rem] bg-[#f7f6f2] px-4 py-20 shadow-2xl shadow-slate-900/10 dark:bg-[#090d18] dark:shadow-black/40 sm:mx-5 sm:py-24">
            <Container>
              <SectionHeading
                eyebrow="What we do"
                title="Everything your business needs to grow online."
                text="Pick one service or combine several. Each one is built around how your team actually works."
                align="center"
              />

              <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <StaggerItem key={service.title} className="h-full">
                      <Lift className="h-full">
                        <Link
                          href={service.href}
                          className={`group flex h-full min-h-[18rem] flex-col rounded-3xl border border-black/5 bg-white p-8 transition-colors hover:border-[#3F56F1]/40 dark:border-white/10 dark:bg-[#11111a] dark:hover:border-[#a3ff12]/40 ${focusRing}`}
                        >
                          <span className="grid size-14 place-items-center rounded-2xl bg-[#3F56F1] text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 dark:bg-[#a3ff12] dark:text-slate-950">
                            <Icon size={26} strokeWidth={1.8} />
                          </span>

                          <h3 className="mt-7 text-xl font-bold leading-snug tracking-tight text-slate-950 dark:text-white">
                            {service.title}
                          </h3>
                          <p className="mt-3 flex-1 text-sm leading-7 text-slate-600 dark:text-neutral-400">
                            {service.description}
                          </p>

                          <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#3F56F1] dark:text-[#a3ff12]">
                            Explore service
                            <ArrowUpRight
                              size={16}
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                            />
                          </span>
                        </Link>
                      </Lift>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            </Container>
          </div>
        </Section>

        {/* =====================================================
            3. FINAL CTA
        ===================================================== */}
        <Section className="px-3 pb-8 pt-6 sm:px-5">
          <Container>
            <FinalCta />
          </Container>
        </Section>
      </div>
    </div>
  );
}