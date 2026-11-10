"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { Logo } from "./Logo";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
  type Variants,
} from "framer-motion";

/* ---------------- Data ---------------- */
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

type NavEntry =
  | { id: string; label: string; href: string }
  | {
      id: string;
      label: string;
      menu: { title: string; description: string; links: string[][] };
    };

const NAV: NavEntry[] = [
  { id: "about", label: "About", href: "/about" },
  { id: "services", label: "Services", href: "/services" },
  {
    id: "zoho",
    label: "Zoho",
    menu: {
      title: "Zoho ecosystem",
      description: "Connected business solutions",
      links: zohoLinks,
    },
  },
  {
    id: "salesforce",
    label: "Salesforce",
    menu: {
      title: "Salesforce cloud",
      description: "Solutions built around your business",
      links: salesforceLinks,
    },
  },
  { id: "web", label: "Web Dev", href: "/website-development" },
  { id: "custom", label: "Custom", href: "/digital-marketing" },
  { id: "careers", label: "Careers", href: "/careers" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const ctaClasses =
  "group inline-flex h-12 items-center justify-between gap-3 rounded-full bg-blue-700 py-1 pl-6 pr-1 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:bg-[#a3ff12] dark:text-slate-950 dark:hover:bg-[#b7ff45] dark:focus-visible:outline-[#a3ff12]";

const ctaIconClasses =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45 dark:bg-black/10";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:focus-visible:outline-[#a3ff12]";

/* ---------------- Hooks ---------------- */
const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

/* ---------------- Shared variants ---------------- */
const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

/* =====================================================
   NAVBAR
   ===================================================== */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { resolvedTheme, setTheme } = useTheme();

  const isClient = useIsClient();
  const themeReady = isClient && resolvedTheme !== undefined;
  const dark = themeReady && resolvedTheme === "dark";

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  /* Close menus on route change — render-time state adjustment
     (no setState-in-effect cascade). */
  const [stateRoute, setStateRoute] = useState(pathname);
  if (stateRoute !== pathname) {
    setStateRoute(pathname);
    setOpen(false);
    setMega(null);
  }

  /* Outside click + Escape */
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMega(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(null);
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  /* Lock body scroll while drawer is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (entry: NavEntry) =>
    "href" in entry
      ? pathname === entry.href || pathname.startsWith(entry.href + "/")
      : entry.menu.links.some(([, h]) => pathname.startsWith(h));

  const toggleTheme = () => setTheme(dark ? "light" : "dark");

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <div
          className={`relative mx-auto flex max-w-[1400px] items-center justify-between gap-4 overflow-hidden rounded-full border px-3 backdrop-blur-2xl transition-all duration-500 ease-out sm:px-4 ${
            scrolled
              ? "h-16 border-slate-200/80 bg-white/90 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.18)] dark:border-white/[0.08] dark:bg-[#0c1022]/90 dark:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.7)]"
              : "h-[72px] border-slate-200/60 bg-white shadow-[0_4px_24px_-16px_rgba(15,23,42,0.12)] dark:border-white/[0.06] dark:bg-[#0c1022]/40 dark:shadow-[0_4px_24px_-16px_rgba(0,0,0,0.5)]"
          }`}
        >

          <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/20"
  />

  {/* Subtle brand glow behind the pill */}
  <span
    aria-hidden="true"
    className="pointer-events-none absolute -left-16 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-[#a3ff12]/[0.08]"
  />
          {/* Logo */}
          <div className="shrink-0 pl-2 sm:pl-3">
            <Logo />
          </div>

          {/* Desktop navigation */}
          <nav
            ref={navRef}
            aria-label="Main navigation"
            className="hidden items-center xl:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV.map((entry) => {
              const active = isActive(entry);
              const isMenu = "menu" in entry;
              const menuOpen = mega === entry.id;

              const itemClasses = `relative z-10 inline-flex items-center gap-1 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors duration-200 ${focusRing} ${
                active || menuOpen
                  ? "text-blue-700 dark:text-[#a3ff12]"
                  : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              }`;

              return (
                <div
                  key={entry.id}
                  className="relative"
                  onMouseEnter={() => {
                    setHovered(entry.id);
                    if (isMenu) setMega(entry.id);
                    else setMega(null);
                  }}
                  onMouseLeave={() => {
                    if (isMenu) setMega((c) => (c === entry.id ? null : c));
                  }}
                >
                  {/* Sliding hover pill */}
                  {hovered === entry.id && (
                    <motion.span
                      layoutId="nav-hover"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-slate-100 dark:bg-white/[0.07]"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                    />
                  )}

                  {isMenu ? (
                    <button
                      type="button"
                      className={itemClasses}
                      aria-expanded={menuOpen}
                      aria-haspopup="true"
                      onClick={() => setMega(menuOpen ? null : entry.id)}
                    >
                      {entry.label}
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-300 ${menuOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={entry.href}
                      className={itemClasses}
                      aria-current={active ? "page" : undefined}
                      onClick={() => {
                        setMega(null);
                        setHovered(null);
                      }}
                    >
                      {entry.label}
                    </Link>
                  )}

                  {/* Active dot */}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue-700 dark:bg-[#a3ff12]"
                    />
                  )}

                  {/* Mega menu — sits inside the wrapper so there is no hover gap */}
                  <AnimatePresence>
                    {isMenu && menuOpen && <MegaMenu {...entry.menu} />}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <ThemeToggle dark={dark} ready={themeReady} onClick={toggleTheme} />
            <Link href="/contact" className={ctaClasses}>
              <span>Get a free consultation</span>
              <span className={ctaIconClasses}>
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </div>

          {/* Mobile / tablet actions */}
          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle dark={dark} ready={themeReady} onClick={toggleTheme} />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              aria-expanded={open}
              className={`flex h-11 w-11 items-center justify-center rounded-full bg-blue-700 text-white transition-colors hover:bg-blue-800 dark:bg-[#a3ff12] dark:text-slate-950 dark:hover:bg-[#b7ff45] ${focusRing}`}
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* ---------------- Mobile drawer ---------------- */}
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
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="ml-auto flex h-full w-[min(92%,420px)] flex-col bg-white shadow-2xl dark:bg-[#0a0d18]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-5">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation"
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 ${focusRing}`}
                >
                  <X size={20} />
                </button>
              </div>

              <motion.nav
                variants={reduce ? undefined : list}
                initial="hidden"
                animate="show"
                className="flex-1 overflow-y-auto px-5 pb-5"
                aria-label="Mobile navigation"
              >
                {NAV.map((entry) =>
                  "href" in entry ? (
                    <DrawerLink
                      key={entry.id}
                      href={entry.href}
                      label={entry.label}
                      active={isActive(entry)}
                      close={() => setOpen(false)}
                    />
                  ) : (
                    <DrawerAccordion
                      key={entry.id}
                      label={entry.label}
                      links={entry.menu.links}
                      active={isActive(entry)}
                      close={() => setOpen(false)}
                    />
                  ),
                )}
              </motion.nav>

              <div className="border-t border-slate-200 p-5 dark:border-white/10">
                <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
                  Have a project in mind? Let&apos;s talk about it.
                </p>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={`${ctaClasses} w-full`}
                >
                  <span>Get a free consultation</span>
                  <span className={ctaIconClasses}>
                    <ArrowUpRight size={18} />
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

/* =====================================================
   THEME TOGGLE
   ===================================================== */
function ThemeToggle({
  dark,
  ready,
  onClick,
}: {
  dark: boolean;
  ready: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 ${focusRing}`}
    >
      {!ready ? (
        <span className="h-[18px] w-[18px]" aria-hidden />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={dark ? "sun" : "moon"}
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="flex"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </motion.span>
        </AnimatePresence>
      )}
    </button>
  );
}

