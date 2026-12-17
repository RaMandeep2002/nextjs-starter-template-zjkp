"use client"; // Error boundaries must be Client Components

import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { siteConfig } from "@/data/site-config";

/* Shown in place of any page that crashes while rendering. The root layout
   (header, footer) stays, so the visitor can still navigate. A crash in the
   root layout itself is handled by global-error.tsx. */
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <>
      <title>{`Something went wrong | ${siteConfig.name}`}</title>
      <meta name="robots" content="noindex" />
      <ErrorFallback error={error} retry={retry} />
    </>
  );
}
