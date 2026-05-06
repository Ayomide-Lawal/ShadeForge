"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/forge", label: "Forge" },
  { href: "/vault", label: "Vault" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-6">
      {links.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname?.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-sm text-sm font-medium transition-colors duration-fast",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge",
              isActive
                ? "text-forge"
                : "text-mist hover:text-ghost",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
