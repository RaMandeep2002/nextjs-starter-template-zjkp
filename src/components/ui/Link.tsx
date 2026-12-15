import NextLink from "next/link";
import type { ComponentProps } from "react";

/* next/link with prefetching off by default.

   On Slate every page request runs the Next.js server function, and
   prefetching asks for each linked page as soon as its link scrolls into
   view (the home page alone links to 26 pages). That spent the account's
   free function time on pages nobody opened. With prefetch off, a page is
   only fetched when someone clicks through to it. Pass prefetch={true} on
   a link that should still load ahead. */
export default function Link({
  prefetch = false,
  ...props
}: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
