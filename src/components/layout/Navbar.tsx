"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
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
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
  type Variants,
} from "framer-motion";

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

const EASE = [0.22, 1, 0.36, 1] as const;

const navLinkClasses =
  "relative whitespace-nowrap text-[14px] font-semibold tracking-tight text-slate-600 transition-colors duration-200 hover:text-[#16068f] dark:text-slate-300 dark:hover:text-[#a3ff12]";

const neumorphicButtonClasses =
  "group inline-flex h-[52px] items-center justify-between gap-3 rounded-full border border-blue-900/10 bg-blue-800 py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-[0_5px_12px_rgba(30,64,175,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-900 hover:shadow-[0_10px_24px_rgba(30,64,175,0.22)] active:translate-y-0 dark:border-white/10 dark:bg-[#a3ff12] dark:text-slate-950 dark:shadow-[0_5px_16px_rgba(163,255,18,0.12)] dark:hover:bg-[#b7ff45]";

/* ------- Client detection without setState-in-effect ------- */
const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true, // client snapshot
    () => false, // server snapshot
  );
}

/* ------- Reusable hover-underline nav link ------- */
function NavItem({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={`${navLinkClasses} group`} onClick={onClick}>
      <span className="relative">
        {label}
        <motion.span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 h-[2px] rounded-full bg-current"
          initial={false}
          variants={{
            rest: { width: "0%", opacity: 0 },
            hover: { width: "100%", opacity: 1 },
          }}
          transition={{ duration: 0.35, ease: EASE }}
        />
      </span>
    </Link>
  );
}

/* ------- Drawer link variants (staggered) ------- */
const drawerList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
};

