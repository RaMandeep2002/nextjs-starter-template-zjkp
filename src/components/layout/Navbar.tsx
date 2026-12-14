"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Bot,
  ChevronDown,
  Code2,
  Headphones,
  Layers,
  Mail,
  Megaphone,
  Menu,
  Moon,
  Phone,
  Server,
  Sun,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { telHref } from "@/lib/phone";
import { siteConfig } from "@/data/site-config";
import { btnSecondary, EASE, focusRing } from "@/components/sections/home-ui";
import { Logo } from "./Logo";
import { NavBanner } from "./NavBanner";
import { AppsMark, type IconLike } from "@/components/ui/ServiceMarks";

/* ---------------- Data ---------------- */
type MenuLink = {
  label: string;
  href: string;
  desc: string;
  icon: IconLike;
};

type Menu = {
  title: string;
  description: string;
  links: MenuLink[];
  feature: {
    /** Small line above the title; defaults to "Certified partner" */
    eyebrow?: string;
    title: string;
    text: string;
    cta: string;
    href: string;
  };
};

const zohoLinks: MenuLink[] = [
  // {
  //   label: "All Zoho services",
  //   href: "/zoho",
  //   desc: "Every Zoho app we set up and support",
  //   icon: LayoutGrid,
  // },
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
    label: "Zoho Catalyst",
    href: "/zoho/zoho-catalyst",
    desc: "Serverless apps and backends",
    icon: Server,
  },
];

