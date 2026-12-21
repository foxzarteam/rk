import Image from "next/image";
import Link from "next/link";

import { COMPANY_NAME } from "@/lib/company";
import { cn } from "@/lib/utils";

const sizes = {
  nav: "h-11 w-auto sm:h-12 lg:h-14",
  menu: "h-12 w-auto",
  footer: "h-14 w-auto sm:h-16",
  auth: "h-16 w-auto sm:h-20",
  contact: "mx-auto h-20 w-auto sm:h-24",
} as const;

export default function Logo({
  variant = "nav",
  className,
  priority = false,
}: {
  variant?: keyof typeof sizes;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${COMPANY_NAME} home`}
      className={cn("inline-flex min-w-0 shrink-0 items-center", className)}
    >
      <Image
        src="/images/logo.webp"
        alt={COMPANY_NAME}
        width={960}
        height={240}
        sizes="(max-width: 640px) 150px, 190px"
        priority={priority}
        className={cn("max-w-full object-contain", sizes[variant])}
      />
    </Link>
  );
}
