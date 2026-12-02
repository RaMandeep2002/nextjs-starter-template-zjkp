"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { ChatLauncher } from "./ChatLauncher";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { CircuitBackground } from "./CircuitBackground";
import { ScrollProgress } from "../Motions";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Global page frame: navbar, page content, footer and floating widgets. Pages should NOT render their own <main>
 * or <ScrollProgress /> — both live here.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <div className="relative isolate flex min-h-screen flex-col bg-canvas text-fg antialiased">
      {/* Skip link: first focusable element on every page */}
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip to content
      </a>

      <ScrollProgress />

      {/* Grid on the page edges; current moves with scroll */}
      <CircuitBackground />

      {/*
        Content shell: full width on mobile, capped + centred on very wide
        screens. The Navbar is `position: fixed`, so the shell's
        `overflow-x-clip` doesn't clip it (clip doesn't create a containing
        block for fixed elements).
        Top padding reserves space for the fixed 96px navbar.
      */}
      <div className="relative mx-auto flex w-full max-w-550 grow flex-col overflow-x-clip ">
        <Navbar />
        {/* Room for the banner above the navbar; 0 once it is closed */}
        <div aria-hidden="true" className="h-(--banner-h) shrink-0" />

        <motion.main
          id="main-content"
          tabIndex={-1}
          key={pathname}
          // One quiet change of page: a short fade. Each page animates
          // its own headline and content.
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="relative flex-1 pt-24 focus:outline-none"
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

      <ChatLauncher />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
