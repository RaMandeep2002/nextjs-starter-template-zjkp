"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "@/components/ui/Link";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export type CookiePreferences = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
};

const STORAGE_KEY = "srg_cookie_consent_v1";
const EASE = [0.22, 1, 0.36, 1] as const;

const emptySubscribe = () => () => {};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

type Category = {
  id: "necessary" | "analytics" | "marketing";
  title: string;
  description: string;
};

const CATEGORIES: Category[] = [
  {
    id: "necessary",
    title: "Strictly necessary",
    description: "Site navigation, security and remembering this choice.",
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "Shows us which pages people use, so we can improve them.",
  },
  {
    id: "marketing",
    title: "Marketing",
    description: "Lets us measure campaigns and show relevant content.",
  },
];

function Switch({
  checked,
  disabled,
  onChange,
  labelledBy,
  describedBy,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange?: (next: boolean) => void;
  labelledBy: string;
  describedBy: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-[10px] border transition-colors duration-150 ${focusRing} ${
        checked ? "border-transparent bg-brand" : "border-line bg-raised"
      } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
    >
      <span
        aria-hidden="true"
        className={`size-4 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          checked ? "translate-x-[17px]" : "translate-x-[1px]"
        }`}
      />
    </button>
  );
}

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

  const values: Record<Category["id"], boolean> = {
    necessary: true,
    analytics,
    marketing,
  };
  const setters: Partial<Record<Category["id"], (v: boolean) => void>> = {
    analytics: setAnalytics,
    marketing: setMarketing,
  };

  if (!isClient) return null;

  const secondaryBtn = `inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-raised px-4 text-[13px] font-medium text-fg transition-[background-color,transform] duration-150 hover:bg-line active:scale-[0.98] ${focusRing}`;
  const primaryBtn = `inline-flex h-9 items-center justify-center rounded-[10px] bg-brand px-4 text-[13px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.98] ${focusRing}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          role="region"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="fixed inset-x-4 bottom-4 z-50 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[400px]"
        >
          <div className="rounded-2xl border border-line bg-sheet p-5 text-fg shadow-[0_1px_2px_rgba(0,0,0,0.05),0_12px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <h2 className="pt-1 text-[15px] font-medium leading-5 text-fg">
                Cookies on this site
              </h2>
              <button
                type="button"
                onClick={handleEssentialOnly}
                aria-label="Close and keep essential cookies only"
                className={`-mr-2 -mt-1 grid size-8 shrink-0 place-items-center rounded-lg text-fg-3 transition-colors duration-150 hover:bg-raised hover:text-fg ${focusRing}`}
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <p className="mt-2 text-[13px] leading-5 text-fg-2">
              We use essential cookies to run the site. With your permission we
              also use analytics and marketing cookies. Details are in our{" "}
              <Link
                href="/privacy-policy"
                className={`rounded-sm text-brand-ink underline decoration-brand-ink/40 underline-offset-[3px] transition-colors duration-150 hover:decoration-brand-ink ${focusRing}`}
              >
                privacy policy
              </Link>
              .
            </p>

            {/* Preferences */}
            <AnimatePresence initial={false}>
              {showPreferences && (
                <motion.ul
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line"
                >
                  {CATEGORIES.map((cat) => {
                    const locked = cat.id === "necessary";
                    const titleId = `cookie-${cat.id}-title`;
                    const descId = `cookie-${cat.id}-desc`;
                    return (
                      <li
                        key={cat.id}
                        className="flex items-center justify-between gap-4 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span
                              id={titleId}
                              className="text-[13px] font-medium leading-5 text-fg"
                            >
                              {cat.title}
                            </span>
                            {locked && (
                              <span className="font-mono text-xs text-fg-3">
                                Always on
                              </span>
                            )}
                          </div>
                          <p
                            id={descId}
                            className="mt-0.5 text-xs leading-4 text-fg-2"
                          >
                            {cat.description}
                          </p>
                        </div>
                        <Switch
                          checked={values[cat.id]}
                          disabled={locked}
                          onChange={setters[cat.id]}
                          labelledBy={titleId}
                          describedBy={descId}
                        />
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>

            {/* Actions */}
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => setShowPreferences((prev) => !prev)}
                aria-expanded={showPreferences}
                className={`h-9 rounded-lg px-2 text-[13px] text-fg-2 transition-colors duration-150 hover:text-fg sm:-ml-2 sm:mr-auto ${focusRing}`}
              >
                {showPreferences ? "Hide options" : "Customize"}
              </button>

              {showPreferences ? (
                <button type="button" onClick={handleSaveCustom} className={primaryBtn}>
                  Save choices
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleEssentialOnly}
                    className={secondaryBtn}
                  >
                    Essential only
                  </button>
                  <button type="button" onClick={handleAcceptAll} className={primaryBtn}>
                    Accept all
                  </button>
                </>
              )}
            </div>

            {/* <p className="mt-4 border-t border-line pt-3 font-mono text-xs text-fg-3">
              Saved for 12 months · change it anytime in the footer
            </p> */}
          </div>
        </motion.aside>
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
