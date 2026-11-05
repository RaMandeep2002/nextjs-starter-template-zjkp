"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { siteConfig } from "@/data/site-config";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---- Reusable variants ---- */
const headingVariant: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

const linkListVariant: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const linkItemVariant: Variants = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE } },
};

const contactItemVariant: Variants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
};

export function Footer() {
  const reduce = useReducedMotion();
  const safe = (v: Variants): Variants =>
    reduce ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : v;

  return (
    <motion.footer
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative overflow-hidden rounded-3xl bg-[#020001] m-4 pt-24 text-white dark:from-[#060914] dark:via-[#0b1024] dark:to-[#15102e]"
    >
      {/* subtle overlay */}
      <div
        className="absolute inset-0 -z-10 bg-white/50 dark:bg-[#08101d]/50"
        aria-hidden="true"
      />

      {/* -------- Top-left grid cluster (drifts on entry) -------- */}
      <motion.div
        aria-hidden="true"
        initial={
          reduce ? { opacity: 0.2 } : { opacity: 0, x: -80, y: -80, rotate: 20 }
        }
        whileInView={{ opacity: 0.2, x: 0, y: 0, rotate: 45 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="pointer-events-none absolute -left-20 -top-20 h-96 w-96"
      >
        <div className="grid grid-cols-4 gap-2">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="h-16 w-16 rounded-md border border-slate-300 bg-slate-300"
            />
          ))}
        </div>
      </motion.div>

      {/* -------- Bottom-right grid cluster (mirrored drift) -------- */}
      <motion.div
        aria-hidden="true"
        initial={
          reduce ? { opacity: 0.2 } : { opacity: 0, x: 80, y: 80, rotate: 20 }
        }
        whileInView={{ opacity: 0.2, x: 0, y: 0, rotate: 45 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.1 }}
        className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96"
      >
        <div className="grid grid-cols-4 gap-2">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="h-16 w-16 rounded-md border border-slate-300 bg-slate-300"
            />
          ))}
        </div>
      </motion.div>

      {/* -------- Ambient grid pattern (fades in slowly) -------- */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.2 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
        className="pointer-events-none absolute inset-0 z-0 rounded-3xl"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          variants={safe(linkListVariant)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]"
        >
          {/* ---------- Brand Column ---------- */}
          <motion.div variants={safe(linkItemVariant)}>
            <motion.div
              whileHover={reduce ? {} : { scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="inline-block"
            >
              <Image
                src="https://personal1234-development.zohostratus.in/logo%20%281%29.png"
                alt="SRG Digi World"
                width={244}
                height={62}
                className="h-16 w-auto"
                priority
              />
            </motion.div>

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-gray-200">
              Making technology simple, and digital progress feel practical for
              ambitious teams.
            </p>

            <div className="mt-8 flex gap-3">
              <SocialLink
                href={siteConfig.socials?.linkedin}
                icon={<FaLinkedinIn size={15} />}
                label="LinkedIn"
                delay={0.4}
              />
              <SocialLink
                href={siteConfig.socials?.instagram}
                icon={<FaInstagram size={15} />}
                label="Instagram"
                delay={0.5}
              />
              <SocialLink
                href={siteConfig.socials?.facebook}
                icon={<FaFacebookF size={14} />}
                label="Facebook"
                delay={0.6}
              />
            </div>
          </motion.div>

          {/* ---------- Explore Links ---------- */}
          <div>
            <motion.p
              variants={safe(headingVariant)}
              className="mb-6 text-md font-bold uppercase tracking-[0.2em] text-white"
            >
              Explore
            </motion.p>

            <motion.div
              variants={safe(linkListVariant)}
              className="grid gap-4"
            >
              {[
                ["About us", "/about"],
                ["Our work", "/website-development"],
                ["Careers", "/careers"],
                ["Contact", "/contact"],
                ["Privacy policy", "/privacy-policy"],
              ].map(([label, href]) => (
                <FooterLink key={href} href={href} label={label} />
              ))}
            </motion.div>
          </div>

          {/* ---------- Capabilities Links ---------- */}
          <div>
            <motion.p
              variants={safe(headingVariant)}
              className="mb-6 text-md font-bold uppercase tracking-[0.2em] text-white"
            >
              Capabilities
            </motion.p>

            <motion.div
              variants={safe(linkListVariant)}
              className="grid gap-4"
            >
              {[
                ["Zoho Ecosystem", "/zoho/zoho-one"],
                ["Salesforce", "/salesforce/sales-cloud"],
                ["Web Development", "/website-development"],
                ["Digital Marketing", "/digital-marketing"],
              ].map(([label, href]) => (
                <FooterLink key={href} href={href} label={label} />
              ))}
            </motion.div>
          </div>

          {/* ---------- Contact Column ---------- */}
          <motion.div variants={safe(linkItemVariant)}>
            <motion.p
              variants={safe(headingVariant)}
              className="mb-6 text-md font-bold uppercase tracking-[0.2em] text-white"
            >
              Let&apos;s connect
            </motion.p>

            <motion.div
              variants={safe(linkListVariant)}
              className="grid gap-5 text-sm text-blue-100"
            >
              {/* Location 1 */}
              <motion.div
                variants={safe(contactItemVariant)}
                className="flex gap-3"
              >
                <motion.span
                  whileHover={reduce ? {} : { scale: 1.2, rotate: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="mt-0.5 shrink-0"
                >
                  <MapPin size={18} className="text-blue-600" />
                </motion.span>
                <p className="leading-relaxed">Chandigarh, India</p>
              </motion.div>

              {/* Location 2 */}
              <motion.div
                variants={safe(contactItemVariant)}
                className="flex gap-3"
              >
                <motion.span
                  whileHover={reduce ? {} : { scale: 1.2, rotate: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="mt-0.5 shrink-0"
                >
                  <MapPin size={18} className="text-blue-600" />
                </motion.span>
                <p className="leading-relaxed">Los Angeles, USA</p>
              </motion.div>

              {/* Email */}
              <motion.a
                variants={safe(contactItemVariant)}
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-3 transition-colors hover:text-white"
              >
                <motion.span
                  whileHover={reduce ? {} : { scale: 1.2, rotate: 8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="text-blue-600"
                >
                  <Mail size={16} />
                </motion.span>
                <span className="border-b border-transparent transition-colors group-hover:border-white">
                  {siteConfig.email}
                </span>
              </motion.a>

              {/* Phone */}
              <motion.a
                variants={safe(contactItemVariant)}
                href={`tel:${siteConfig.phoneIndia}`}
                className="group flex items-center gap-3 transition-colors hover:text-white"
              >
                <motion.span
                  whileHover={reduce ? {} : { scale: 1.2, rotate: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="text-blue-600"
                >
                  <Phone size={16} />
                </motion.span>
                <span className="border-b border-transparent transition-colors group-hover:border-white">
                  {siteConfig.phoneIndia}
                </span>
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ---------- Bottom Bar ---------- */}
        <motion.div
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
          className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/20 py-8 text-md text-gray-200 sm:flex-row"
        >
          <p>
            © {new Date().getFullYear()} SRG Digi World. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Digital systems for better business
            <motion.span
              animate={reduce ? {} : { opacity: [1, 0.3, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="text-lg font-bold leading-none text-blue-600"
            >
              .
            </motion.span>
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}

/* ---------- Social Link (spring pop-in) ---------- */
function SocialLink({
  href,
  icon,
  label,
  delay = 0,
}: {
  href?: string;
  icon: React.ReactNode;
  label: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (!href) return null;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.6, y: 8 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
      whileHover={reduce ? {} : { y: -6, scale: 1.08, rotate: -4 }}
      whileTap={reduce ? {} : { scale: 0.94 }}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blue-100 backdrop-blur-sm transition-colors duration-300 hover:border-white/30 hover:bg-white/15 hover:text-white hover:shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
    >
      {icon}
    </motion.a>
  );
}

/* ---------- Footer Link (slide-in + underline sweep) ---------- */
function FooterLink({ href, label }: { href: string; label: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div variants={reduce ? undefined : linkItemVariant}>
      <Link
        href={href}
        className="group flex w-fit items-center gap-2 text-sm font-medium text-blue-100/80 transition-colors hover:text-white"
      >
        <span className="relative">
          {label}
          <motion.span
            className="absolute -bottom-1 left-0 h-px bg-[#F5C518]"
            initial={{ width: "0%" }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.35, ease: EASE }}
          />
        </span>
        <motion.span
          className="inline-flex text-blue-600"
          initial={false}
          variants={{
            rest: { opacity: 0, x: 0, y: 0 },
            hover: { opacity: 1, x: 2, y: -2 },
          }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <ArrowUpRight size={14} />
        </motion.span>
      </Link>
    </motion.div>
  );
}