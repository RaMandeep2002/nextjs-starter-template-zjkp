"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-slate-900 antialiased dark:bg-[#080b16] dark:text-white">
      {/* Main site container */}
      <div className="mx-auto flex w-full max-w-650 grow flex-col">
        {/* Navigation */}
        <Navbar />

        {/* Page content — key on pathname so animation re-runs per route */}
        <motion.main
          key={pathname}
          initial={
            reduce ? { opacity: 1 } : { opacity: 0, y: 16, filter: "blur(6px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, ease: EASE }}
          /* ---- proper spacing below the fixed navbar ---- */
          className="w-full min-w-0 grow
                     px-4 pt-24 pb-16
                     sm:px-6 sm:pt-28 sm:pb-20
                     lg:px-10 lg:pt-32 lg:pb-24"
        >
          {children}
        </motion.main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Floating WhatsApp button */}
      <WhatsAppButton />
    </div>
  );
}