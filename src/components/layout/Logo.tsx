import Link from "@/components/ui/Link";
import Image from "next/image";

/* `size` sets the image height; width follows the logo's aspect ratio. */
export function Logo({ size = "h-10 sm:h-11" }: { size?: string }) {
  return (
    <Link
      href="/"
      aria-label="SRG Digi World home"
      className="inline-flex items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      {/* Light mode */}
      <Image
        src="https://personal1234-development.zohostratus.in/main.png"
        alt="SRG Digi World"
        width={144}
        height={56}
        className={`${size} w-auto dark:hidden`}
        priority
      />
      {/* Dark mode */}
      <Image
        src="https://personal1234-development.zohostratus.in/logo%20%281%29.png"
        alt="SRG Digi World"
        width={144}
        height={56}
        className={`hidden ${size} w-auto dark:block`}
        priority
      />
    </Link>
  );
}
