"use client";

import { usePathname } from "next/navigation";

/** Shows the URL that could not be found, e.g. `/zoho-crm-setup` */
export function RequestedPath() {
  const pathname = usePathname();
  if (!pathname || pathname === "/") return null;

  return (
    <p className="font-mono text-xs leading-4 text-fg-3">
      <span className="text-fg-2">404</span>
      <span aria-hidden="true"> · </span>
      <span className="break-all">{pathname}</span>
    </p>
  );
}
