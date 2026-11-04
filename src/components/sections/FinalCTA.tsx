import Link from "next/link";
import { Container } from "../layout/layoutsection";
import { ArrowRight } from "lucide-react";

export default function FinalCta() {
  return (
    <section className="relative bg-white py-20 dark:bg-[#08101d] sm:py-28 rounded-2xl">
      <Container>
        <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#0a0f1c] px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-24 lg:px-20">
          {/* --- Background Effects --- */}
          {/* Subtle Dot Grid Pattern */}
            <div
            className="absolute inset-0 z-0 opacity-[0.60]"
            style={{
              pointerEvents: "none",
              backgroundImage:
                "radial-gradient(circle, rgba(255, 255, 255, 0.4) 1.5px, transparent 2px)",
              backgroundSize: "16px 16px",
              maskImage:
                "radial-gradient(ellipse at center, black 60%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 60%, transparent 100%)",
            }}
          />

          {/* Glowing Orbs */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-100 w-100 rounded-full bg-blue-600/30 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-100 w-100 rounded-full bg-[#a3ff12]/20 blur-[100px] transition-opacity duration-1000 group-hover:opacity-70" />

          {/* Top Highlight Border */}
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />

          {/* --- Content --- */}
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-[#a3ff12]">Let&apos;s make it happen</p>

            <h2 className="mt-6 font-display text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Have a good idea? <br className="hidden sm:block" />
              <span className="bg-linear-to-r from-blue-400 via-[#a3ff12] to-blue-400 bg-clip-text text-transparent">
                Let&apos;s give it room to grow.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Tell us where you&apos;re headed. We&apos;ll help you find the clearest way
              forward with architecture that scales with you.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-blue-600 to-blue-800 px-8 text-sm font-bold text-white shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] active:translate-y-0"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get a free consultation
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </span>
                {/* Hover linear Effect */}
                <div className="absolute inset-0 z-0 bg-linear-to-r from-[#a3ff12] to-emerald-400 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
              </Link>

              {/* <Link
                href="/services"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/30"
              >
                <Sparkles size={16} className="text-[#a3ff12]" />
                View our work
              </Link> */}
            </div>

            {/* Micro-copy / Trust indicator */}
            <p className="mt-8 text-xs font-medium text-slate-500">
              No commitment required. Response within 24 hours.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}