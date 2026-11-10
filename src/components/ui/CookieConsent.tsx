"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Cookie,
  Check,
  X,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export type CookiePreferences = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
};

const STORAGE_KEY = "srg_cookie_consent_v1";

const emptySubscribe = () => () => {};

export function CookieConsent() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  // Preference states
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

  useEffect(() => {
    // Check if user already consented
    const stored = localStorage.getItem(STORAGE_KEY);
    let timer: NodeJS.Timeout | null = null;
    if (!stored) {
      // Delay showing until splash screen completes (~2.4s)
      timer = setTimeout(() => {
        setIsOpen(true);
      }, 2400);
    }

    // Listen for manual trigger to reopen settings (e.g. from footer)
    const handleReopen = () => {
      try {
        const current = localStorage.getItem(STORAGE_KEY);
        if (current) {
          const parsed = JSON.parse(current) as CookiePreferences;
          setAnalytics(Boolean(parsed.analytics));
          setMarketing(Boolean(parsed.marketing));
        }
      } catch {
        // use defaults
      }
      setShowPreferences(true);
      setIsOpen(true);
    };

    window.addEventListener("open-cookie-settings", handleReopen);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("open-cookie-settings", handleReopen);
    };
  }, []);

  const saveConsent = (prefs: { analytics: boolean; marketing: boolean }) => {
    const consentData: CookiePreferences = {
      necessary: true,
      analytics: prefs.analytics,
      marketing: prefs.marketing,
      timestamp: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consentData));
      // Also set browser cookie for server awareness
      const expires = new Date();
      expires.setFullYear(expires.getFullYear() + 1);
      document.cookie = `${STORAGE_KEY}=${encodeURIComponent(
        JSON.stringify({ a: prefs.analytics ? 1 : 0, m: prefs.marketing ? 1 : 0 })
      )}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
    } catch {
      // ignore storage errors
    }

    setIsOpen(false);
    setShowPreferences(false);
  };

  const handleAcceptAll = () => {
    saveConsent({ analytics: true, marketing: true });
  };

  const handleEssentialOnly = () => {
    saveConsent({ analytics: false, marketing: false });
  };

  const handleSaveCustom = () => {
    saveConsent({ analytics, marketing });
  };

  if (!isClient) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <aside
          role="region"
          aria-label="Cookie consent banner"
          className="fixed bottom-4 left-4 right-4 z-50 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md md:max-w-lg"
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b1220]/95 p-5 text-white shadow-2xl backdrop-blur-xl sm:p-6"
          >
            {/* Subtle glow effect behind card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-36 w-36 rounded-full bg-[#3F56F1]/30 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-[#a3ff12]/15 blur-2xl"
            />

            {/* Header: Icon + Title + Close/Minimize */}
            <div className="relative flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-[#a3ff12]">
                  <Cookie size={20} />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    We value your privacy
                  </h3>
                  <span className="text-xs font-medium text-slate-400">
                    Cookie & Data Preferences
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleEssentialOnly}
                aria-label="Dismiss and accept necessary cookies only"
                className="grid size-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a3ff12]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body Description */}
            <p className="relative mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
              We use cookies to enhance your browsing experience, provide secure and
              personalized services, and analyze site traffic. You can choose to accept
              all or configure your preferences. Read our{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-[#a3ff12] underline underline-offset-4 hover:text-[#b7ff45]"
              >
                Privacy Policy
              </Link>
              .
            </p>

            {/* Expandable Preferences Drawer */}
            <AnimatePresence>
              {showPreferences && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative mt-4 space-y-3 overflow-hidden border-t border-white/10 pt-4"
                >
                  {/* Category 1: Essential (Required) */}
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-white/[0.03] p-3 border border-white/5">
                    <div className="pr-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-white sm:text-sm">
                          Strictly Necessary
                        </span>
                        <span className="rounded bg-[#a3ff12]/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#a3ff12]">
                          Always On
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-400 sm:text-xs">
                        Required for basic site navigation, security, and remembering your preferences.
                      </p>
                    </div>
                    <div className="pt-1">
                      <input
                        type="checkbox"
                        checked
                        disabled
                        aria-label="Strictly necessary cookies always enabled"
                        className="size-4 accent-[#a3ff12] opacity-75 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  {/* Category 2: Analytics & Performance */}
                  <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl bg-white/[0.03] p-3 border border-white/5 transition hover:bg-white/[0.06]">
                    <div className="pr-2">
                      <span className="text-xs font-semibold text-white sm:text-sm">
                        Analytics & Performance
                      </span>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-400 sm:text-xs">
                        Helps us understand how visitors interact with our pages to improve site performance.
                      </p>
                    </div>
                    <div className="pt-1">
                      <input
                        type="checkbox"
                        checked={analytics}
                        onChange={(e) => setAnalytics(e.target.checked)}
                        className="size-4 rounded accent-[#3F56F1] cursor-pointer"
                      />
                    </div>
                  </label>

                  {/* Category 3: Marketing & Integrations */}
                  <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl bg-white/[0.03] p-3 border border-white/5 transition hover:bg-white/[0.06]">
                    <div className="pr-2">
                      <span className="text-xs font-semibold text-white sm:text-sm">
                        Marketing & Personalization
                      </span>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-400 sm:text-xs">
                        Used to deliver relevant content, campaigns, and measure conversion effectiveness.
                      </p>
                    </div>
                    <div className="pt-1">
                      <input
                        type="checkbox"
                        checked={marketing}
                        onChange={(e) => setMarketing(e.target.checked)}
                        className="size-4 rounded accent-[#3F56F1] cursor-pointer"
                      />
                    </div>
                  </label>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions Bar */}
            <div className="relative mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setShowPreferences((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition hover:text-white"
              >
                <SlidersHorizontal size={14} />
                <span>{showPreferences ? "Hide details" : "Customize"}</span>
                {showPreferences ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {showPreferences ? (
                  <button
                    type="button"
                    onClick={handleSaveCustom}
                    className="inline-flex h-9 items-center justify-center rounded-xl bg-[#a3ff12] px-4 text-xs font-bold text-slate-950 transition hover:bg-[#b7ff45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a3ff12]"
                  >
                    Save Preferences
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleEssentialOnly}
                      className="inline-flex h-9 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-3.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a3ff12]"
                    >
                      Essential Only
                    </button>
                    <button
                      type="button"
                      onClick={handleAcceptAll}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#3F56F1] px-4 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-[#3347d1] dark:bg-[#a3ff12] dark:text-slate-950 dark:hover:bg-[#b7ff45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a3ff12]"
                    >
                      <Check size={14} strokeWidth={3} />
                      Accept All
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </aside>
      )}
    </AnimatePresence>
  );
}

/**
 * Helper to programmatically open the Cookie settings from anywhere (e.g. Footer, Privacy Policy)
 */
export function openCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-cookie-settings"));
  }
}
