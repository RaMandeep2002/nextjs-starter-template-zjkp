"use client";

import Link from "@/components/ui/Link";
import { ArrowRight, X } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { BANNER_STORAGE_KEY } from "./banner";

const { banner } = siteConfig;

/* Slim message above the navbar. Its height is --banner-h in globals.css. */
export function NavBanner({ hidden }: { hidden: boolean }) {
  if (!banner.enabled) return null;

  const close = () => {
    document.documentElement.dataset.banner = "closed";
    try {
      localStorage.setItem(BANNER_STORAGE_KEY, banner.id);
    } catch {
      // Storage blocked: it stays closed until the next full page load.
    }
  };

  const ring =
    "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white";

  return (
    <div
      role="region"
      aria-label="Announcement"
      // Off screen once scrolled, so keep it out of the tab order too.
      inert={hidden}
      className="nav-banner relative h-10 bg-brand px-12 text-sm font-medium text-white"
    >
      <Link
        href={banner.href}
        className={`group mx-auto flex h-full w-fit items-center gap-2 whitespace-nowrap rounded px-2 ${ring}`}
      >
        <span className="sm:hidden">{banner.shortText}</span>
        <span className="hidden underline decoration-transparent underline-offset-4 transition-colors duration-150 group-hover:decoration-white sm:inline">
          {banner.text}
        </span>
        <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
      </Link>
      <button
        type="button"
        onClick={close}
        aria-label="Close announcement"
        className={`absolute right-1 top-0 grid size-10 cursor-pointer place-items-center rounded-full text-white/80 transition-colors duration-150 hover:text-white ${ring}`}
      >
        <X size={16} strokeWidth={1.75} />
      </button>
    </div>
  );
}
