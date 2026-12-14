"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { EASE, focusRing, h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Item, Stagger } from "../ui/motion-kit";

export type CertBrand = "zoho" | "salesforce";
type Brand = CertBrand;

export type Cert = {
  title: string;
  subtitle: string;
  image: string;
  /** Dark-mode variant. Set for wide product wordmarks rather than badges. */
  darkImage?: string;
  brand: Brand;
};

/* The two most important credentials. Always shown large, at the top. */
export const featuredCerts: Cert[] = [
  {
    title: "Zoho",
    subtitle: "Authorized Partner",
    image: "https://personal1234-development.zohostratus.in/advancedpartner.webp",
    brand: "zoho",
  },
  {
    title: "Zoho",
    subtitle: "AI Enabled Partner",
    image:
      "https://personal1234-development.zohostratus.in/zoho-ai-enabled-partner-badge%20%281%29.png",
    brand: "zoho",
  },
];

/* Everything else, shown smaller and filterable. */
export const otherCerts: Cert[] = [
  {
    title: "Salesforce",
    subtitle: "Platform Administrator",
    image: "https://personal1234-development.zohostratus.in/pa%20%281%29.png",
    brand: "salesforce",
  },
  {
    title: "Zoho CRM",
    subtitle: "Certified Administrator",
    image: "https://personal1234-development.zohostratus.in/crm%20%281%29.png",
    brand: "zoho",
  },
  {
    title: "Salesforce",
    subtitle: "Platform Developer I",
    image:
      "https://personal1234-development.zohostratus.in/salefore%20paltform%20dev%201.png",
    brand: "salesforce",
  },
  {
    title: "Zoho Creator",
    subtitle: "Certified Developer",
    image:
      "https://personal1234-development.zohostratus.in/certified-associate-user-medal.png",
    brand: "zoho",
  },
  {
    title: "Salesforce",
    subtitle: "Advanced Administrator",
    image:
      "https://personal1234-development.zohostratus.in/image%281%29%20%281%29.png",
    brand: "salesforce",
  },

  {
    title: "Zoho POS",
    subtitle: "Certified Associate",
    image: "/assets/img/zoho-pos.svg",
    darkImage: "/assets/img/zoho-pos-dark.svg",
    brand: "zoho",
  },
   {
    title: "Salesforce",
    subtitle: "Platform Developer II",
    image:
      "https://personal1234-development.zohostratus.in/salefore%20paltform%20dev%202.png",
    brand: "salesforce",
  },
];

/* Pick a desktop column count that keeps rows balanced for any card count,
   so a lone card never sits at the end of a row (7 → 4+3, 5 → 3+2, 4 → 4).
   Widths subtract the gaps (gap-4 = 1rem) so cards line up like a grid. */
const lgWidth = {
  3: "lg:w-[calc((100%-2rem)/3)]",
  4: "lg:w-[calc((100%-3rem)/4)]",
} as const;

function lgColsFor(n: number): 3 | 4 {
  if (n === 4) return 4;
  return n > 4 && n % 3 === 1 ? 4 : 3;
}

const brandMeta: Record<Brand, { label: string; dot: string }> = {
  zoho: { label: "Zoho", dot: "#E42527" },
  salesforce: { label: "Salesforce", dot: "#00A1E0" },
};

type Filter = "all" | Brand;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "zoho", label: "Zoho" },
  { id: "salesforce", label: "Salesforce" },
];

/* ---------------- Featured card: the badge is the moment ----------------
   Brand-blue panel (deep navy in dark mode) with the fluid photo blended in,
   like the featured testimonial. The badge sits on a white plate with soft
   rings, tilts gently toward the pointer, and a light sweep crosses the card
   on hover. Motion is off under reduced motion. */
function FeaturedCert({ cert }: { cert: Cert }) {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 160, damping: 18 });
  const ry = useSpring(0, { stiffness: 160, damping: 18 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 16);
    rx.set(-py * 16);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <Item className="h-full">
      <div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="group relative isolate flex h-full flex-col items-center gap-8 overflow-hidden rounded-3xl bg-brand p-8 text-white sm:flex-row sm:gap-10 sm:p-10 dark:border dark:border-white/10 dark:bg-[#10183a]"
      >
        {/* Background: fluid photo + soft light top-right, depth bottom-left */}
        <Image
          src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&q=75"
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="-z-20 object-cover opacity-40 mix-blend-soft-light dark:opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_100%_0%,rgba(255,255,255,0.14)_0%,transparent_55%),linear-gradient(160deg,transparent_40%,rgba(20,30,120,0.45)_100%)]"
        />
        {/* Light sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 -z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[420%] group-hover:opacity-100 motion-reduce:hidden"
        />

        {/* Badge on a white plate with two soft rings */}
        <div className="relative shrink-0 [perspective:800px]">
          <span
            aria-hidden="true"
            className="absolute -inset-5 rounded-full border border-white/15 xl:-inset-6"
          />
          <span
            aria-hidden="true"
            className="absolute -inset-10 rounded-full border border-white/10 xl:-inset-12"
          />
          <motion.div
            style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
            className="relative grid size-44 place-items-center rounded-full bg-white shadow-[0_24px_60px_-20px_rgba(5,10,60,0.6)] xl:size-52"
          >
            <div className="relative size-36 xl:size-44">
              <Image
                src={cert.image}
                alt={`${cert.title} ${cert.subtitle}`}
                fill
                sizes="(min-width: 1280px) 176px, 144px"
                className="object-contain"
              />
            </div>
          </motion.div>
        </div>

        <div className="relative text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm text-white/90">
            <BadgeCheck size={16} strokeWidth={1.5} aria-hidden="true" />
            {cert.title} partner program
          </span>
          <h3 className="mt-5 text-balance text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl">
            {cert.subtitle}
          </h3>
          <p className="mt-3 max-w-xs text-[15px] leading-6 text-white/75">
            Recognised by {cert.title} for our team&apos;s expertise and
            delivery on the platform
          </p>
        </div>
      </div>
    </Item>
  );
}

