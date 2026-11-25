"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { RouteTransition } from "./RouteTransition";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { ScrollProgress } from "../Motions";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Global page frame: ambient background, navbar, animated page content,
 * footer and floating widgets. Pages should NOT render their own <main>
 * or <ScrollProgress /> — both live here.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <div className="relative isolate flex min-h-screen flex-col bg-white text-fg antialiased dark:bg-canvas">
      {/* Skip link: first focusable element on every page */}
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip to content
      </a>

      <ScrollProgress />

      <GridBackground />

      {/*
        Content shell: full width on mobile, capped + centred on very wide
        screens. The Navbar is `position: fixed`, so the shell's
        `overflow-x-clip` doesn't clip it (clip doesn't create a containing
        block for fixed elements).
        Top padding reserves space for the fixed navbar.
      */}
      <div className="relative mx-auto flex w-full max-w-550 grow flex-col overflow-x-clip ">
        <Navbar />

        <motion.main
          id="main-content"
          tabIndex={-1}
          key={pathname}
          initial={reduce ? false : { opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
          className="relative flex-1 pt-32 focus:outline-none"
        >
          {children}
        </motion.main>

        {/* Soft divider that blends the last section into the footer */}
        {/* <div
          aria-hidden="true"
          className="mx-auto h-px w-[min(92%,72rem)] bg-line"
        /> */}

        <Footer />
      </div>

      <RouteTransition />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}

/* Fixed line grid behind every page. Static, pointer-events off, aria-hidden.
   Lines are the ink colour at 5% so they read as paper, not decoration, and
   the grid fades out toward the bottom of the viewport. */
function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgb(15_23_42/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_23_42/0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_100%_80%_at_50%_0%,black_40%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)]"
    />
  );
}
