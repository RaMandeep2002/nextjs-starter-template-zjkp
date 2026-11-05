

import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="SRG Digi World home"
      className="group inline-flex items-center gap-2.5"
    >
      <Image
        src="https://personal1234-development.zohostratus.in/main.png"
        alt="SRG Digi World"
        width={144}
        height={56}
        className="h-14 w-auto dark:hidden"
        priority
      />
      <Image
        src="https://personal1234-development.zohostratus.in/logo%20%281%29.png"
        alt="SRG Digi World"
        width={144}
        height={56}
        className="hidden h-14 w-auto dark:block"
        priority
      />
    </Link>
  );
}