/* ---------------- Compact card ----------------
   White card, badge on a soft glow in the platform's colour, then the
   platform pill with a verified tick and the credential name. On hover the
   card lifts, the glow grows and brightens, and the badge rises. */
const certTone: Record<Brand, { glow: string; pill: string }> = {
  zoho: {
    glow: "#F59E0B",
    pill: "border-red-200 bg-red-50 text-red-600",
  },
  salesforce: {
    glow: "#3B82F6",
    pill: "border-sky-200 bg-sky-50 text-sky-700",
  },
};

function CompactCert({ cert, className = "" }: { cert: Cert; className?: string }) {
  const reduce = useReducedMotion();
  const tone = certTone[cert.brand];
  const lift =
    "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100";

  return (
    <motion.div
      layout={reduce ? false : "position"}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, ease: EASE }}
      className={`group relative isolate flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 transition-[border-color,box-shadow,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_48px_-24px_rgba(10,20,60,0.3)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-[calc((100%-1rem)/2)] ${className}`}
    >
      {/* Badge on a soft glow in the platform's colour */}
      <div className="relative grid h-40 place-items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-2xl transition-[opacity,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 group-hover:opacity-55 motion-reduce:transition-none"
          style={{ backgroundColor: tone.glow }}
        />
        {cert.darkImage ? (
          <div className={`relative h-24 w-full max-w-48 ${lift}`}>
            <Image
              src={cert.image}
              alt={`${cert.title} ${cert.subtitle}`}
              fill
              sizes="192px"
              className="object-contain dark:hidden"
            />
            <Image
              src={cert.darkImage}
              alt={`${cert.title} ${cert.subtitle}`}
              fill
              sizes="192px"
              className="hidden object-contain dark:block"
            />
          </div>
        ) : (
          <div className={`relative size-32 ${lift}`}>
            <Image
              src={cert.image}
              alt={`${cert.title} ${cert.subtitle}`}
              fill
              sizes="128px"
              className="object-contain"
            />
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[13px] font-medium ${tone.pill}`}
        >
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: brandMeta[cert.brand].dot }}
          />
          {cert.title}
        </span>
        <BadgeCheck
          size={20}
          strokeWidth={2}
          aria-label="Certified"
          className="shrink-0 fill-ok text-white transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
        />
      </div>
      <h3 className="mt-3 text-pretty text-lg font-medium leading-snug text-fg">
        {cert.subtitle}
      </h3>
    </motion.div>
  );
}

/* ---------------- Main Section ---------------- */
export function CertificationSection({ index }: { index?: string } = {}) {
  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all" ? otherCerts : otherCerts.filter((c) => c.brand === filter);
  const countFor = (f: Filter) =>
    f === "all" ? otherCerts.length : otherCerts.filter((c) => c.brand === f).length;

  return (
    <section
      id="certifications"
      aria-labelledby="certs-heading"
      className={`scroll-mt-28 border-t border-line ${sectionY}`}
    >
      <div className={wrap}>
        {/* Header */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <Label index={index}>Certifications</Label>
            <Heading id="certs-heading" className={`mt-4 max-w-3xl ${h2}`}>
              Active <Serif glow={false}>credentials</Serif> on Zoho and Salesforce
            </Heading>
          </div>
          <p className="max-w-md text-lg leading-[30px] text-fg-2 lg:justify-self-end">
            Partner status and role-based certifications held by our
            consultants and developers, so every build follows the platform&apos;s
            own best practice.
          </p>
        </div>

        {/* Featured: the two key partner credentials */}
        <Stagger className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-6">
          {featuredCerts.map((c) => (
            <FeaturedCert key={c.subtitle} cert={c} />
          ))}
        </Stagger>

        {/* Everything else */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-medium text-fg">Technical certifications</h3>
            <p className="mt-1 text-sm text-fg-2">
              Role-based credentials held by our consultants and developers
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter certifications"
            className="inline-flex gap-1 rounded-full border border-line p-1"
          >
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-150 ${focusRing} ${
                    active ? "bg-fg text-canvas" : "text-fg-2 hover:bg-raised hover:text-fg"
                  }`}
                >
                  {f.label}
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      active ? "text-canvas/70" : "text-fg-3"
                    }`}
                  >
                    {countFor(f.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Centered flex-wrap instead of a fixed grid: rows stay balanced and
            any shorter last row is centred rather than left hanging. */}
        <motion.div layout className="mt-8 flex flex-wrap justify-center gap-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((c) => (
              <CompactCert
                key={`${c.title}-${c.subtitle}`}
                cert={c}
                className={lgWidth[lgColsFor(visible.length)]}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