const salesforceLinks: MenuLink[] = [
  // {
  //   label: "All Salesforce services",
  //   href: "/salesforce",
  //   desc: "Every Salesforce cloud we work with",
  //   icon: LayoutGrid,
  // },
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

const customDevLinks: MenuLink[] = [
  {
    label: "Custom Software Development",
    href: "/custom-development",
    desc: "Apps, portals and APIs",
    icon: AppsMark,
  },
  {
    label: "Business Automation & AI",
    href: "/business-automation",
    desc: "Workflows, AI agents and integrations",
    icon: Bot,
  },
];

/* `also`: other paths that should mark the entry as the current page */
type NavEntry =
  | {
      id: string;
      label: string;
      href: string;
      hiring?: boolean;
      also?: string[];
    }
  | { id: string; label: string; href: string; menu: Menu; also?: string[] };

const NAV: NavEntry[] = [
  { id: "about", label: "About", href: "/about" },
  { id: "services", label: "Services", href: "/services" },
  {
    id: "zoho",
    label: "Zoho",
    href: "/zoho",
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
    href: "/salesforce",
    menu: {
      title: "Salesforce clouds",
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
  { id: "web", label: "Web Development", href: "/website-development" },
  {
    id: "custom",
    label: "Custom Development",
    href: "/custom-development",
    also: ["/business-automation"],
    menu: {
      title: "Custom development",
      description: "Software and automation built around you",
      links: customDevLinks,
      feature: {
        eyebrow: "Built around your process",
        title: "Have a process your tools can't handle?",
        text: "Tell us how the work runs today and we will scope the software or automation to fit.",
        cta: "Discuss a custom solution",
        href: "/contact?service=Custom%20development",
      },
    },
  },
  { id: "projects", label: "Projects", href: "/case-studies" },
  { id: "careers", label: "Careers", href: "/careers", hiring: true },
];

/* Nav-sized primary button: same accent and shape as the page buttons. */
const ctaClasses = `btn-swap inline-flex h-12 shrink-0 items-center whitespace-nowrap justify-center gap-2 rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.98] ${focusRing}`;

/* Round icon button used for the menu button. */
const iconBtn = `grid size-12 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-colors duration-150 hover:bg-raised hover:text-fg ${focusRing}`;

/* ---------------- Shared variants ---------------- */
const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

/* =====================================================
   NAVBAR
   Logo | plain links | one button.
   A band with a hairline fades in behind them once the page scrolls.
   ===================================================== */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 16);
  });

  /* Close menus on route change (render-time state adjustment). */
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
    [entry.href, ...(entry.also ?? [])].some(
      (h) => pathname === h || pathname.startsWith(h + "/"),
    );

  return (
    <>
      {/* Slides up by the banner's height once the page scrolls */}
      <header
        // Pinned during route transitions: only the page content animates
        style={{ viewTransitionName: "site-header" }}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 motion-reduce:transition-none ${
          scrolled ? "-translate-y-(--banner-h)" : ""
        }`}
      >
        <NavBanner hidden={scrolled} />
        {/* Pill bar: same 96px total height as before (12 + 72 + 12) */}
        <div className="px-3 py-3 sm:px-4 lg:px-6">
          <div
            className={`mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-6 rounded-full border pl-5 pr-3 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 sm:pl-6 ${
              scrolled
                ? "border-line bg-canvas/90 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.18)]"
                : "border-line bg-canvas/70"
            }`}
          >
            {/* Logo */}
            <div className="flex min-w-max shrink-0 items-center min-[1440px]:flex-1">
              <Logo size="h-10 sm:h-12" />
            </div>

            {/* Desktop navigation: plain links, current page on a raised step */}
            <nav
              ref={navRef}
              aria-label="Main navigation"
              className="hidden items-center gap-1 max-[1679px]:gap-0 min-[1440px]:flex"
            >
              {NAV.map((entry) => {
                const active = isActive(entry);
                const isMenu = "menu" in entry;
                const menuOpen = mega === entry.id;

                const itemClasses = `inline-flex h-11 items-center gap-1 whitespace-nowrap rounded-full px-4 text-base transition-colors duration-150 max-[1679px]:px-2.5 max-[1679px]:text-[15px] ${focusRing} ${
                  active
                    ? "bg-brand text-white"
                    : menuOpen
                      ? "text-fg"
                      : "text-fg-2 hover:text-fg"
                }`;

                return (
                  <div
                    key={entry.id}
                    className="relative"
                    onMouseEnter={() => setMega(isMenu ? entry.id : null)}
                    onMouseLeave={() => {
                      if (isMenu) setMega((c) => (c === entry.id ? null : c));
                    }}
                  >
                    {isMenu ? (
                      /* Label opens the platform page; chevron toggles the menu */
                      <span className={`${itemClasses} gap-0.5! pr-2!`}>
                        <Link
                          href={entry.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMega(null)}
                          className={`rounded-full ${focusRing}`}
                        >
                          {entry.label}
                        </Link>
                        <button
                          type="button"
                          aria-label={`${menuOpen ? "Hide" : "Show"} ${entry.label} menu`}
                          aria-expanded={menuOpen}
                          aria-haspopup="true"
                          onClick={() => setMega(menuOpen ? null : entry.id)}
                          className={`grid size-6 place-items-center rounded-full ${active ? "hover:bg-white/15" : "hover:bg-raised"} ${focusRing}`}
                        >
                          <ChevronDown
                            size={16}
                            strokeWidth={1.5}
                            className={`transition-transform duration-150 ${active ? "text-white/80" : "text-fg-3"} ${menuOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                      </span>
                    ) : (
                      <Link
                        href={entry.href}
                        className={itemClasses}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMega(null)}
                      >
                        {entry.label}
                        {entry.hiring && (
                          <span
                            className={`ml-1 size-2 rounded-full ${active ? "bg-white" : "bg-brand"}`}
                            title="We're hiring"
                          >
                            <span className="sr-only">We&apos;re hiring</span>
                          </span>
                        )}
                      </Link>
                    )}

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

            {/* Right side: theme toggle, CTA (desktop), menu button (mobile) */}
            <div className="flex shrink-0 items-center justify-end gap-3 min-[1440px]:flex-1">
              <ThemeToggle />

              <Link
                href="/contact"
                className={`group/cta relative inline-flex shrink-0 items-center rounded-full pr-[3.375rem] transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-[3.375rem] hover:pr-0 focus-visible:pl-[3.375rem] focus-visible:pr-0 motion-reduce:transition-none max-[1439px]:hidden ${focusRing}`}
              >
                {/* Text pill */}
                <span className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-brand px-6 text-base font-medium text-white transition-[background-color,transform] duration-150 group-hover/cta:bg-brand-hover group-active/cta:scale-[0.98]">
                  Get a free consultation
                </span>
                {/* Separate arrow circle. On hover it slides from the right end to the
                  left end while the padding carries the text pill right, so the
                  two swap places; the arrow inside swaps too. Width stays the
                  same (3.375rem = 48px circle + 6px gap). */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-[calc(100%-3rem)] grid size-12 place-items-center overflow-hidden rounded-full bg-amber-300 text-neutral-900 transition-[left,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:left-0 group-hover/cta:bg-amber-400 group-focus-visible/cta:left-0 motion-reduce:transition-none"
                >
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.75}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-6 group-hover/cta:-translate-y-6 motion-reduce:transition-none"
                  />
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.75}
                    className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0 group-hover/cta:translate-y-0 motion-reduce:transition-none"
                  />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open navigation"
                aria-expanded={open}
                className={`${iconBtn} min-[1440px]:hidden`}
              >
                <Menu size={20} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ---------------- Mobile drawer ---------------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="fixed inset-0 z-[60] bg-black/40 min-[1440px]:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              initial={reduce ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.3, ease: EASE }}
              className="ml-auto flex h-full w-[min(92%,420px)] flex-col border-l border-line bg-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex h-24 items-center justify-between px-6">
                <Logo size="h-12 sm:h-14" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation"
                  className={iconBtn}
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>

              <motion.nav
                variants={reduce ? undefined : list}
                initial="hidden"
                animate="show"
                className="flex-1 overflow-y-auto px-4 pb-6"
                aria-label="Mobile navigation"
              >
                {NAV.map((entry) =>
                  "menu" in entry ? (
                    <DrawerAccordion
                      key={entry.id}
                      href={entry.href}
                      label={entry.label}
                      links={entry.menu.links}
                      active={isActive(entry)}
                      close={() => setOpen(false)}
                    />
                  ) : (
                    <DrawerLink
                      key={entry.id}
                      href={entry.href}
                      label={entry.label}
                      hiring={entry.hiring}
                      active={isActive(entry)}
                      close={() => setOpen(false)}
                    />
                  ),
                )}
              </motion.nav>

              <div className="border-t border-line p-6">
                <p className="mb-4 text-sm text-fg-2">
                  Have a project in mind? Let&apos;s talk about it
                </p>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={`${ctaClasses} w-full`}
                >
                  Get a free consultation
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </Link>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  {siteConfig.email && (
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className={`${btnSecondary} justify-center`}
                    >
                      <Mail size={16} strokeWidth={1.5} className="text-fg-3" />
                      Email us
                    </a>
                  )}
                  {siteConfig.phoneIndia && (
                    <a
                      href={telHref(siteConfig.phoneIndia)}
                      className={`${btnSecondary} justify-center`}
                    >
                      <Phone
                        size={16}
                        strokeWidth={1.5}
                        className="text-fg-3"
                      />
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
   THEME TOGGLE
   The saved theme is only known in the browser, so the server (and the
   first client render) shows an empty button of the same size: no
   hydration mismatch and no layout shift.
   ===================================================== */
const noopSubscribe = () => () => {};

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const dark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={iconBtn}
    >
      {!mounted ? (
        <span className="size-5" aria-hidden="true" />
      ) : dark ? (
        <Sun size={20} strokeWidth={1.5} />
      ) : (
        <Moon size={20} strokeWidth={1.5} />
      )}
    </button>
  );
}

