"use client";

import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { openCookieSettings } from "@/components/ui/CookieConsent";

const EASE = [0.22, 1, 0.36, 1] as const;
const LIME = "#a3ff12";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3ff12]";

/* ---------------- Data ---------------- */
const exploreLinks = [
  { label: "About us", href: "/about" },
  // { label: "Our work", href: "/website-development" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy policy", href: "/privacy-policy" },
];

const capabilityLinks = [
  { label: "Zoho ecosystem", href: "/zoho/zoho-one" },
  { label: "Salesforce", href: "/salesforce/sales-cloud" },
  { label: "Web development", href: "/website-development" },
  { label: "Custom development", href: "/custom-development" },
];

const locations = [
  { city: "Chandigarh", country: "India" },
  { city: "Los Angeles", country: "USA" },
];

/* ---------------- Variants ---------------- */
const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function Footer() {
  const reduce = useReducedMotion();

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <footer className="bg-transparent p-3 sm:p-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#070b14] text-white ring-1 ring-white/10">
        {/* ---------- Background layers ---------- */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#3F56F1]/30 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 h-[28rem] w-[40rem] rounded-full bg-[#a3ff12]/10 blur-[140px]"
        />
        {/* Dot grid, fading from the top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)",
          }}
        />

        {/* ---------- Background wordmark ----------
            Centred behind all footer content (-z-10 inside the isolated
            card), kept faint so the links on top stay readable. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex select-none items-center justify-center overflow-hidden"
        >
          {/* soft lime glow behind the letters */}
          <div
            className="absolute left-1/2 top-1/2 h-1/2 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
            style={{ background: `${LIME}14` }}
          />
          <motion.p
            initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: EASE }}
            className="relative whitespace-nowrap text-center text-[clamp(3rem,15vw,15rem)] font-bold leading-[0.85] tracking-[-0.06em] text-transparent"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.06) 55%, rgba(163,255,18,0.03) 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextStroke: "1px rgba(255,255,255,0.06)",
            }}
          >
            SRG DiGi World
          </motion.p>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-16 sm:pt-20 lg:px-8">
          {/* ---------- CTA band ---------- */}
          <motion.div
            variants={groupVariants}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-2xl">
              <motion.span
                variants={itemVariants}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-300 backdrop-blur"
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#a3ff12] opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#a3ff12]" />
                </span>
                Available for new projects
              </motion.span>
              <motion.h2
                variants={itemVariants}
                className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
              >
                Let&apos;s build what&apos;s{" "}
                <span className="bg-gradient-to-r from-[#a3ff12] to-[#6ee7b7] bg-clip-text text-transparent">
                  next
                </span>
                .
              </motion.h2>
            </div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                href="/contact"
                className={`group inline-flex items-center gap-3 rounded-full bg-[#a3ff12] py-2 pl-6 pr-2 text-base font-semibold text-black transition-colors hover:bg-[#b7ff45] ${focusRing}`}
              >
                Start a project
                <span className="grid size-10 place-items-center rounded-full bg-slate-950 text-[#a3ff12] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className={`inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-base font-medium text-slate-200 transition-colors hover:border-white/40 hover:text-white ${focusRing}`}
              >
                <Mail size={16} />
                Email us
              </a>
            </motion.div>
          </motion.div>

          {/* ---------- Main grid ---------- */}
          <motion.div
            variants={groupVariants}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8"
          >
            {/* Brand */}
            <motion.div variants={itemVariants} className="lg:col-span-4">
              <Link
                href="/"
                aria-label="SRG Digi World home"
                className={`inline-block rounded-lg ${focusRing}`}
              >
                <Image
                  src="https://personal1234-development.zohostratus.in/logo%20%281%29.png"
                  alt="SRG Digi World"
                  width={244}
                  height={94}
                  className="h-20 w-auto"
                />
              </Link>

              <p className="mt-5 max-w-xs text-base leading-relaxed text-slate-400">
                Making technology simple, and digital progress feel practical
                for ambitious teams.
              </p>

              <div className="mt-7 flex gap-2.5">
                <SocialLink
                  href={siteConfig.socials?.linkedin}
                  icon={<FaLinkedinIn size={16} />}
                  label="LinkedIn"
                />
                <SocialLink
                  href={siteConfig.socials?.instagram}
                  icon={<FaInstagram size={16} />}
                  label="Instagram"
                />
                <SocialLink
                  href={siteConfig.socials?.facebook}
                  icon={<FaFacebookF size={15} />}
                  label="Facebook"
                />
              </div>
            </motion.div>

            {/* Explore */}
            <motion.nav
              variants={itemVariants}
              aria-label="Explore"
              className="lg:col-span-2"
            >
              <ColumnHeading>Explore</ColumnHeading>
              <ul className="mt-5 grid gap-3.5">
                {exploreLinks.map((l) => (
                  <li key={l.href}>
                    <FooterLink {...l} />
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={openCookieSettings}
                    className={`cursor-pointer rounded-md text-[15px] font-medium text-slate-300 transition-colors hover:text-white ${focusRing}`}
                  >
                    Cookie preferences
                  </button>
                </li>
              </ul>
            </motion.nav>

            {/* Capabilities */}
            <motion.nav
              variants={itemVariants}
              aria-label="Capabilities"
              className="lg:col-span-2"
            >
              <ColumnHeading>Capabilities</ColumnHeading>
              <ul className="mt-5 grid gap-3.5">
                {capabilityLinks.map((l) => (
                  <li key={l.href}>
                    <FooterLink {...l} />
                  </li>
                ))}
              </ul>
            </motion.nav>

            {/* Contact card */}
            <motion.div
              variants={itemVariants}
              className="sm:col-span-2 lg:col-span-4"
            >
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md">
                <ColumnHeading>Let&apos;s connect</ColumnHeading>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {locations.map((l) => (
                    <div
                      key={l.city}
                      className="flex items-center gap-2.5 rounded-2xl bg-white/[0.04] p-3"
                    >
                      <MapPin size={16} className="shrink-0 text-[#a3ff12]" />
                      <span className="leading-tight">
                        <span className="block text-sm font-medium text-slate-100">
                          {l.city}
                        </span>
                        <span className="text-xs text-slate-500">
                          {l.country}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>

                <ul className="mt-2.5 grid gap-1">
                  <ContactRow
                    href={`mailto:${siteConfig.email}`}
                    icon={<Mail size={16} />}
                    value={siteConfig.email}
                  />
                  <ContactRow
                    href={`tel:${siteConfig.phoneIndia}`}
                    icon={<Phone size={16} />}
                    tag="India"
                    value={siteConfig.phoneIndia}
                  />
                  <ContactRow
                    href={`tel:${siteConfig.phoneUsa}`}
                    icon={<Phone size={16} />}
                    tag="USA"
                    value={siteConfig.phoneUsa}
                  />
                </ul>
              </div>
            </motion.div>
          </motion.div>

          {/* ---------- Bottom bar ---------- */}
          <div className="relative z-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-sm text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} SRG Digi World. All rights reserved.
            </p>

            <div className="flex items-center gap-5">
              <p className="hidden md:block">
                Digital systems for better business.
              </p>
              <motion.button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                whileHover={reduce ? undefined : { y: -3 }}
                whileTap={reduce ? undefined : { scale: 0.92 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className={`group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pl-4 pr-1.5 text-slate-200 transition-colors hover:border-[#a3ff12]/60 ${focusRing}`}
              >
                Back to top
                <span className="grid size-8 place-items-center rounded-full bg-[#a3ff12] text-slate-950">
                  <ArrowUp size={16} />
                </span>
              </motion.button>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

/* ---------------- Pieces ---------------- */
function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
      <span className="h-px w-4 bg-[#a3ff12]" />
      {children}
    </h2>
  );
}

function ContactRow({
  href,
  icon,
  value,
  tag,
}: {
  href: string;
  icon: ReactNode;
  value?: string;
  tag?: string;
}) {
  if (!value) return null;
  return (
    <li>
      <a
        href={href}
        className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.05] ${focusRing}`}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-[#a3ff12]">
          {icon}
        </span>
        <span className="min-w-0 flex-1 truncate text-[15px] text-slate-200 transition-colors group-hover:text-white">
          {value}
        </span>
        {tag && (
          <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {tag}
          </span>
        )}
        <ArrowUpRight
          size={15}
          className="shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a3ff12]"
        />
      </a>
    </li>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 rounded-md text-[15px] font-medium text-slate-300 transition-colors hover:text-white ${focusRing}`}
    >
      <span className="relative">
        {label}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#a3ff12] transition-transform duration-300 ease-out group-hover:scale-x-100" />
      </span>
      <ArrowUpRight
        size={14}
        className="-translate-x-1 translate-y-1 text-[#a3ff12] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
      />
    </Link>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href?: string;
  icon: ReactNode;
  label: string;
}) {
  const reduce = useReducedMotion();
  if (!href) return null;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={reduce ? undefined : { y: -4 }}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", stiffness: 350, damping: 18 }}
      className={`grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition-colors hover:border-[#a3ff12] hover:bg-[#a3ff12] hover:text-slate-950 ${focusRing}`}
    >
      {icon}
    </motion.a>
  );
}
