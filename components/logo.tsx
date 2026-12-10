import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center">
      <Image
        src="/images/evercare-logo.png"
        alt={`${SITE.name} Agency`}
        width={1062}
        height={306}
        className="h-10 w-auto sm:h-12"
        priority
      />
    </Link>
  );
}
