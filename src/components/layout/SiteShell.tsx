"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { ScrollProgress } from "../Motions";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <div className="scrollbar-thumb-sky-700 scrollbar-track-sky-100 relative flex min-h-screen flex-col overflow-x-clip  text-slate-900 antialiased dark:bg-[#111C2E] dark:text-white">
        <ScrollProgress />
      {/* Ambient background glows — very subtle, behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-sky-100/50 blur-3xl dark:bg-sky-500/[0.06]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[600px] rounded-full bg-violet-100/40 blur-3xl dark:bg-violet-500/[0.05]" />
      </div>

      {/* Main shell — full width on mobile, capped + centered on desktop */}
      <div className="mx-auto flex w-full max-w-550 grow flex-col">
        <Navbar />

        <motion.main
          key={pathname}
          initial={ 
            reduce ? { opacity: 1 } : { opacity: 0, y: 16, filter: "blur(6px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="relative flex-1"
        >
          {children}
        </motion.main>

        <Footer />
      </div>

      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}