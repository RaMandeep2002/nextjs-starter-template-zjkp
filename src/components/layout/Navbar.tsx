
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { Logo } from "./Logo";
import { motion, AnimatePresence } from "framer-motion";

const zohoLinks = [
  ["Zoho One", "/zoho/zoho-one"],
  ["Zoho CRM", "/zoho/zoho-crm"],
  ["Zoho Creator", "/zoho/zoho-creator"],
  ["Zoho Analytics", "/zoho/zoho-analytics"],
  ["Zoho Books", "/zoho/zoho-books"],
];

const salesforceLinks = [
  ["Sales Cloud", "/salesforce/sales-cloud"],
  ["Service Cloud", "/salesforce/service-cloud"],
  ["Marketing Cloud", "/salesforce/marketing-cloud"],
];

const navLinkClasses =
  "relative whitespace-nowrap text-[14px] font-semibold tracking-tight text-slate-600 transition-colors duration-200 hover:text-[#16068f] dark:text-slate-300 dark:hover:text-[#a3ff12]";

const neumorphicButtonClasses =
  "group inline-flex h-[52px] items-center justify-between gap-3 rounded-full border border-blue-900/10 bg-blue-800 py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-[0_5px_12px_rgba(30,64,175,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-900 hover:shadow-[0_10px_24px_rgba(30,64,175,0.22)] active:translate-y-0 dark:border-white/10 dark:bg-[#a3ff12] dark:text-slate-950 dark:shadow-[0_5px_16px_rgba(163,255,18,0.12)] dark:hover:bg-[#b7ff45]";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<"zoho" | "salesforce" | null>(
    null
  );
  const [mounted, setMounted] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) {
        setMega(null);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMega(null);
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  const dark = mounted && resolvedTheme === "dark";

  return (
    <>
      {/* Desktop / Floating Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 rounded-2xl border border-slate-200/70 bg-white/90 px-4 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-2xl transition-all duration-300 sm:px-6 lg:px-8 dark:border-white/10 dark:bg-[#0c1022]/90 dark:shadow-black/20">
          {/* Logo */}
          <div className="shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            className="hidden items-center gap-5 xl:flex 2xl:gap-7"
            aria-label="Main navigation"
          >
            <Link href="/about" className={navLinkClasses}>
              About
            </Link>

            <Link href="/services" className={navLinkClasses}>
              Services
            </Link>

            {/* Zoho Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setMega("zoho")}
              onMouseLeave={() =>
                setMega((current) =>
                  current === "zoho" ? null : current
                )
              }
            >
              <button
                type="button"
                onClick={() =>
                  setMega(mega === "zoho" ? null : "zoho")
                }
                className={`${navLinkClasses} inline-flex items-center gap-1.5`}
                aria-expanded={mega === "zoho"}
              >
                Zoho
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    mega === "zoho" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {mega === "zoho" && (
                  <MegaMenu
                    title="Zoho ecosystem"
                    description="Connected business solutions"
                    links={zohoLinks}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Salesforce Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setMega("salesforce")}
              onMouseLeave={() =>
                setMega((current) =>
                  current === "salesforce" ? null : current
                )
              }
            >
              <button
                type="button"
                onClick={() =>
                  setMega(
                    mega === "salesforce" ? null : "salesforce"
                  )
                }
                className={`${navLinkClasses} inline-flex items-center gap-1.5`}
                aria-expanded={mega === "salesforce"}
              >
                Salesforce
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    mega === "salesforce" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {mega === "salesforce" && (
                  <MegaMenu
                    title="Salesforce cloud"
                    description="Solutions built around your business"
                    links={salesforceLinks}
                  />
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/website-development"
              className={navLinkClasses}
            >
              Web Dev
            </Link>

            <Link
              href="/digital-marketing"
              className={navLinkClasses}
            >
              Custom
            </Link>

            <Link href="/careers" className={navLinkClasses}>
              Careers
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <ThemeToggle dark={dark} onClick={toggleTheme} />

            <Link href="/contact" className={neumorphicButtonClasses}>
              <span>Get a free consultation</span>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 transition-colors group-hover:bg-white/25 dark:bg-black/10 dark:group-hover:bg-black/15">
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>
          </div>

          {/* Mobile / Tablet Actions */}
          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle dark={dark} onClick={toggleTheme} />

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              aria-expanded={open}
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-slate-950/50 backdrop-blur-sm xl:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 240,
              }}
              className="ml-auto flex h-full w-[min(90%,420px)] flex-col border-l border-white/20 bg-[#f8f9fc] shadow-2xl dark:border-white/10 dark:bg-[#0a0d18]"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-slate-200/80 p-5 dark:border-white/10">
                <Logo />

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                  aria-label="Close navigation"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="flex-1 overflow-y-auto p-5">
                <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                  Navigation
                </p>

                <div className="grid gap-1">
                  <MobileLink
                    href="/about"
                    label="About"
                    onClick={() => setOpen(false)}
                  />

                  <MobileLink
                    href="/services"
                    label="Services"
                    onClick={() => setOpen(false)}
                  />

                  <MobileLink
                    href="/website-development"
                    label="Website Development"
                    onClick={() => setOpen(false)}
                  />

                  <MobileLink
                    href="/digital-marketing"
                    label="Custom"
                    onClick={() => setOpen(false)}
                  />

                  <MobileLink
                    href="/careers"
                    label="Careers"
                    onClick={() => setOpen(false)}
                  />
                </div>

                {/* Zoho Links */}
                <MobileGroup title="Zoho">
                  {zohoLinks.map(([label, href]) => (
                    <MobileLink
                      key={href}
                      href={href}
                      label={label}
                      onClick={() => setOpen(false)}
                    />
                  ))}
                </MobileGroup>

                {/* Salesforce Links */}
                <MobileGroup title="Salesforce">
                  {salesforceLinks.map(([label, href]) => (
                    <MobileLink
                      key={href}
                      href={href}
                      label={label}
                      onClick={() => setOpen(false)}
                    />
                  ))}
                </MobileGroup>
              </div>

              {/* Drawer Footer CTA */}
              <div className="border-t border-slate-200/80 p-5 dark:border-white/10">
                <div className="mb-4 flex items-center gap-3 rounded-xl bg-blue-50 p-4 dark:bg-white/[0.04]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-[#a3ff12]/10 dark:text-[#a3ff12]">
                    <ArrowUpRight size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Have a project in mind?
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Let&apos;s discuss your next idea.
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={`${neumorphicButtonClasses} w-full`}
                >
                  <span>Get a free consultation</span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 dark:bg-black/10">
                    <ArrowUpRight size={19} />
                  </span>
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* Theme Toggle */
function ThemeToggle({
  dark,
  onClick,
}: {
  dark: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-600 transition duration-200 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/10"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {!dark ? <Moon size={19} /> : <Sun size={19} />}
    </button>
  );
}

