import { siteConfig } from "@/data/site-config";

/* Shared by the root layout (server) and NavBanner (client). */
const { banner } = siteConfig;

export const BANNER_STORAGE_KEY = "srg-banner-closed";

/**
 * Inline script for <head>: marks the banner closed before first paint, so it
 * never flashes for people who dismissed it. globals.css reads the attribute.
 */
export const bannerScript = banner.enabled
  ? `try{if(localStorage.getItem("${BANNER_STORAGE_KEY}")==="${banner.id}")document.documentElement.dataset.banner="closed"}catch(e){}`
  : `document.documentElement.dataset.banner="closed"`;
