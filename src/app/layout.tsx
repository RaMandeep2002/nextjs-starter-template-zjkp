import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";

import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { siteConfig } from "@/data/site-config";
import { SplashScreen } from "@/components/layout/SplashScreen";
import { CustomCursor } from "@/components/customeCursor";
import SmoothScroll from "@/components/layout/SmoothScroll";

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
    sameAs: Object.values(siteConfig.socials),
  } as const;

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Zoho Apptics analytics */}
        <Script id="zohoapptics" strategy="afterInteractive">
          {`
            (function () {
              var d = document,
                  s = d.createElement("script");
              s.type = "text/javascript";
              s.id = "zohoappticsscript";
              s.defer = true;
              s.src = "https://apptics.zoho.in/sdk/web/v1/60095813756/1103000000002060/init?aaID=1103000000002065";
              var t = d.getElementsByTagName("script")[0];
              t.parentNode.insertBefore(s, t);
              window.appticsReady = function (cb) {
                var e = window.apptics__asyncalls = window.apptics__asyncalls || [];
                if (window.appticsReadyStatus) {
                  cb && e.push(cb);
                  e.forEach(function (fn) { fn && fn(); });
                  window.apptics__asyncalls = null;
                } else {
                  cb && e.push(cb);
                }
              };
            })();
          `}
        </Script>

        <ThemeProvider>
          <SplashScreen />
          <CustomCursor />
          <SiteShell>
            <SmoothScroll>{children}</SmoothScroll>
          </SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}