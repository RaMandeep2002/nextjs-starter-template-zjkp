import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
// import { Logo } from "./Logo";
import { siteConfig } from "@/data/site-config";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#020001] pt-24 text-white dark:from-[#060914] dark:via-[#0b1024] dark:to-[#15102e] rounded-3xl m-4">
      {/* Background Grid Pattern for consistency - White lines */}

        <div
        className="absolute inset-0 -z-10 bg-white/50 dark:bg-[#08101d]/50"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-20 -top-20 h-96 w-96 rotate-45 opacity-20">
        <div className="grid grid-cols-4 gap-2">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="h-16 w-16 rounded-md border border-slate-300 bg-slate-300"
            />
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-96 w-96 rotate-45 opacity-20">
        <div className="grid grid-cols-4 gap-2">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="h-16 w-16 rounded-md border border-slate-300 bg-slate-300"
            />
          ))}
        </div>
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-20 rounded-3xl"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          
          {/* Brand Column */}
          <div>
              <Image
                    src= "https://personal1234-development.zohostratus.in/logo%20%281%29.png"
                    alt="SRG Digi World"
                    width={244}
                    height={62}
                    className="h-16 w-auto"
                    priority
                  />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-gray-200">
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
            <p className="mb-6 text-md font-bold uppercase tracking-[0.2em] text-white">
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
             <p className="mb-6 text-md font-bold uppercase tracking-[0.2em] text-white">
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
           <p className="mb-6 text-md font-bold uppercase tracking-[0.2em] text-white">
              Let&apos;s connect
            </p>
            <div className="grid gap-5 text-sm text-blue-100">
              <div className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-blue-600" />
                <p className="leading-relaxed">
                  Chandigarh, India
                 
                </p>
              </div>

               <div className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-blue-600" />
                <p className="leading-relaxed">
                  
                  Los Angeles, USA
                </p>
              </div>
              
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail size={16} className="text-blue-600 transition-transform group-hover:scale-110" />
                <span className="border-b border-transparent transition-colors group-hover:border-white">
                  {siteConfig.email}
                </span>
              </a>

              <a
                href={`tel:${siteConfig.phoneIndia}`}
                className="group flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone size={16} className="text-blue-600 transition-transform group-hover:scale-110" />
                <span className="border-b border-transparent transition-colors group-hover:border-white">
                  {siteConfig.phoneIndia}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/20 py-8 text-md text-gray-200 sm:flex-row">
          <p>© {new Date().getFullYear()} SRG Digi World. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Digital systems for better business <span className="text-blue-600 font-bold text-lg leading-none">.</span>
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
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blue-100 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/15 hover:text-white hover:shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group flex w-fit items-center gap-2 text-sm font-medium text-blue-100/80 transition-colors hover:text-white"
    >
      <span className="relative">
        {label}
        <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#F5C518] transition-all duration-300 group-hover:w-full" />
      </span>
      <ArrowUpRight size={14} className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-blue-600" />
    </Link>
  );
}
