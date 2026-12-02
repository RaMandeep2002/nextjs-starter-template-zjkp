"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { AlertCircle } from "lucide-react";

/* The site key is public, so production falls back to the real one if the
   build ran without NEXT_PUBLIC_TURNSTILE_SITE_KEY (NEXT_PUBLIC_ values are
   fixed at build time). Development uses Cloudflare's "always passes" key. */
const PRODUCTION_SITE_KEY = "0x4AAAAAAGcg0Q-XjDrKZaEY";
const SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
  (process.env.NODE_ENV === "development"
    ? "1x00000000000000000000AA"
    : PRODUCTION_SITE_KEY);

const SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action?: string;
      theme?: "light" | "dark";
      size?: "normal" | "flexible" | "compact";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: (code?: string) => void;
    },
  ) => string | undefined;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/* Loaded once per page. A failed load can be retried on the next mount. */
let loading: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      loading = null;
      script.remove();
      reject(new Error("Turnstile failed to load"));
    };
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () =>
      window.turnstile ? resolve(window.turnstile) : fail();
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return loading;
}

/**
 * Cloudflare Turnstile widget. Calls `onToken` with a token once the visitor
 * passes, and with "" when it expires or fails. Pass a stable `onToken`.
 * Change the `key` to get a fresh token: each one only works once.
 */
export function Turnstile({
  onToken,
  action,
}: {
  onToken: (token: string) => void;
  action?: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const [failed, setFailed] = useState(!SITE_KEY);

  useEffect(() => {
    if (!SITE_KEY) return;
    let cancelled = false;
    let remove: (() => void) | undefined;

    loadTurnstile()
      .then((api) => {
        const el = container.current;
        if (cancelled || !el) return;
        const id = api.render(el, {
          sitekey: SITE_KEY,
          action,
          theme,
          // The full-width widget needs at least 300px.
          size: el.clientWidth < 300 ? "compact" : "flexible",
          callback: (token) => {
            if (cancelled) return;
            setFailed(false);
            onToken(token);
          },
          "expired-callback": () => {
            if (!cancelled) onToken("");
          },
          "error-callback": (code) => {
            if (cancelled) return;
            // 110200 = this domain isn't on the widget's domain list in the
            // Cloudflare dashboard. Codes: developers.cloudflare.com/turnstile/troubleshooting/client-side-errors/
            console.warn(`[turnstile] Widget error ${code ?? "unknown"} on ${location.hostname}`);
            setFailed(true);
            onToken("");
          },
        });
        if (id) remove = () => api.remove(id);
      })
      .catch(() => {
        console.warn("[turnstile] Script failed to load (blocked by a CSP, ad blocker or network).");
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      remove?.();
      // A removed widget's token shouldn't outlive it.
      onToken("");
    };
  }, [action, onToken, theme]);

  return (
    <div>
      <div ref={container} className="min-h-[65px]" />
      {failed && (
        <p
          role="alert"
          className="mt-2 flex items-center gap-2 text-sm text-red-600 dark:text-red-400"
        >
          <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" /> The
          security check couldn&apos;t load. Please refresh the page, or email us
          instead.
        </p>
      )}
    </div>
  );
}
