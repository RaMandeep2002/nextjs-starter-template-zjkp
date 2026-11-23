// app/fonts.ts
// Only fonts that are actually applied in layout.tsx live here: every
// next/font call adds @font-face CSS to the page.
//
// One interface family (Plus Jakarta Sans, variable, so 400/500 and any
// legacy heavier weights render without faux bold) plus IBM Plex Mono for
// record IDs, timestamps and figures.
import { IBM_Plex_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";

export const bodyfonts2 = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Same family for headings: hierarchy comes from size and colour, not a
// second face. Kept as its own variable so existing `font-display` users
// keep resolving.
export const headingfonts2 = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const monofont = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono-plex",
  display: "swap",
  weight: ["400", "500"],
});

// Display serif for the one italic phrase in the home hero headline only.
export const serifdisplay = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif-display",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});
