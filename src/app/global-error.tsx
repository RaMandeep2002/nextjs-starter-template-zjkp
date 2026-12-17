"use client"; // Error boundaries must be Client Components

/* Last-resort page, used only when the root layout itself crashes. It
   replaces that layout, so it brings its own <html>, <body>, styles and
   fonts. The site is light only (see ThemeProvider), so no theme is set. */
import "./globals.css";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { siteConfig } from "@/data/site-config";
import { bodyfonts2, headingfonts2, monofont } from "./fonts";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html
      lang="en"
      className={`${bodyfonts2.variable} ${headingfonts2.variable} ${monofont.variable}`}
    >
      <body>
        <title>{`Something went wrong | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
        <main className="grid min-h-dvh items-center">
          <ErrorFallback error={error} retry={retry} />
        </main>
      </body>
    </html>
  );
}
