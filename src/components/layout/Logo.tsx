import Link from "next/link";
import Image from "next/image";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="SRG Digi World home"
      className="group inline-flex items-center gap-2.5"
    >
      <Image
        src= "https://personal1234-development.zohostratus.in/main.png"
        alt="SRG Digi World"
        width={144}
        height={36}
        className="h-14 w-auto"
        priority
      />
    </Link>
  );
}