/* =====================================================
   MEGA MENU
   ===================================================== */
function MegaMenu({
  title,
  description,
  links,
}: {
  title: string;
  description: string;
  links: string[][];
}) {
  const reduce = useReducedMotion();
  return (
    // pt-4 is an invisible hover bridge between the trigger and the panel
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
      transition={{ duration: 0.2, ease: EASE }}
      className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
    >
      <div className="w-[320px] rounded-3xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#141827] dark:shadow-black/40">
        <div className="rounded-2xl bg-blue-50 px-4 py-4 dark:bg-white/[0.05]">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {description}
          </p>
        </div>

        <motion.ul
          variants={reduce ? undefined : list}
          initial="hidden"
          animate="show"
          className="mt-1 grid gap-0.5 p-1"
        >
          {links.map(([label, href]) => (
            <motion.li key={href} variants={reduce ? undefined : rise}>
              <Link
                href={href}
                className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-white/[0.07] dark:hover:text-[#a3ff12] ${focusRing}`}
              >
                {label}
                <ArrowUpRight
                  size={15}
                  className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  );
}

/* =====================================================
   DRAWER PIECES
   ===================================================== */
function DrawerLink({
  href,
  label,
  active,
  close,
}: {
  href: string;
  label: string;
  active?: boolean;
  close: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div variants={reduce ? undefined : rise}>
      <Link
        href={href}
        onClick={close}
        aria-current={active ? "page" : undefined}
        className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-semibold transition-colors ${focusRing} ${
          active
            ? "bg-blue-50 text-blue-700 dark:bg-white/[0.07] dark:text-[#a3ff12]"
            : "text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
        }`}
      >
        {label}
        <ArrowUpRight size={17} className="text-slate-400" />
      </Link>
    </motion.div>
  );
}

function DrawerAccordion({
  label,
  links,
  active,
  close,
}: {
  label: string;
  links: string[][];
  active?: boolean;
  close: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.div variants={reduce ? undefined : rise}>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-semibold transition-colors ${focusRing} ${
          active || expanded
            ? "text-blue-700 dark:text-[#a3ff12]"
            : "text-slate-800 dark:text-slate-200"
        } hover:bg-slate-100 dark:hover:bg-white/[0.06]`}
      >
        {label}
        <ChevronDown
          size={18}
          className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <ul className="ml-6 border-l border-slate-200 py-1 pl-3 dark:border-white/10">
              {links.map(([l, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    className={`block rounded-xl px-3 py-2.5 text-[15px] font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-blue-700 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12] ${focusRing}`}
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
