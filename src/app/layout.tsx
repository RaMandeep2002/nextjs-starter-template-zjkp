import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";

import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { bannerScript } from "@/components/layout/banner";
import { siteConfig } from "@/data/site-config";
import {
  SplashScreen,
  splashSessionScript,
} from "@/components/layout/SplashScreen";
import { CustomCursor } from "@/components/customeCursor";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { SalesIQ } from "@/components/layout/SalesIQ";
import { AttributionCapture } from "@/components/layout/AttributionCapture";
import { bodyfonts2, headingfonts2, monofont, serifdisplay } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Digital innovation, made practical`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Zoho partner",
    "Salesforce partner",
    "website development",
    "digital marketing",
    "SRG Digi World",
  ],
  openGraph: {
    title: `${siteConfig.name} — Digital innovation, made practical`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/favicon.ico`,
    email: siteConfig.email,
    telephone: siteConfig.phoneIndia,
    address: Object.values(siteConfig.offices).map((o) => ({
      "@type": "PostalAddress",
      ...o.postal,
    })),
    sameAs: Object.values(siteConfig.socials),
  } as const;

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${bodyfonts2.variable} ${headingfonts2.variable} ${monofont.variable} ${serifdisplay.variable}`}
    >
      <head>
        {/* Must run before first paint: skips the splash on repeat views */}
        <script dangerouslySetInnerHTML={{ __html: splashSessionScript }} />
        {/* Same, for a banner the visitor already closed */}
        <script dangerouslySetInnerHTML={{ __html: bannerScript }} />
      </head>
      <body>
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Script id="pagesenseCode" strategy="beforeInteractive">
          {`!function(){var e="1.0",t=document,a=window,n="zps-page-screen",r=t.head||t.getElementsByTagName("head")[0],i=t.getElementById("pagesenseCode");if(!t.getElementById(n)){var o=t.createElement("style");o.type="text/css",o.id=n;var s="body { background: transparent !important; opacity: 0 !important; visibility: hidden !important; } html { opacity: 0 !important; visibility: hidden !important; }";o.styleSheet?o.styleSheet.cssText=s:o.appendChild(t.createTextNode(s)),r.firstChild?r.insertBefore(o,r.firstChild):r.appendChild(o),a._ps_conf={};var c={addScript:function(e){try{var n=t.createElement("script");if(n.type="text/javascript",n.async=!0,e.src?n.src=e.src:e.text&&(void 0!==n.text?n.text=e.text:n.appendChild(t.createTextNode(e.text))),i&&i.getAttribute){var o=i.getAttribute("nonce");o&&n.setAttribute("nonce",o)}n.onload=n.onreadystatechange=function(){this.readyState&&"loaded"!==this.readyState&&"complete"!==this.readyState||(n.onload=n.onreadystatechange=null,a._ps_conf&&a._ps_conf.pauseRenderForManualActivation?clearTimeout(d):c.revealPage())},n.onerror=function(){c.revealPage()},r.appendChild(n)}catch(e){throw c.revealPage(),e}},revealPage:function(){var e=t.getElementById(n);e&&e.parentNode&&e.parentNode.removeChild(e)}},d=setTimeout((function(){c.revealPage()}),1e4),p=c.revealPage;c.revealPage=function(){clearTimeout(d),p()};try{a._ps_conf&&a._ps_conf.pauseRenderForManualActivation&&(a.pagesense=a.pagesense||[],a.pagesense.push=function(e){e&&"activate"==e[0]&&c&&c.revealPage()}),a._ps_conf?a._ps_conf.version=e:a._ps_conf={version:e},c.addScript({src:"https://cdn-in.pagesense.io/js/34sjngmk/447ab348c3d745679c74b223e5e7767d.js"})}catch(e){c.revealPage()}}}();`}
        </Script>

        <ThemeProvider>
          {/* No Vercel <Analytics />: it only records on Vercel hosting. On Slate
              its script request missed, and each miss ran the server function
              to render the 404 page (about 2.8 s per page view). */}
          <AttributionCapture />
          <SplashScreen />
          {/* <CustomCursor /> */}
          <SiteShell>
            <SmoothScroll>{children}</SmoothScroll>
          </SiteShell>
        </ThemeProvider>

        <SalesIQ />
      </body>
    </html>
  );
}
