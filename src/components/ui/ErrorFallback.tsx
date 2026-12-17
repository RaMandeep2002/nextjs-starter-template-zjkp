"use client";
import { useEffect } from "react";
import { RotateCw } from "lucide-react";
import { siteConfig } from "@/data/site-config";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** Server errors reach the browser with a digest: the id of the full error in
    the server logs. Shown so a visitor can quote it; the message is not shown. */
function digestOf(error: unknown) {
  if (error && typeof error === "object" && "digest" in error) {
    const digest = (error as { digest?: unknown }).digest;
    if (typeof digest === "string") return digest;
  }
  return null;
}

/**
 * What a visitor sees when a page crashes. Used by app/error.tsx (inside the
 * site's header and footer) and app/global-error.tsx (when the root layout
 * itself failed, so there is no header or footer).
 */
export function ErrorFallback({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const digest = digestOf(error);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto w-full max-w-[1600px] px-6 pb-24 pt-12 sm:px-10 sm:pb-32 sm:pt-20 lg:px-14">
      <div role="alert" className="max-w-xl">
        <p className="font-mono text-xs leading-4 text-fg-3">
          <span className="text-fg-2">Error</span>
          {digest && (
            <>
              <span aria-hidden="true"> · </span>
              <span className="break-all">Ref {digest}</span>
            </>
          )}
        </p>

        <h1 className="mt-4 text-balance font-display text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-fg">
          Something went wrong
        </h1>

        <p className="mt-4 text-base leading-7 text-fg-2 sm:text-lg sm:leading-8">
          This page didn&apos;t load properly. Trying again usually fixes it.
          If it keeps happening, email us at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className={`rounded text-fg underline decoration-fg/20 underline-offset-2 transition-colors hover:decoration-fg ${focusRing}`}
          >
            {siteConfig.email}
          </a>
          {digest ? " and mention the reference above." : "."}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className={`inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-brand px-5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.98] ${focusRing}`}
          >
            <RotateCw size={16} strokeWidth={1.5} aria-hidden="true" />
            Try again
          </button>
          {/* A plain link on purpose: after a crash, a full page load starts
              from a clean state instead of reusing the broken client state. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className={`inline-flex h-11 items-center justify-center rounded-[10px] border border-line bg-sheet px-5 text-sm font-medium text-fg transition-[background-color,transform] duration-150 hover:bg-raised active:scale-[0.98] ${focusRing}`}
          >
            Back to home
          </a>
        </div>
      </div>
    </section>
  );
}
