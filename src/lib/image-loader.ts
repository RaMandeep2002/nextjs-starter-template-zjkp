"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Builds image URLs in the browser instead of going through /_next/image.
 *
 * Slate serves files from public/ on its CDN, so the Next.js optimizer
 * running in Slate's function can't read them and answers 500. Instead:
 *  - Unsplash resizes on its own CDN (imgix), so we pass the width and
 *    quality to it and keep the other params (rect crops, fit, format).
 *  - Local and Stratus files are served as they are. The w param is
 *    ignored by both hosts; it is there because Next.js expects every
 *    srcset entry to name its width.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    if (!url.searchParams.has("auto")) url.searchParams.set("auto", "format");
    return url.toString();
  }
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
