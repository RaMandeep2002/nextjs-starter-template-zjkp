import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
export function Section({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return <section {...props} className={cn("py-24 sm:py-32", className)}>{children}</section>;
}
export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}
