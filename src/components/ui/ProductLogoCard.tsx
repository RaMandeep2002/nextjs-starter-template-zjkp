import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Curtain } from "@/components/ui/Curtain";
import { focusRing } from "@/components/sections/home-ui";

export type LogoProduct = {
  title: string;
  desc: string;
  link: string;
  /** Short line above the title */
  eyebrow?: string;
  /** Without a logo, the icon stands alone */
  logo?: string;
  darkLogo?: string;
  /** The logo is square rather than a wordmark, so it needs more height */
  squareLogo?: boolean;
  /** Shown beside a shared platform logo, to tell its products apart */
  icon?: LucideIcon;
  /** Short highlights shown as pills under the description */
  points?: string[];
};

/* Product card led by the product's own logo, on a panel of the same grid
   the page background uses. On hover the logo grows a touch and the arrow
   circle turns amber, like the site's main buttons. Two panels slide open on the
   logo the first time the card scrolls into view. */
export function ProductLogoCard({
  product,
  delay = 0,
  heading: Heading = "h3",
}: {
  product: LogoProduct;
  /** Seconds the curtain waits, so cards in a row open in turn */
  delay?: number;
  /** Title level, to follow the heading the card sits under */
  heading?: "h3" | "h4";
}) {
  const { title, desc, link, eyebrow, logo, darkLogo, squareLogo, icon: Icon, points } = product;
  // Shared platform logos are square, so they need more height than wordmarks
  const logoSize = Icon || squareLogo ? "h-24" : "h-14";
  const logoClass =
    "w-auto max-w-[80%] object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none";

  return (
    <Link
      href={link}
      className={`group flex h-full flex-col rounded-3xl border border-line bg-sheet p-2 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-brand/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
    >
      <span className="relative isolate flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-canvas">
        {/* Grid, strongest at the edges so it never runs behind the logo */}
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(var(--srg-line)_1px,transparent_1px),linear-gradient(90deg,var(--srg-line)_1px,transparent_1px)] bg-[size:28px_28px] bg-center [mask-image:radial-gradient(ellipse_at_center,transparent_35%,black_95%)]"
        />
        {/* Brand tint on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-brand/[0.06] opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
        />
        {/* The title below names the product, so the logo is decorative */}
        {logo && (
          <Image
            src={logo}
            alt=""
            width={200}
            height={60}
            className={`${logoSize} ${logoClass} ${darkLogo ? "dark:hidden" : ""}`}
          />
        )}
        {darkLogo && (
          <Image
            src={darkLogo}
            alt=""
            width={200}
            height={60}
            className={`${logoSize} ${logoClass} hidden dark:block`}
          />
        )}
        {Icon && (
          <>
            {logo && <span aria-hidden="true" className="mx-5 h-10 w-px bg-fg/15" />}
            <span className="grid size-14 place-items-center rounded-2xl border border-line bg-sheet text-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none dark:text-brand-ink">
              <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </>
        )}
        <Curtain delay={delay} />
      </span>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
        {eyebrow && <p className="text-sm text-fg-3">{eyebrow}</p>}
        <div className="mt-1 flex items-center justify-between gap-4">
          <Heading className="text-2xl font-medium tracking-[-0.02em] text-fg">{title}</Heading>
          <span
            aria-hidden="true"
            className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-raised text-fg transition-colors duration-300 group-hover:bg-amber-300 group-hover:text-neutral-900 motion-reduce:transition-none"
          >
            <ArrowUpRight
              size={18}
              strokeWidth={1.75}
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-6 group-hover:translate-x-6 motion-reduce:transition-none"
            />
            <ArrowUpRight
              size={18}
              strokeWidth={1.75}
              className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:transition-none"
            />
          </span>
        </div>
        <p className="mt-3 text-[15px] leading-[24px] text-fg-2">{desc}</p>
        {points && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-6">
            {points.map((p) => (
              <li
                key={p}
                className="flex h-8 items-center rounded-full border border-line px-3 text-sm text-fg-2"
              >
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