/* =====================================================
   MEGA MENU (links + one short note)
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
    // pt-3 is an invisible hover bridge between the trigger and the panel
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: EASE }}
      className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
    >
      <div className="grid max-h-[calc(100dvh-10rem)] w-[min(640px,90vw)] overflow-y-auto overscroll-contain grid-cols-[1.4fr_1fr] gap-2 rounded-[20px] border border-line bg-sheet p-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
        {/* Links */}
        <div>
          <div className="px-3 pb-2 pt-3">
            <p className="text-sm font-medium text-fg">{title}</p>
            <p className="mt-1 text-[13px] text-fg-3">{description}</p>
          </div>

          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={onNavigate}
                  className={`group flex items-center gap-3 rounded-[12px] px-3 py-2 transition-colors duration-150 hover:bg-raised ${focusRing}`}
                >
                  <l.icon
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-fg-3"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-fg">
                      {l.label}
                    </span>
                    <span className="block truncate text-[13px] text-fg-3">
                      {l.desc}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Note */}
        <div className="flex flex-col justify-between rounded-[12px] bg-canvas p-5">
          <div>
            <p className="text-[13px] text-fg-3">
              {feature.eyebrow ?? "Certified partner"}
            </p>
            <p className="mt-3 text-[15px] font-medium leading-snug text-fg">
              {feature.title}
            </p>
            <p className="mt-2 text-sm leading-[20px] text-fg-2">
              {feature.text}
            </p>
          </div>

          <Link
            href={feature.href}
            onClick={onNavigate}
            className={`group mt-6 inline-flex w-fit items-center gap-2 rounded text-sm font-medium text-fg ${focusRing}`}
          >
            {feature.cta}
            <ArrowUpRight
              size={16}
              strokeWidth={1.5}
              className="text-fg-3 transition-colors duration-150 group-hover:text-fg"
            />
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
  href,
  label,
  active,
  hiring,
  close,
}: {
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
        className={`flex h-12 items-center gap-2 rounded-[12px] px-4 text-[17px] transition-colors duration-150 ${focusRing} ${
          active
            ? "bg-brand text-white"
            : "text-fg-2 hover:bg-raised hover:text-fg"
        }`}
      >
        {label}
        {hiring && (
          <span
            className={`ml-1 inline-flex items-center gap-2 text-sm ${active ? "text-white/80" : "text-fg-3"}`}
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${active ? "bg-white" : "bg-brand"}`}
            />
            Hiring
          </span>
        )}
      </Link>
    </motion.div>
  );
}

function DrawerAccordion({
  href,
  label,
  links,
  active,
  close,
}: {
  href: string;
  label: string;
  links: MenuLink[];
  active?: boolean;
  close: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.div variants={reduce ? undefined : rise}>
      {/* Label opens the platform page; chevron expands the product links */}
      <div
        className={`flex h-12 items-center rounded-[12px] transition-colors duration-150 ${
          active ? "bg-brand text-white" : expanded ? "text-fg" : "text-fg-2"
        }`}
      >
        <Link
          href={href}
          onClick={close}
          aria-current={active ? "page" : undefined}
          className={`flex h-full flex-1 items-center rounded-[12px] px-4 text-[17px] ${active ? "hover:bg-white/10" : "hover:bg-raised hover:text-fg"} ${focusRing}`}
        >
          {label}
        </Link>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label={`${expanded ? "Hide" : "Show"} ${label} links`}
          className={`grid size-12 place-items-center rounded-[12px] ${active ? "hover:bg-white/10" : "hover:bg-raised"} ${focusRing}`}
        >
          <ChevronDown
            size={18}
            strokeWidth={1.5}
            className={`${active ? "text-white/80" : "text-fg-3"} transition-transform duration-150 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {/* Opens instantly: no height animation */}
      {expanded && (
        <ul className="mb-2 ml-6 border-l border-line pl-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={close}
                className={`flex h-10 items-center gap-3 rounded-[10px] px-3 text-[15px] text-fg-2 transition-colors duration-150 hover:bg-raised hover:text-fg ${focusRing}`}
              >
                <l.icon
                  size={16}
                  strokeWidth={1.5}
                  className="shrink-0 text-fg-3"
                />
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}
