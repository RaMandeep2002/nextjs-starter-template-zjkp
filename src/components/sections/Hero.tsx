"use client"
import Link from "next/link";
import { ChevronRight, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "../layout/layoutsection";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[85vh] w-full items-center overflow-hidden bg-[#08101d] py-20 lg:py-28">
      
      {/* Background Image & Overlays (Assuming you have this from before) */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-1.jpg')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08101d]/95 via-[#08101d]/80 to-[#08101d]/40" aria-hidden="true" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Main Content Column */}
          <div className="relative lg:col-span-9 xl:col-span-8">
            <Reveal>
              
              {/* Modern Trust Pill (Replacing the old badge) */}
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md transition-all hover:bg-white/10">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-500" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-white">
                  SRG Digi World
                </span>
                <span className="h-4 w-px bg-white/20" />
                <span className="flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                  <ShieldCheck size={14} className="text-blue-400" />
                  Enterprise Certified
                </span>
              </div>

              {/* Headline */}
              <h1 className="max-w-4xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                Architecting your
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                  digital advantage.
                </span>
              </h1>

              <Reveal delay={0.18}>
                <p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
                  We don&apos;t just build software. We engineer the Zoho, Salesforce, and modern web architectures that eliminate bottlenecks, scale with your growth, and turn complex data into decisive business momentum.
                </p>
              </Reveal>

              {/* Modern Call to Action Buttons */}
              <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
                {/* Primary Button with Shimmer Effect */}
                <Link
                  href="#services"
                  className="group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-blue-600 px-8 text-sm font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all duration-300 hover:scale-105 hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Our Services
                    <ChevronRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  {/* Button Shimmer */}
                  <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                    <div className="relative h-full w-8 bg-white/20" />
                  </div>
                </Link>

                {/* Secondary Ghost Button */}
                <Link
                  href="/contact"
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
                >
                  <Sparkles size={16} className="text-blue-300 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                  Book a Consultation
                </Link>
              </div>

              {/* Optional Micro-Trust indicators below buttons */}
              <div className="mt-10 flex items-center gap-6 text-xs font-medium text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="h-6 w-6 rounded-full bg-slate-700 border-2 border-[#08101d]" />
                    <div className="h-6 w-6 rounded-full bg-slate-600 border-2 border-[#08101d]" />
                    <div className="h-6 w-6 rounded-full bg-slate-500 border-2 border-[#08101d]" />
                  </div>
                  <span>Trusted by 120+ teams</span>
                </div>
                <div className="h-4 w-px bg-white/20 hidden sm:block" />
                <span className="hidden sm:flex items-center gap-1.5">
                  <ArrowRight size={14} className="text-emerald-400" />
                  Zero setup friction
                </span>
              </div>

            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}