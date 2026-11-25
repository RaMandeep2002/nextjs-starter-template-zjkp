"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { openCookieSettings } from "@/components/ui/CookieConsent";
import { btnPrimary, btnSecondary, focusRing, Serif } from "@/components/sections/home-ui";
import { Logo } from "./Logo";

/* ---------------- Data ---------------- */
const exploreLinks = [
  { label: "About us", href: "/about" },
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

const linkClass = `rounded text-[15px] text-fg-2 transition-colors duration-150 hover:text-fg ${focusRing}`;

export function Footer() {
  const reduce = useReducedMotion();

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        {/* ---------- CTA band ---------- */}
        <div className="flex flex-col gap-8 border-b border-line py-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-sm text-fg-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />
              Available for new projects
            </p>
            <h2 className="mt-4 text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl">
              Let&apos;s build what&apos;s <Serif>next</Serif>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/contact" className={btnPrimary}>
              Start a project
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </Link>
            <a href={`mailto:${siteConfig.email}`} className={btnSecondary}>
              Email us
            </a>
          </div>
        </div>

        {/* ---------- Main grid ---------- */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-[15px] leading-[24px] text-fg-2">
              Making technology simple, and digital progress feel practical for
              ambitious teams.
            </p>
            <div className="mt-6 flex gap-2">
              <SocialLink href={siteConfig.socials?.linkedin} icon={<FaLinkedinIn size={16} />} label="LinkedIn" />
              <SocialLink href={siteConfig.socials?.instagram} icon={<FaInstagram size={16} />} label="Instagram" />
              <SocialLink href={siteConfig.socials?.facebook} icon={<FaFacebookF size={16} />} label="Facebook" />
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Explore" className="lg:col-span-2">
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="mt-4 grid gap-3">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <button type="button" onClick={openCookieSettings} className={`cursor-pointer ${linkClass}`}>
                  Cookie preferences
                </button>
              </li>
            </ul>
          </nav>

          {/* Capabilities */}
          <nav aria-label="Capabilities" className="lg:col-span-2">
            <ColumnHeading>Capabilities</ColumnHeading>
            <ul className="mt-4 grid gap-3">
              {capabilityLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-4">
            <ColumnHeading>Contact</ColumnHeading>
            <dl className="mt-4 border-t border-line text-[15px]">
              <ContactRow label="Email" href={`mailto:${siteConfig.email}`} value={siteConfig.email} />
              <ContactRow label="India" href={`tel:${siteConfig.phoneIndia}`} value={siteConfig.phoneIndia} />
              <ContactRow label="USA" href={`tel:${siteConfig.phoneUsa}`} value={siteConfig.phoneUsa} />
              <div className="grid grid-cols-[72px_1fr] gap-4 border-b border-line py-3">
                <dt className="text-fg-3">Offices</dt>
                <dd className="text-fg-2">Chandigarh · Los Angeles</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* ---------- Bottom bar ---------- */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-line py-6 text-sm text-fg-3 sm:flex-row">
          <p>© {new Date().getFullYear()} SRG Digi World. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <p className="hidden md:block">Digital systems for better business</p>
            <button
              type="button"
              onClick={scrollToTop}
              className={`inline-flex items-center gap-2 rounded text-fg-2 transition-colors duration-150 hover:text-fg ${focusRing}`}
            >
              Back to top
              <ArrowUp size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Pieces ---------------- */
function ColumnHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-sm font-medium text-fg">{children}</h2>;
}

function ContactRow({ label, href, value }: { label: string; href: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[72px_1fr] gap-4 border-b border-line py-3">
      <dt className="text-fg-3">{label}</dt>
      <dd className="min-w-0">
        <a href={href} className={`block truncate ${linkClass}`}>
          {value}
        </a>
      </dd>
    </div>
  );
}

function SocialLink({ href, icon, label }: { href?: string; icon: ReactNode; label: string }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`grid size-10 place-items-center rounded-full border border-line text-fg-2 transition-colors duration-150 hover:bg-raised hover:text-fg ${focusRing}`}
    >
      {icon}
    </a>
  );
}
