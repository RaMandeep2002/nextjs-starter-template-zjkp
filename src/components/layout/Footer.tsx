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

const locations = ["Chandigarh, India", "Los Angeles, USA"];

/* ---------------- Variants ---------------- */
const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const columnVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function Footer() {
  const reduce = useReducedMotion();

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <footer className="p-3 sm:p-5 bg-transparent">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#0b1220] pt-20 text-white sm:pt-24">
        {/* Ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#3F56F1]/25 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#a3ff12]/10 blur-[120px]"
        />

        {/* Fine grid that fades out downwards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to bottom, black, transparent 70%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 70%)",
          }}
        />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* ---------- Main columns ---------- */}
          <motion.div
            variants={groupVariants}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-12"
          >
            {/* Brand */}
            <motion.div variants={columnVariants}>
              <Link
                href="/"
                aria-label="SRG Digi World home"
                className={`inline-block rounded-lg ${focusRing}`}
              >
                <Image
                  src="https://personal1234-development.zohostratus.in/logo%20%281%29.png"
                  alt="SRG Digi World"
                  width={244}
                  height={62}
                  className="h-14 w-auto"
                  priority
                />
              </Link>

              <p className="mt-6 max-w-xs text-base leading-relaxed text-slate-300">
                Making technology simple, and digital progress feel practical
                for ambitious teams.
              </p>

              <div className="mt-8 flex gap-3">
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
            <motion.nav variants={columnVariants} aria-label="Explore">
              <h2 className="text-lg font-semibold text-slate-400">Explore</h2>
              <ul className="mt-6 grid gap-4">
                {exploreLinks.map((l) => (
                  <li key={l.href}>
                    <FooterLink {...l} />
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={openCookieSettings}
                    className={`group inline-flex items-center gap-1.5 rounded-md text-md font-medium text-slate-200 transition-colors hover:text-white cursor-pointer ${focusRing}`}
                  >
                    Cookie preferences
                  </button>
                </li>
              </ul>
            </motion.nav>

            {/* Capabilities */}
            <motion.nav variants={columnVariants} aria-label="Capabilities">
              <h2 className="text-lg font-semibold text-slate-400">
                Capabilities
              </h2>
              <ul className="mt-6 grid gap-4">
                {capabilityLinks.map((l) => (
                  <li key={l.href}>
                    <FooterLink {...l} />
                  </li>
                ))}
              </ul>
            </motion.nav>

            {/* Contact */}
            <motion.div variants={columnVariants}>
              <h2 className="text-lg font-semibold text-slate-400">
                Let&apos;s connect
              </h2>
              <ul className="mt-6 grid gap-4 text-md text-slate-200">
                {locations.map((place) => (
                  <li key={place} className="flex items-center gap-3">
                    <IconChip>
                      <MapPin size={16} />
                    </IconChip>
                    {place}
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className={`group flex items-center gap-3 rounded-full ${focusRing}`}
                  >
                    <IconChip>
                      <Mail size={16} />
                    </IconChip>
                    <span className="transition-colors group-hover:text-[#a3ff12]">
                      {siteConfig.email}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.phoneIndia}`}
                    className={`group flex items-center gap-3 rounded-xl ${focusRing}`}
                  >
                    <IconChip>
                      <Phone size={16} />
                    </IconChip>
                    <span className="transition-colors group-hover:text-[#a3ff12]">
                      {siteConfig.phoneIndia}
                    </span>
                  </a>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* ---------- Bottom bar ---------- */}
          <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/10 py-8 text-sm text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} SRG Digi World. All rights reserved.
            </p>

            <div className="flex items-center gap-5">
              <p>Digital systems for better business.</p>
              <motion.button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                whileHover={reduce ? undefined : { y: -3 }}
                whileTap={reduce ? undefined : { scale: 0.92 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className={`grid size-11 place-items-center rounded-full bg-[#a3ff12]  dark:text-slate-950 transition-colors hover:bg-[#b7ff45] ${focusRing}`}
              >
                <ArrowUp size={18} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* ---------- Oversized wordmark (the one bold moment) ---------- */}
        <motion.p
          aria-hidden="true"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="pointer-events-none -mb-[0.18em] select-none whitespace-nowrap bg-gradient-to-b from-white/25 to-transparent bg-clip-text text-center text-[clamp(3rem,13.5vw,14rem)] font-bold leading-[0.9] tracking-[-0.06em] text-transparent"
        >
          SRG DiGi World
        </motion.p>
      </div>
    </footer>
  );
}

/* ---------------- Pieces ---------------- */
function IconChip({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-[#a3ff12]">
      {children}
    </span>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 rounded-md text-md font-medium text-slate-200 transition-colors hover:text-white ${focusRing}`}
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
      className={`grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-[#a3ff12] hover:bg-[#a3ff12] hover:text-slate-950 ${focusRing}`}
    >
      {icon}
    </motion.a>
  );
}