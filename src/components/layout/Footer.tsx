import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Logo } from "./Logo";
import { siteConfig } from "@/data/site-config";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0a0a0f] pt-24 text-[#f7f6f2]">
      {/* Background Grid Pattern for consistency */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          
          {/* Brand Column */}
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-neutral-400">
              Making technology simple, and digital progress feel practical for
              ambitious teams.
            </p>
            <div className="mt-8 flex gap-3">
              <SocialLink href={siteConfig.socials?.linkedin} icon={<FaLinkedinIn size={15} />} label="LinkedIn" />
              <SocialLink href={siteConfig.socials?.instagram} icon={<FaInstagram size={15} />} label="Instagram" />
              <SocialLink href={siteConfig.socials?.facebook} icon={<FaFacebookF size={14} />} label="Facebook" />
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">
              Explore
            </p>
            <div className="grid gap-4">
              {[
                ["About us", "/about"],
                ["Our work", "/website-development"],
                ["Careers", "/careers"],
                ["Contact", "/contact"],
                ["Privacy policy", "/privacy-policy"],
              ].map(([label, href]) => (
                <FooterLink key={href} href={href} label={label} />
              ))}
            </div>
          </div>

          {/* Capabilities Links */}
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">
              Capabilities
            </p>
            <div className="grid gap-4">
              {[
                ["Zoho Ecosystem", "/zoho/zoho-one"],
                ["Salesforce", "/salesforce/sales-cloud"],
                ["Web Development", "/website-development"],
                ["Digital Marketing", "/digital-marketing"],
              ].map(([label, href]) => (
                <FooterLink key={href} href={href} label={label} />
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">
              Let&apos;s connect
            </p>
            <div className="grid gap-5 text-sm text-neutral-400">
              <div className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#a3ff12]" />
                <p className="leading-relaxed">
                  Chandigarh, India
                  <br />
                  Los Angeles, USA
                </p>
              </div>
              
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-3 transition-colors hover:text-[#f7f6f2]"
              >
                <Mail size={16} className="text-[#a3ff12] transition-transform group-hover:scale-110" />
                <span className="border-b border-transparent transition-colors group-hover:border-[#f7f6f2]">
                  {siteConfig.email}
                </span>
              </a>

              <a
                href={`tel:${siteConfig.phoneIndia}`}
                className="group flex items-center gap-3 transition-colors hover:text-[#f7f6f2]"
              >
                <Phone size={16} className="text-[#a3ff12] transition-transform group-hover:scale-110" />
                <span className="border-b border-transparent transition-colors group-hover:border-[#f7f6f2]">
                  {siteConfig.phoneIndia}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] py-8 text-xs text-neutral-500 sm:flex-row">
          <p>© {new Date().getFullYear()} SRG Digi World. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Digital systems for better business <span className="text-[#a3ff12]">.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Sub-components ---------- */

function SocialLink({ href, icon, label }: { href?: string; icon: React.ReactNode; label: string }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-neutral-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#a3ff12]/50 hover:bg-[#a3ff12] hover:text-[#0a0a0f] hover:shadow-[0_0_20px_rgba(163,255,18,0.3)]"
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group flex w-fit items-center gap-2 text-sm font-medium text-neutral-400 transition-colors hover:text-[#f7f6f2]"
    >
      <span className="relative">
        {label}
        <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#a3ff12] transition-all duration-300 group-hover:w-full" />
      </span>
      <ArrowUpRight size={14} className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-[#a3ff12]" />
    </Link>
  );
}