import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import { ArrowRight } from "lucide-react";
import { RequestedPath } from "@/components/ui/RequestedPath";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const PAGES = [
  { href: "/zoho", label: "Zoho", note: "Implementation and support" },
  { href: "/salesforce", label: "Salesforce", note: "Setup and integrations" },
  { href: "/website-development", label: "Website development", note: "Design and build" },
  { href: "/custom-development", label: "Custom development", note: "Apps and tooling" },
  { href: "/business-automation", label: "Business automation & AI", note: "Workflows and AI" },
  { href: "/case-studies", label: "Case studies", note: "Projects and results" },
  { href: "/careers", label: "Careers", note: "Open roles" },
] as const;

export default function NotFound() {
  return (
    <section className="mx-auto w-full max-w-[1600px] px-6 pb-24 pt-12 sm:px-10 sm:pb-32 sm:pt-20 lg:px-14">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-center lg:gap-16">
        {/* Message */}
        <div className="max-w-xl">
          <RequestedPath />

          <h1 className="mt-4 text-balance font-display text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-fg">
            This page isn&apos;t here
          </h1>

          <p className="mt-4 text-base leading-7 text-fg-2 sm:text-lg sm:leading-8">
            The link may be old, or the address may have a typo. Everything
            we offer is one click away from the home page.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className={`inline-flex h-11 items-center justify-center rounded-[10px] bg-brand px-5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.98] ${focusRing}`}
            >
              Back to home
            </Link>
            <Link
              href="/contact"
              className={`inline-flex h-11 items-center justify-center rounded-[10px] border border-line bg-sheet px-5 text-sm font-medium text-fg transition-[background-color,transform] duration-150 hover:bg-raised active:scale-[0.98] ${focusRing}`}
            >
              Contact us
            </Link>
          </div>
        </div>

        {/* Where people usually want to go */}
        <nav
          aria-labelledby="nf-pages"
          className="rounded-2xl border border-line bg-sheet p-2"
        >
          <h2
            id="nf-pages"
            className="px-3 pb-2 pt-3 text-[13px] font-medium leading-5 text-fg-2"
          >
            Popular pages
          </h2>
          <ul>
            {PAGES.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className={`group flex h-14 items-center justify-between gap-4 rounded-[10px] px-3 transition-colors duration-150 hover:bg-raised ${focusRing}`}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-medium leading-5 text-fg">
                      {page.label}
                    </span>
                    <span className="block truncate text-xs leading-4 text-fg-3">
                      {page.note}
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="shrink-0 text-fg-3 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-fg"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