/* Desktop Mega Menu */
function MegaMenu({
  title,
  description,
  links,
}: {
  title: string;
  description: string;
  links: string[][];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="absolute left-1/2 top-[calc(100%+22px)] z-50 w-[310px] -translate-x-1/2 rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-[0_24px_70px_rgba(15,23,42,0.14)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#141827]/95 dark:shadow-black/40"
    >
      <div className="rounded-xl bg-slate-50 px-4 py-4 dark:bg-white/[0.04]">
        <p className="text-sm font-bold text-slate-900 dark:text-white">
          {title}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>

      <div className="mt-2 grid gap-1">
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-blue-50 hover:text-[#16068f] dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12]"
          >
            {label}

            <ArrowUpRight
              size={15}
              className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            />
          </Link>
        ))}
      </div>
    </motion.div>
  );
}

/* Mobile Section Heading */
function MobileGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-7">
      <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
        {title}
      </p>

      <div className="grid gap-1">{children}</div>
    </div>
  );
}

/* Mobile Navigation Link */
function MobileLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group flex items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold text-slate-700 transition-colors duration-200 hover:bg-blue-50 hover:text-[#16068f] dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12]"
    >
      {label}

      <ArrowUpRight
        size={16}
        className="text-slate-400 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
      />
    </Link>
  );
}