const drawerItem: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE } },
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<"zoho" | "salesforce" | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const reduce = useReducedMotion();

  /* ----- Theme hydration-safe read (no setState in effect) ----- */
  const isClient = useIsClient();
  const themeReady = isClient && resolvedTheme !== undefined;
  const dark = themeReady && resolvedTheme === "dark";

  /* ----- Scroll-linked compacting (single template for shadow) ----- */
  const { scrollY } = useScroll();

  const navY = useTransform(scrollY, [0, 80], [0, -6]);
  const navScale = useTransform(scrollY, [0, 80], [1, 0.985]);

  const shadowY = useTransform(scrollY, [0, 80], [8, 20]);
  const shadowBlur = useTransform(scrollY, [0, 80], [30, 40]);
  const shadowAlpha = useTransform(scrollY, [0, 80], [0.06, 0.14]);

  const navShadow = useMotionTemplate`0 ${shadowY}px ${shadowBlur}px rgba(15,23,42,${shadowAlpha})`;

  /* ----- Outside click + Escape, merged into one effect ----- */
  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setMega(null);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMega(null);
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  /* ----- Body scroll lock while drawer is open ----- */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <>
      {/* ---------------- Desktop / Floating Navbar ---------------- */}
      <motion.header
        initial={reduce ? { y: 0, opacity: 1 } : { y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <motion.div
          style={
            reduce
              ? undefined
              : { y: navY, scale: navScale, boxShadow: navShadow }
          }
       className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 rounded-2xl border border-slate-200/70 bg-white/70 px-4 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-3xl backdrop-saturate-150 transition-colors duration-300 sm:px-6 lg:px-8 dark:border-white/10 dark:bg-[#0c1022]/60"
        >
          {/* Logo — subtle spring scale on hover */}
          <motion.div
            className="shrink-0"
            whileHover={reduce ? {} : { scale: 1.04 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <Logo />
          </motion.div>

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            className="hidden items-center gap-5 xl:flex 2xl:gap-7"
            aria-label="Main navigation"
          >
            <NavItem href="/about" label="About" />
            <NavItem href="/services" label="Services" />

            {/* Zoho Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setMega("zoho")}
              onMouseLeave={() =>
                setMega((c) => (c === "zoho" ? null : c))
              }
            >
              <button
                type="button"
                onClick={() => setMega(mega === "zoho" ? null : "zoho")}
                className={`${navLinkClasses} inline-flex items-center gap-1.5`}
                aria-expanded={mega === "zoho"}
              >
                Zoho
                <motion.span
                  animate={{ rotate: mega === "zoho" ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="inline-flex"
                >
                  <ChevronDown size={15} />
                </motion.span>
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
                setMega((c) => (c === "salesforce" ? null : c))
              }
            >
              <button
                type="button"
                onClick={() =>
                  setMega(mega === "salesforce" ? null : "salesforce")
                }
                className={`${navLinkClasses} inline-flex items-center gap-1.5`}
                aria-expanded={mega === "salesforce"}
              >
                Salesforce
                <motion.span
                  animate={{ rotate: mega === "salesforce" ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="inline-flex"
                >
                  <ChevronDown size={15} />
                </motion.span>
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

            <NavItem href="/website-development" label="Web Dev" />
            <NavItem href="/digital-marketing" label="Custom" />
            <NavItem href="/careers" label="Careers" />
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <ThemeToggle
              dark={dark}
              ready={themeReady}
              onClick={toggleTheme}
            />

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
            <ThemeToggle
              dark={dark}
              ready={themeReady}
              onClick={toggleTheme}
            />

            <motion.button
              type="button"
              whileTap={reduce ? {} : { scale: 0.92 }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              aria-expanded={open}
            >
              <Menu size={23} />
            </motion.button>
          </div>
        </motion.div>
      </motion.header>

      {/* ---------------- Mobile Drawer ---------------- */}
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
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="ml-auto flex h-full w-[min(90%,420px)] flex-col border-l border-white/20 bg-[#f8f9fc] shadow-2xl dark:border-white/10 dark:bg-[#0a0d18]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-200/80 p-5 dark:border-white/10">
                <Logo />
                <motion.button
                  whileTap={reduce ? {} : { scale: 0.9, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                  aria-label="Close navigation"
                >
                  <X size={22} />
                </motion.button>
              </div>

              <motion.div
                variants={reduce ? undefined : drawerList}
                initial="hidden"
                animate="show"
                className="flex-1 overflow-y-auto p-5"
              >
                <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                  Navigation
                </p>

                <div className="grid gap-1">
                  <DrawerLink
                    href="/about"
                    label="About"
                    close={() => setOpen(false)}
                  />
                  <DrawerLink
                    href="/services"
                    label="Services"
                    close={() => setOpen(false)}
                  />
                  <DrawerLink
                    href="/website-development"
                    label="Website Development"
                    close={() => setOpen(false)}
                  />
                  <DrawerLink
                    href="/digital-marketing"
                    label="Custom"
                    close={() => setOpen(false)}
                  />
                  <DrawerLink
                    href="/careers"
                    label="Careers"
                    close={() => setOpen(false)}
                  />
                </div>

                <MobileGroup title="Zoho">
                  {zohoLinks.map(([label, href]) => (
                    <DrawerLink
                      key={href}
                      href={href}
                      label={label}
                      close={() => setOpen(false)}
                    />
                  ))}
                </MobileGroup>

                <MobileGroup title="Salesforce">
                  {salesforceLinks.map(([label, href]) => (
                    <DrawerLink
                      key={href}
                      href={href}
                      label={label}
                      close={() => setOpen(false)}
                    />
                  ))}
                </MobileGroup>
              </motion.div>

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

/* ---------------- Theme Toggle (icon swap + rotate) ---------------- */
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
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
      className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200/80 bg-white text-slate-600 transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/10"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {/* Hidden until theme resolves — prevents hydration mismatch & layout shift */}
      {!ready ? (
        <span className="h-[19px] w-[19px]" aria-hidden />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={dark ? "sun" : "moon"}
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="flex items-center justify-center"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </motion.span>
        </AnimatePresence>
      )}
    </motion.button>
  );
}

/* ---------------- Mega Menu (premium drop) ---------------- */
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
    <motion.div
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, y: -8, scale: 0.96, filter: "blur(6px)" }
      }
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      exit={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, y: -6, scale: 0.97, filter: "blur(4px)" }
      }
      transition={{ duration: 0.28, ease: EASE }}
      style={{ transformOrigin: "top center" }}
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

      <motion.div
        variants={reduce ? undefined : drawerList}
        initial="hidden"
        animate="show"
        className="mt-2 grid gap-1"
      >
        {links.map(([label, href]) => (
          <motion.div key={href} variants={reduce ? undefined : drawerItem}>
            <Link
              href={href}
              className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-blue-50 hover:text-[#16068f] dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12]"
            >
              {label}
              <ArrowUpRight
                size={15}
                className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              />
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ---------------- Drawer group heading ---------------- */
function MobileGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div variants={drawerItem} className="mt-7">
      <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
        {title}
      </p>
      <div className="grid gap-1">{children}</div>
    </motion.div>
  );
}

/* ---------------- Drawer link with slide-in variant ---------------- */
function DrawerLink({
  href,
  label,
  close,
}: {
  href: string;
  label: string;
  close: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div variants={reduce ? undefined : drawerItem}>
      <Link
        href={href}
        onClick={close}
        className="group flex items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold text-slate-700 transition-colors duration-200 hover:bg-blue-50 hover:text-[#16068f] dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-[#a3ff12]"
      >
        {label}
        <ArrowUpRight
          size={16}
          className="text-slate-400 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
        />
      </Link>
    </motion.div>
  );
}