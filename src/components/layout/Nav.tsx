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
    <nav aria-label="Primary" className="flex items-center gap-6">
      {links.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname?.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-sm font-medium transition-colors duration-fast",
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
