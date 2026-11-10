import Link from "next/link";
import { Home, Sparkles, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen p-3 sm:p-5 flex items-center justify-center">
      <div className="relative isolate mx-auto w-full max-w-4xl overflow-hidden rounded-[2rem] bg-[#0b1220] px-6 py-24 text-center text-white sm:py-32 sm:px-12">
        {/* Ambient background glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 h-[26rem] w-[26rem] rounded-full bg-[#3F56F1]/25 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 h-[26rem] w-[26rem] rounded-full bg-[#a3ff12]/15 blur-[120px]"
        />

        <div className="relative z-10 flex flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#a3ff12]">
            <Sparkles size={14} />
            Error 404
          </span>

          <h1 className="mt-6 text-[clamp(4rem,14vw,9rem)] font-extrabold leading-none tracking-tight bg-gradient-to-b from-white via-white/80 to-white/20 bg-clip-text text-transparent">
            404
          </h1>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Page not found
          </h2>

          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-300">
            The page you are looking for doesn&apos;t exist or has been relocated.
            Let&apos;s get you back on track.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#a3ff12] px-6 text-sm font-bold text-slate-950 transition hover:bg-[#b7ff45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a3ff12]"
            >
              <Home size={16} />
              Return Home
            </Link>

            <Link
              href="/services"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              Explore Services
            </Link>

            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <HelpCircle size={16} />
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
