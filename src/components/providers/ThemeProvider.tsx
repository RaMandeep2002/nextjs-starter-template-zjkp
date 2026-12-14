"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: React.PropsWithChildren) {
  return (
    <NextThemesProvider
      attribute="class"
      // Everyone starts in light; the navbar toggle switches to dark and the
      // choice is remembered under storageKey.
      defaultTheme="light"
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
