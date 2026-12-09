"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: React.PropsWithChildren) {
  return (
    <NextThemesProvider
      attribute="class"
      // The site is light only: the toggle was removed, and forcedTheme
      // overrides any "dark" choice a visitor saved earlier. The dark styles
      // stay in the CSS, so dark mode can return by deleting forcedTheme
      // and adding a toggle back.
      defaultTheme="light"
      forcedTheme="light"
      enableSystem={false}
      storageKey="srg-theme"
      enableColorScheme
      disableTransitionOnChange
      // next-themes renders an inline <script> that sets the theme before
      // first paint. It only needs to run from the server HTML; in the
      // browser React would warn about it ("Encountered a script tag..."),
      // so on the client it's marked as a data block and left alone.
      scriptProps={
        typeof window === "undefined" ? undefined : { type: "application/json" }
      }
    >
      {children}
    </NextThemesProvider>
  );
}
