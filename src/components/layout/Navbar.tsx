"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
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

// Reusable Button Classes to keep code clean
const neumorphicButtonClasses =
  "group inline-flex h-[56px] items-center justify-between gap-4 rounded-full border border-black/10 bg-[#111b4b] px-2 pl-7 text-[15px] font-semibold text-white shadow-[0_5px_0px_rgba(0,0,0,0.2),0_10px_15px_rgba(0,0,0,0.15),inset_0_2px_5px_rgba(255,255,255,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_8px_0px_rgba(0,0,0,0.15),0_14px_20px_rgba(0,0,0,0.2)] active:translate-y-0 dark:border-white/90 dark:bg-[#f4f4f5] dark:text-[#73737d] dark:shadow-[0_5px_0px_rgba(0,0,0,0.06),0_10px_15px_rgba(0,0,0,0.09),inset_0_2px_5px_rgba(255,255,255,0.95)]";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<"zoho" | "salesforce" | null>(null);
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => window.cancelAnimationFrame(frame);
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

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  const dark = mounted && resolvedTheme === "dark";

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6 lg:px-8">
        <div
          className="mx-auto flex h-[88px] max-w-7xl items-center justify-between rounded-full px-6 sm:px-10
    /* Light Mode Neumorphic */
    border border-white/60 bg-[#f7f6f2]/80 backdrop-blur-xl
    shadow-[0_8px_24px_rgba(0,0,0,0.06),inset_0_2px_4px_rgba(255,255,255,1)]
    
    /* Dark Mode Neumorphic */
    dark:border-white/[0.05] dark:bg-[#080b16]/80 
    dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.05)]
    
    /* Global Transitions */
    transition-all duration-500"
        >
          <Logo />

          <nav
            ref={navRef}
            className={` hidden items-center gap-10 lg:flex `}
            aria-label="Main navigation"
          >
            <Link
              href="/about"
              className="nav-link text-[15px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]"
            >
              About
            </Link>
            <div className="relative" onMouseEnter={() => setMega("zoho")}>
              <button
                type="button"
                onClick={() => setMega(mega === "zoho" ? null : "zoho")}
                className="nav-link inline-flex items-center gap-1.5 text-[15px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]"
                aria-expanded={mega === "zoho"}
              >
                Zoho{" "}
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${mega === "zoho" ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {mega === "zoho" && (
                  <MegaMenu title="Zoho ecosystem" links={zohoLinks} />
                )}
              </AnimatePresence>
            </div>
            <div
              className="relative"
              onMouseEnter={() => setMega("salesforce")}
            >
              <button
                type="button"
                onClick={() =>
                  setMega(mega === "salesforce" ? null : "salesforce")
                }
                className="nav-link inline-flex items-center gap-1.5 text-[15px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]"
                aria-expanded={mega === "salesforce"}
              >
                Salesforce{" "}
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${mega === "salesforce" ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {mega === "salesforce" && (
                  <MegaMenu title="Salesforce cloud" links={salesforceLinks} />
                )}
              </AnimatePresence>
            </div>
            <Link
              href="/website-development"
              className="nav-link text-[15px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]"
            >
              Web Dev
            </Link>
            <Link
              href="/digital-marketing"
              className="nav-link text-[15px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]"
            >
              Custom
            </Link>
            <Link
              href="/careers"
              className="nav-link text-[15px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]"
            >
              Careers
            </Link>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <ThemeToggle dark={dark} onClick={toggleTheme} />

            {/* UPDATED NEUMORPHIC BUTTON */}
            <Link href="/contact" className={neumorphicButtonClasses}>
              <span>Get a free consultation</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20 dark:bg-black/5 dark:group-hover:bg-black/10">
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </Link>
          </div>

          <button
            className="rounded-full p-2.5 text-neutral-700 transition hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-slate-950/40 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="ml-auto flex h-full w-[min(90%,420px)] flex-col bg-[#f7f6f2] shadow-2xl transition-colors dark:bg-[#0a0a0f]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-black/[0.06] p-6 dark:border-white/[0.08]">
                <Logo />
                <div className="flex items-center gap-2">
                  <ThemeToggle dark={dark} onClick={toggleTheme} />
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-full p-2.5 text-neutral-700 transition hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-white/10"
                    aria-label="Close navigation"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid gap-1.5">
                  <MobileLink
                    href="/about"
                    label="About"
                    onClick={() => setOpen(false)}
                  />

                  <p className="px-3 pb-2 pt-6 text-[12px] font-bold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                    Zoho
                  </p>
                  {zohoLinks.map(([label, href]) => (
                    <MobileLink
                      key={href}
                      href={href}
                      label={label}
                      onClick={() => setOpen(false)}
                    />
                  ))}

                  <p className="px-3 pb-2 pt-6 text-[12px] font-bold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                    Salesforce
                  </p>
                  {salesforceLinks.map(([label, href]) => (
                    <MobileLink
                      key={href}
                      href={href}
                      label={label}
                      onClick={() => setOpen(false)}
                    />
                  ))}

                  <p className="px-3 pb-2 pt-6 text-[12px] font-bold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                    Services
                  </p>
                  <MobileLink
                    href="/website-development"
                    label="Website development"
                    onClick={() => setOpen(false)}
                  />
                  <MobileLink
                    href="/digital-marketing"
                    label="Digital marketing"
                    onClick={() => setOpen(false)}
                  />
                  <MobileLink
                    href="/careers"
                    label="Careers"
                    onClick={() => setOpen(false)}
                  />
                </div>
              </div>

              <div className="border-t border-black/[0.06] p-6 dark:border-white/[0.08]">
                {/* Mobile version of the Neumorphic Button */}
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={`${neumorphicButtonClasses} w-full max-w-full`}
                >
                  <span>Get a free consultation</span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 dark:bg-black/5">
                    <ArrowUpRight size={18} />
                  </div>
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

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
      className="flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.06] bg-white text-neutral-600 transition hover:bg-neutral-100 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-neutral-300 dark:hover:bg-white/10"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

function MegaMenu({ title, links }: { title: string; links: string[][] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="absolute left-1/2 top-12 w-72 -translate-x-1/2 rounded-[22px] border border-black/[0.06] bg-white/90 p-4 shadow-2xl shadow-black/5 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#141420]/90 dark:shadow-black/40"
    >
      <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
        {title}
      </p>
      {links.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          className="block rounded-xl px-3 py-3 text-[15px] font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-[#16068f] dark:text-neutral-300 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12]"
        >
          {label}
        </Link>
      ))}
    </motion.div>
  );
}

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
      className="rounded-xl px-3 py-3.5 text-[16px] font-semibold text-neutral-700 transition hover:bg-neutral-200/50 hover:text-[#16068f] dark:text-neutral-300 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12]"
    >
      {label}
    </Link>
  );
}
