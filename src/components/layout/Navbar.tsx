"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Calculator,
  ChevronDown,
  Code2,
  Headphones,
  Layers,
  Mail,
  Megaphone,
  Menu,
  Moon,
  Phone,
  Sun,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { Logo } from "./Logo";

/* ---------------- Config ---------------- */
// Set to `null` to remove the announcement pill above the navbar.
const ANNOUNCEMENT: { text: string; cta: string; href: string } | null = {
  text: "Free Zoho & Salesforce consultation this month",
  cta: "Book now",
  href: "/contact",
};

/* ---------------- Data ---------------- */
type MenuLink = {
  label: string;
  href: string;
  desc: string;
  icon: LucideIcon;
};

type Menu = {
  title: string;
  description: string;
  links: MenuLink[];
  feature: { title: string; text: string; cta: string; href: string };
};

const zohoLinks: MenuLink[] = [
  {
    label: "Zoho One",
    href: "/zoho/zoho-one",
    desc: "One suite for every team",
    icon: Layers,
  },
  {
    label: "Zoho CRM",
    href: "/zoho/zoho-crm",
    desc: "Pipelines that keep moving",
    icon: Users,
  },
  {
    label: "Zoho Creator",
    href: "/zoho/zoho-creator",
    desc: "Custom low-code apps",
    icon: Code2,
  },
  {
    label: "Zoho Analytics",
    href: "/zoho/zoho-analytics",
    desc: "Dashboards and reports",
    icon: BarChart3,
  },
  {
    label: "Zoho Books",
    href: "/zoho/zoho-books",
    desc: "Accounting made simple",
    icon: Calculator,
  },
];

const salesforceLinks: MenuLink[] = [
  {
    label: "Sales Cloud",
    href: "/salesforce/sales-cloud",
    desc: "Forecasts and automation",
    icon: TrendingUp,
  },
  {
    label: "Service Cloud",
    href: "/salesforce/service-cloud",
    desc: "Connected customer support",
    icon: Headphones,
  },
  {
    label: "Marketing Cloud",
    href: "/salesforce/marketing-cloud",
    desc: "Journeys and campaigns",
    icon: Megaphone,
  },
];

type NavEntry =
  | { id: string; label: string; href: string; hiring?: boolean }
  | { id: string; label: string; menu: Menu };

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
      feature: {
        title: "Not sure where to start?",
        text: "Tell us how your team works and we will map the right Zoho apps.",
        cta: "Book a consultation",
        href: "/contact",
      },
    },
  },
  {
    id: "salesforce",
    label: "Salesforce",
    menu: {
      title: "Salesforce cloud",
      description: "Solutions built around your business",
      links: salesforceLinks,
      feature: {
        title: "Plan your Salesforce rollout",
        text: "From admin setup to custom builds, we will scope it with you.",
        cta: "Talk to an expert",
        href: "/contact",
      },
    },
  },
  { id: "web", label: "Web Dev", href: "/website-development" },
  { id: "custom", label: "Custom Dev", href: "/custom-development" },
  { id: "careers", label: "Careers", href: "/careers", hiring: true },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const ctaClasses =
  "group inline-flex h-12 items-center justify-between gap-3 rounded-full bg-[#3F56F1] py-1 pl-6 pr-1 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#3347d1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:bg-[#a3ff12] dark:text-slate-950 dark:hover:bg-[#b7ff45] dark:focus-visible:outline-[#a3ff12]";

