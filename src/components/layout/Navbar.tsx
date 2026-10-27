"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { Logo } from "./Logo";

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
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between rounded-2xl border border-white/70 bg-white/80 px-4 shadow-xl shadow-slate-900/5 backdrop-blur-xl sm:px-6">
          <Logo />
          <nav
            ref={navRef}
            className="hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            <Link href="/about" className="nav-link">
              About
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setMega("zoho")}
            >
              <button
                type="button"
                onClick={() => setMega(mega === "zoho" ? null : "zoho")}
                className="nav-link inline-flex items-center gap-1"
                aria-expanded={mega === "zoho"}
                aria-haspopup="menu"
              >
                Zoho <ChevronDown size={14} />
              </button>
              {mega === "zoho" && (
                <MegaMenu title="Zoho ecosystem" links={zohoLinks} />
              )}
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
                className="nav-link inline-flex items-center gap-1"
                aria-expanded={mega === "salesforce"}
                aria-haspopup="menu"
              >
                Salesforce <ChevronDown size={14} />
              </button>
              {mega === "salesforce" && (
                <MegaMenu title="Salesforce cloud" links={salesforceLinks} />
              )}
            </div>
            <Link href="/website-development" className="nav-link">
              Web development
            </Link>
            <Link href="/digital-marketing" className="nav-link">
              Digital marketing
            </Link>
                <Link href="/careers" className="nav-link">
              Careers
            </Link>
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle dark={dark} onClick={toggleTheme} />
            <Link
              href="/contact"
              className="button-primary px-4 py-2.5 text-sm"
            >
              Get a free consultation <ArrowUpRight size={15} />
            </Link>
          </div>
          <button
            className="rounded-xl p-2 text-slate-700 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
          >
            <Menu />
          </button>
        </div>
      </header>
      {open && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/35 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="ml-auto min-h-full w-[min(90%,390px)] bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <div className="flex items-center gap-2">
                <ThemeToggle dark={dark} onClick={toggleTheme} />
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl p-2 text-slate-700"
                  aria-label="Close navigation"
                >
                  <X />
                </button>
              </div>
            </div>
            <div className="mt-12 grid gap-2">
              <MobileLink
                href="/about"
                label="About"
                onClick={() => setOpen(false)}
              />
              <p className="px-3 pb-1 pt-5 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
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
              <p className="px-3 pb-1 pt-5 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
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
              <MobileLink
                href="/website-development"
                label="Website development"
                onClick={() => setOpen(false)}
              />
              <MobileLink
                href="/careers"
                label="Careers"
                onClick={() => setOpen(false)}
              />
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="button-primary mt-6 justify-center"
              >
                Get a free consultation <ArrowUpRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

function ThemeToggle({ dark, onClick }: { dark: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="theme-toggle rounded-xl p-2 text-slate-700 transition hover:bg-slate-100"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

function MegaMenu({ title, links }: { title: string; links: string[][] }) {
  return (
    <div className="absolute left-1/2 top-8 w-64 -translate-x-1/2 rounded-2xl border border-slate-100 bg-white p-3 shadow-2xl shadow-slate-900/10">
      <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
        {title}
      </p>
      {links.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-600"
        >
          {label}
        </Link>
      ))}
    </div>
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
      className="rounded-xl px-3 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50"
    >
      {label}
    </Link>
  );
}
