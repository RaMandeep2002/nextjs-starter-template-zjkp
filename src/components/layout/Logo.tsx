import Link from "next/link";
import Image from "next/image";

export function Logo() {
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
        className="h-10 w-auto sm:h-11 dark:hidden"
        priority
      />
      {/* Dark mode */}
      <Image
        src="https://personal1234-development.zohostratus.in/logo%20%281%29.png"
        alt="SRG Digi World"
        width={144}
        height={56}
        className="hidden h-10 w-auto sm:h-11 dark:block"
        priority
      />
    </Link>
  );
}
