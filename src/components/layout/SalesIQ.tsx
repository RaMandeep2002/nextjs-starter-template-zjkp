import Script from "next/script";
import { siteConfig } from "@/data/site-config";

/**
 * Zoho SalesIQ live chat and visitor tracking.
 *
 * The inline config must exist before the widget script runs; both use
 * `afterInteractive`, and next/script runs them in this order. `ready` runs
 * once the widget has loaded and sets the chat window's colour.
 */
export function SalesIQ() {
  const { widgetCode, src, theme } = siteConfig.salesiq;

  return (
    <>
      <Script id="zsiqchat" strategy="afterInteractive">
        {`window.$zoho=window.$zoho||{};window.$zoho.salesiq=window.$zoho.salesiq||{widgetcode:${JSON.stringify(widgetCode)},values:{},ready:function(){var c=window.$zoho.salesiq.chat;if(c&&c.theme)c.theme(${JSON.stringify(theme)});}};`}
      </Script>
      <Script id="zsiqscript" src={src} strategy="afterInteractive" />
    </>
  );
}