const ctaIconClasses =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45 dark:bg-black/10";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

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
  const [hidden, setHidden] = useState(false);
  const [announceDismissed, setAnnounceDismissed] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { resolvedTheme, setTheme } = useTheme();

  const isClient = useIsClient();
  const themeReady = isClient && resolvedTheme !== undefined;
  const dark = themeReady && resolvedTheme === "dark";

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  /* Smart header: hide when scrolling down, return when scrolling up */
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (y < 120 || y < prev - 4) setHidden(false);
    else if (y > prev + 4 && y > 240) setHidden(true);
  });

  const shouldHide = hidden && !reduce && !open && mega === null;
  const showAnnouncement = !!ANNOUNCEMENT && !announceDismissed && !scrolled;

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
      : entry.menu.links.some((l) => pathname.startsWith(l.href));

  const toggleTheme = () => setTheme(dark ? "light" : "dark");

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -24, opacity: 0 }}
        animate={{ y: shouldHide ? "-130%" : 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        onFocusCapture={() => setHidden(false)}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        {/* Announcement pill (collapses once the page scrolls) */}
        <AnimatePresence initial={false}>
          {showAnnouncement && ANNOUNCEMENT && (
            <Announcement
              {...ANNOUNCEMENT}
              onDismiss={() => setAnnounceDismissed(true)}
            />
          )}
        </AnimatePresence>

        <div
          className={`relative mx-auto flex max-w-[1400px] items-center justify-between gap-4 rounded-full border px-3 backdrop-blur-2xl transition-all duration-500 ease-out sm:px-4 ${
            scrolled
              ? "h-16 border-slate-200/80 bg-white/90 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.18)] dark:border-white/[0.08] dark:bg-[#0c1022]/90 dark:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.7)]"
              : "h-[72px] border-slate-200/60 bg-white/95 shadow-[0_4px_24px_-16px_rgba(15,23,42,0.12)] dark:border-white/[0.06] dark:bg-[#0c1022]/80 dark:shadow-[0_4px_24px_-16px_rgba(0,0,0,0.5)]"
          }`}
        >
          {/* Decorative layer, clipped to the pill only so the mega menu can overflow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
          >
            <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/20" />
            <span className="absolute -left-16 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-[#3F56F1]/10 blur-3xl dark:bg-[#a3ff12]/[0.08]" />
            {/* Scroll progress hairline */}
            {/* <motion.span
              style={{ scaleX: progress }}
              className="absolute inset-x-10 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#3F56F1] to-[#a3ff12]"
            /> */}
          </span>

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
                  ? "text-[#3F56F1] dark:text-[#a3ff12]"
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
                      onClick={(e) => {
                        e.preventDefault();
                        setMega(menuOpen ? null : entry.id);
                      }}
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
                      {entry.hiring && (
                        <span className="relative ml-1 flex size-2" title="We're hiring">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#a3ff12] opacity-75 motion-reduce:hidden" />
                          <span className="relative inline-flex size-2 rounded-full bg-[#a3ff12]" />
                          <span className="sr-only">We&apos;re hiring</span>
                        </span>
                      )}
                    </Link>
                  )}

                  {/* Active dot */}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#3F56F1] dark:bg-[#a3ff12]"
                    />
                  )}

                  {/* Mega menu */}
                  <AnimatePresence>
                    {isMenu && menuOpen && (
                      <MegaMenu
                        key={entry.id}
                        {...entry.menu}
                        onNavigate={() => setMega(null)}
                      />
                    )}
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
              className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#3F56F1] text-white transition-colors hover:bg-[#3347d1] dark:bg-[#a3ff12] dark:text-slate-950 dark:hover:bg-[#b7ff45] ${focusRing}`}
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
                {NAV.map((entry, i) =>
                  "href" in entry ? (
                    <DrawerLink
                      key={entry.id}
                      index={i + 1}
                      href={entry.href}
                      label={entry.label}
                      hiring={entry.hiring}
                      active={isActive(entry)}
                      close={() => setOpen(false)}
                    />
                  ) : (
                    <DrawerAccordion
                      key={entry.id}
                      index={i + 1}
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

                {/* Quick contact chips */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {siteConfig.email && (
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className={`flex items-center justify-center gap-2 rounded-full border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.06] ${focusRing}`}
                    >
                      <Mail size={14} className="text-[#3F56F1] dark:text-[#a3ff12]" />
                      Email us
                    </a>
                  )}
                  {siteConfig.phoneIndia && (
                    <a
                      href={`tel:${siteConfig.phoneIndia}`}
                      className={`flex items-center justify-center gap-2 rounded-full border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.06] ${focusRing}`}
                    >
                      <Phone size={14} className="text-[#3F56F1] dark:text-[#a3ff12]" />
                      Call us
                    </a>
                  )}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* =====================================================
   ANNOUNCEMENT PILL
   ===================================================== */
function Announcement({
  text,
  cta,
  href,
  onDismiss,
}: {
  text: string;
  cta: string;
  href: string;
  onDismiss: () => void;
}) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="overflow-hidden"
    >
      <div className="mx-auto mb-2 flex w-fit max-w-full items-center gap-3 rounded-full bg-[#0b1220] py-1.5 pl-4 pr-1.5 text-xs font-medium text-white shadow-lg shadow-slate-900/20">
        <span className="relative flex size-2 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#a3ff12] opacity-75 motion-reduce:hidden" />
          <span className="relative inline-flex size-2 rounded-full bg-[#a3ff12]" />
        </span>
        <span className="truncate">{text}</span>
        <Link
          href={href}
          className={`group hidden shrink-0 items-center gap-1 rounded-full bg-[#a3ff12] px-3 py-1 font-bold text-slate-950 transition-colors hover:bg-[#b7ff45] sm:inline-flex ${focusRing}`}
        >
          {cta}
          <ArrowUpRight
            size={12}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss announcement"
          className={`grid size-6 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white ${focusRing}`}
        >
          <X size={13} />
        </button>
      </div>
    </motion.div>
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
   MEGA MENU (links with icons + featured card)
   ===================================================== */
function MegaMenu({
  title,
  description,
  links,
  feature,
  onNavigate,
}: Menu & { onNavigate?: () => void }) {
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
      <div className="grid w-[min(620px,90vw)] grid-cols-[1.4fr_1fr] gap-2 rounded-[2rem] border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#141827] dark:shadow-black/40">
        {/* Links */}
        <div className="p-2">
          <div className="px-3 pb-2 pt-2">
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {title}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {description}
            </p>
          </div>

          <motion.ul
            variants={reduce ? undefined : list}
            initial="hidden"
            animate="show"
            className="grid gap-0.5"
          >
            {links.map((l) => (
              <motion.li key={l.href} variants={reduce ? undefined : rise}>
                <Link
                  href={l.href}
                  onClick={onNavigate}
                  className={`group flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-slate-100 dark:hover:bg-white/[0.06] ${focusRing}`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#3F56F1]/10 text-[#3F56F1] transition-colors duration-300 group-hover:bg-[#3F56F1] group-hover:text-white dark:bg-[#a3ff12]/10 dark:text-[#a3ff12] dark:group-hover:bg-[#a3ff12] dark:group-hover:text-slate-950">
                    <l.icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                      {l.label}
                    </span>
                    <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                      {l.desc}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-slate-400 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Featured card */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#0b1220] p-6 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-[#3F56F1]/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -left-8 size-32 rounded-full bg-[#a3ff12]/15 blur-3xl"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-[#a3ff12]">
              <BadgeCheck size={14} />
              Certified partner
            </span>
            <p className="mt-5 text-lg font-bold leading-snug tracking-tight">
              {feature.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {feature.text}
            </p>
          </div>

          <Link
            href={feature.href}
            onClick={onNavigate}
            className={`group/cta relative mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#a3ff12] pl-5 pr-1 text-sm font-bold text-slate-950 transition-colors hover:bg-[#b7ff45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3ff12]`}
          >
            {feature.cta}
            <span className="grid size-9 place-items-center rounded-full bg-slate-950 text-white transition-transform duration-300 group-hover/cta:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

/* =====================================================
   DRAWER PIECES
   ===================================================== */
function DrawerLink({
  index,
  href,
  label,
  active,
  hiring,
  close,
}: {
  index: number;
  href: string;
  label: string;
  active?: boolean;
  hiring?: boolean;
  close: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div variants={reduce ? undefined : rise}>
      <Link
        href={href}
        onClick={close}
        aria-current={active ? "page" : undefined}
        className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 text-[17px] font-semibold transition-colors ${focusRing} ${
          active
            ? "bg-[#3F56F1]/10 text-[#3F56F1] dark:bg-white/[0.07] dark:text-[#a3ff12]"
            : "text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
        }`}
      >
        <span className="w-5 text-xs font-bold tabular-nums text-slate-400">
          {String(index).padStart(2, "0")}
        </span>
        <span className="flex flex-1 items-center gap-2">
          {label}
          {hiring && (
            <span className="rounded-full bg-[#a3ff12] px-2 py-0.5 text-[10px] font-bold text-slate-950">
              Hiring
            </span>
          )}
        </span>
        <ArrowUpRight size={17} className="text-slate-400" />
      </Link>
    </motion.div>
  );
}

function DrawerAccordion({
  index,
  label,
  links,
  active,
  close,
}: {
  index: number;
  label: string;
  links: MenuLink[];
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
        className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left text-[17px] font-semibold transition-colors ${focusRing} ${
          active || expanded
            ? "text-[#3F56F1] dark:text-[#a3ff12]"
            : "text-slate-800 dark:text-slate-200"
        } hover:bg-slate-100 dark:hover:bg-white/[0.06]`}
      >
        <span className="w-5 text-xs font-bold tabular-nums text-slate-400">
          {String(index).padStart(2, "0")}
        </span>
        <span className="flex-1">{label}</span>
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
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#3F56F1] dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12] ${focusRing}`}
                  >
                    <l.icon size={16} className="shrink-0" />
                    {l.label}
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