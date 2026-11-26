"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE, focusRing, h2, Label, sectionY, Serif, wrap } from "./home-ui";
import { Heading, Item, Stagger } from "../ui/motion-kit";

type Brand = "zoho" | "salesforce";

type Cert = {
  title: string;
  subtitle: string;
  image: string;
  brand: Brand;
};

/* The two most important credentials. Always shown large, at the top. */
const featuredCerts: Cert[] = [
  {
    title: "Zoho",
    subtitle: "Advanced Partner",
    image: "https://personal1234-development.zohostratus.in/advancedpartner.png",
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
const otherCerts: Cert[] = [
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
    subtitle: "Platform Dev I",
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
    subtitle: "Platform Dev II",
    image:
      "https://personal1234-development.zohostratus.in/salefore%20paltform%20dev%202.png",
    brand: "salesforce",
  },
  {
    title: "Salesforce",
    subtitle: "Advanced Administrator",
    image:
      "https://personal1234-development.zohostratus.in/image%281%29%20%281%29.png",
    brand: "salesforce",
  },
];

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

function BrandTag({ brand }: { brand: Brand }) {
  const meta = brandMeta[brand];
  return (
    <span className="inline-flex items-center gap-2 text-sm text-fg-2">
      <span className="size-1.5 rounded-full" style={{ backgroundColor: meta.dot }} />
      {meta.label}
    </span>
  );
}

/* ---------------- Featured card: the badge is the moment ---------------- */
function FeaturedCert({ cert }: { cert: Cert }) {
  return (
    <Item className="flex flex-col items-center gap-8 rounded-3xl border border-line bg-sheet p-8 sm:flex-row sm:p-10">
      <div className="relative size-48 shrink-0 xl:size-56">
        <Image
          src={cert.image}
          alt={`${cert.title} ${cert.subtitle}`}
          fill
          sizes="(min-width: 1280px) 224px, 192px"
          className="object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
        />
      </div>

      <div className="text-center sm:text-left">
        <BrandTag brand={cert.brand} />
        <h3 className="mt-3 text-3xl font-medium tracking-[-0.02em] text-fg">
          {cert.subtitle}
        </h3>
        <p className="mt-2 text-[15px] text-fg-2">{cert.title} partner program</p>
      </div>
    </Item>
  );
}

/* ---------------- Compact card ---------------- */
function CompactCert({ cert }: { cert: Cert }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      layout={reduce ? false : "position"}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, ease: EASE }}
      className="flex items-center gap-4 rounded-2xl border border-line bg-sheet p-4"
    >
      <div className="relative size-16 shrink-0">
        <Image
          src={cert.image}
          alt={`${cert.title} ${cert.subtitle}`}
          fill
          sizes="64px"
          className="object-contain"
        />
      </div>
      <div className="min-w-0">
        <BrandTag brand={cert.brand} />
        <h3 className="mt-1 truncate text-[15px] font-medium text-fg">{cert.subtitle}</h3>
        <p className="text-sm text-fg-3">{cert.title}</p>
      </div>
    </motion.div>
  );
}

/* ---------------- Main Section ---------------- */
export function CertificationSection() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all" ? otherCerts : otherCerts.filter((c) => c.brand === filter);
  const countFor = (f: Filter) =>
    f === "all" ? otherCerts.length : otherCerts.filter((c) => c.brand === f).length;

  return (
    <section
      aria-labelledby="certs-heading"
      className={`scroll-mt-4 border-t border-line ${sectionY}`}
    >
      <div className={wrap}>
        {/* Header */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <Label>Certifications</Label>
            <Heading id="certs-heading" className={`mt-4 max-w-3xl ${h2}`}>
              Active credentials on <Serif>Zoho</Serif> and <Serif>Salesforce</Serif>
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

        <motion.div layout className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((c) => (
              <CompactCert key={`${c.title}-${c.subtitle}`} cert={c} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
