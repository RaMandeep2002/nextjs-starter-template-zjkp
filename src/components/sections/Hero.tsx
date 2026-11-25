"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { HeroItem, HeroStagger } from "../Motions";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F56F1] dark:focus-visible:outline-[#a3ff12]";

/* Phrases typed after "built around". The longest one reserves the width so
   the centred line never shifts while letters are typed and deleted. */
// Kept to similar lengths so the line fits beside "built around" at every width.
const PHRASES = ["how you work", "how you sell", "how you serve", "how you grow"];
const LONGEST = PHRASES.reduce((a, b) => (b.length > a.length ? b : a));

/* ---------- Hero ----------
   Full-bleed. app/page.tsx pulls the page up under the transparent
   navbar (-mt-32) and pt-32 here clears it, so the washes sit behind
   the nav the way the page opens. */
export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-white/50 pt-32 dark:bg-[#08101d]/50 rounded-2xl p-4 m-4">
      {/* Two soft washes: cool on the left, warm on the right. Static. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[12%] top-[8%] h-[34rem] w-[52%] rounded-full bg-[#cdeaf8] blur-[110px] dark:bg-[#3F56F1]/20" />
        <div className="absolute -right-[12%] top-[10%] h-[34rem] w-[52%] rounded-full bg-[#fbe9c6] blur-[110px] dark:bg-[#a3ff12]/[0.07]" />
        {/* Fade into the page so the next section starts on plain white */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-white dark:to-[#08101d]" />
      </div>

      <div className="mx-auto flex min-h-[min(calc(100svh-8rem),680px)] max-w-7xl flex-col items-center justify-center px-6 pb-24 pt-12 text-center sm:pt-16 lg:px-16">
        <HeroStagger className="flex flex-col items-center">
          <HeroItem>
            <h1 className="text-balance font-display text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#121212] dark:text-white">
              {/* Screen readers get one stable sentence */}
              <span className="sr-only">
                Zoho and Salesforce, built around how you work
              </span>
              <span aria-hidden="true">
                Zoho and Salesforce,
                <br className="hidden sm:block" />{" "}
                built around{" "}
                <span className="relative inline-block text-left font-serif text-[1.08em] font-normal italic tracking-[-0.02em] text-[#3F56F1]">
                  {/* Invisible longest phrase reserves the width */}
                  <span className="invisible">{LONGEST}</span>
                  <span className="absolute inset-0 whitespace-nowrap">
                    {reduce ? (
                      PHRASES[0]
                    ) : (
                      <Typewriter
                        options={{
                          strings: PHRASES,
                          autoStart: true,
                          loop: true,
                          delay: 70,
                          deleteSpeed: 40,
                          pauseFor: 2200,
                          cursor: "|",
                        }}
                      />
                    )}
                  </span>
                </span>
              </span>
            </h1>
          </HeroItem>

          <HeroItem>
            <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9 dark:text-slate-300">
              We set up and customise Zoho and Salesforce, then build the
              websites and integrations around them, so your sales, support and
              finance data live in one place.
            </p>
          </HeroItem>

          <HeroItem>
            <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
              <Link
                href="/contact"
                className={`group inline-flex h-14 items-center gap-6 rounded-full bg-[#3F56F1] pl-7 pr-2 text-base font-medium text-white transition-[background-color,transform] duration-200 hover:bg-[#3347d6] active:scale-[0.98] dark:bg-[#a3ff12] dark:text-slate-950 dark:hover:bg-[#b7ff45] ${focusRing}`}
              >
                Talk to our team
                <span className="grid size-10 place-items-center rounded-full bg-white text-[#121212] transition-transform duration-200 group-hover:rotate-45 dark:bg-slate-950 dark:text-white">
                  <ArrowUpRight size={18} />
                </span>
              </Link>

              {/* Proof: the two platforms we're certified on, plus real numbers */}
              <div className="flex items-center gap-3 text-left">
                <div className="flex -space-x-2">
                  {[
                    { src: "/assets/img/zoho.svg", alt: "Zoho" },
                    { src: "/assets/img/salesforce-original.svg", alt: "Salesforce" },
                  ].map((l) => (
                    <span
                      key={l.alt}
                      className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white ring-2 ring-white dark:border-white/10 dark:ring-[#08101d]"
                    >
                      <Image
                        src={l.src}
                        alt={l.alt}
                        width={24}
                        height={16}
                        className="object-contain"
                        style={{ height: 18, width: "auto" }}
                      />
                    </span>
                  ))}
                </div>
                <div className="leading-tight">
                  <p className="text-[15px] font-medium tabular-nums text-[#121212] dark:text-white">
                    80+ clients · 120+ projects
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Zoho Advanced Partner · Salesforce certified
                  </p>
                </div>
              </div>
            </div>
          </HeroItem>
        </HeroStagger>
      </div>
    </section>
  );
}
