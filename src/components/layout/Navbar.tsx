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
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between rounded-full border border-black/[0.06] bg-white/70 px-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-colors duration-500 dark:border-white/[0.08] dark:bg-[#0a0a0f]/70 dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] sm:px-8">
          <Logo />
          
          <nav
            ref={navRef}
            className="hidden items-center gap-8 lg:flex"
            aria-label="Main navigation"
          >
            <Link href="/about" className="nav-link text-[14px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]">
              About
            </Link>
            <div className="relative" onMouseEnter={() => setMega("zoho")}>
              <button
                type="button"
                onClick={() => setMega(mega === "zoho" ? null : "zoho")}
                className="nav-link inline-flex items-center gap-1.5 text-[14px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]"
                aria-expanded={mega === "zoho"}
              >
                Zoho <ChevronDown size={14} className={`transition-transform duration-300 ${mega === "zoho" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {mega === "zoho" && (
                  <MegaMenu title="Zoho ecosystem" links={zohoLinks} />
                )}
              </AnimatePresence>
            </div>
            <div className="relative" onMouseEnter={() => setMega("salesforce")}>
              <button
                type="button"
                onClick={() => setMega(mega === "salesforce" ? null : "salesforce")}
                className="nav-link inline-flex items-center gap-1.5 text-[14px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]"
                aria-expanded={mega === "salesforce"}
              >
                Salesforce <ChevronDown size={14} className={`transition-transform duration-300 ${mega === "salesforce" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {mega === "salesforce" && (
                  <MegaMenu title="Salesforce cloud" links={salesforceLinks} />
                )}
              </AnimatePresence>
            </div>
            <Link href="/website-development" className="nav-link text-[14px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]">
              Web Dev
            </Link>
            <Link href="/digital-marketing" className="nav-link text-[14px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]">
              Marketing
            </Link>
            <Link href="/careers" className="nav-link text-[14px] font-semibold text-neutral-600 transition hover:text-[#16068f] dark:text-neutral-300 dark:hover:text-[#a3ff12]">
              Careers
            </Link>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <ThemeToggle dark={dark} onClick={toggleTheme} />
            <Link
              href="/contact"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1a1a1a] px-6 text-[14px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#16068f] dark:bg-[#a3ff12] dark:text-[#1a1a1a] dark:hover:bg-white"
            >
              Get a free consultation 
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            className="rounded-full p-2 text-neutral-700 transition hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
          >
            <Menu />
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
              className="ml-auto flex h-full w-[min(90%,400px)] flex-col bg-[#f7f6f2] shadow-2xl transition-colors dark:bg-[#0a0a0f]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-black/[0.06] p-6 dark:border-white/[0.08]">
                <Logo />
                <div className="flex items-center gap-2">
                  <ThemeToggle dark={dark} onClick={toggleTheme} />
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-full p-2 text-neutral-700 transition hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-white/10"
                    aria-label="Close navigation"
                  >
                    <X />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid gap-1">
                  <MobileLink href="/about" label="About" onClick={() => setOpen(false)} />
                  
                  <p className="px-3 pb-2 pt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                    Zoho
                  </p>
                  {zohoLinks.map(([label, href]) => (
                    <MobileLink key={href} href={href} label={label} onClick={() => setOpen(false)} />
                  ))}

                  <p className="px-3 pb-2 pt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                    Salesforce
                  </p>
                  {salesforceLinks.map(([label, href]) => (
                    <MobileLink key={href} href={href} label={label} onClick={() => setOpen(false)} />
                  ))}

                  <p className="px-3 pb-2 pt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                    Services
                  </p>
                  <MobileLink href="/website-development" label="Website development" onClick={() => setOpen(false)} />
                  <MobileLink href="/digital-marketing" label="Digital marketing" onClick={() => setOpen(false)} />
                  <MobileLink href="/careers" label="Careers" onClick={() => setOpen(false)} />
                </div>
              </div>

              <div className="border-t border-black/[0.06] p-6 dark:border-white/[0.08]">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-[#1a1a1a] text-[15px] font-semibold text-white transition hover:bg-[#16068f] dark:bg-[#a3ff12] dark:text-[#1a1a1a] dark:hover:bg-white"
                >
                  Get a free consultation <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ThemeToggle({ dark, onClick }: { dark: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.06] bg-white text-neutral-600 transition hover:bg-neutral-100 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-neutral-300 dark:hover:bg-white/10"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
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
      className="absolute left-1/2 top-10 w-64 -translate-x-1/2 rounded-[20px] border border-black/[0.06] bg-white/90 p-3 shadow-2xl shadow-black/5 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#141420]/90 dark:shadow-black/40"
    >
      <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
        {title}
      </p>
      {links.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          className="block rounded-xl px-3 py-2.5 text-[14px] font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-[#16068f] dark:text-neutral-300 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12]"
        >
          {label}
        </Link>
      ))}
    </motion.div>
  );
}

function MobileLink({ href, label, onClick }: { href: string; label: string; onClick: () => void; }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="rounded-xl px-3 py-3 text-[15px] font-semibold text-neutral-700 transition hover:bg-neutral-200/50 hover:text-[#16068f] dark:text-neutral-300 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12]"
    >
      {label}
    </Link>
  );
}