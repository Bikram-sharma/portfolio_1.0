"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/projects", label: "Projects", icon: "terminal" },
  { href: "/skills", label: "Skills", icon: "psychology" },
  { href: "/contact", label: "Contact", icon: "alternate_email" },
] as const;

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-50 flex items-center justify-around border-t border-bd bg-bg/90 px-3 py-2.5 backdrop-blur md:hidden">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex flex-col items-center justify-center rounded-xl px-4 py-1 ${
              isActive ? "bg-fg text-bg" : "text-mid"
            }`}
          >
            <span className="material-symbols-outlined">{link.icon}</span>
            <span className="text-xs">{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
