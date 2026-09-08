"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/ThemeToggle";
import { navLinks } from "@/lib/portfolio";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-bd bg-bg/76 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 md:h-16 md:px-12">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-sm font-medium tracking-[-0.012em] text-fg"
        >
          <span className="grid size-[23px] place-items-center rounded-md border border-bd-2 font-mono text-[11px] text-mid">
            B
          </span>
          <span className="hidden sm:inline">Bikram Sharma</span>
        </Link>
        <nav className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-2.5 py-1.5 text-[13.5px] transition-colors hover:bg-card-2 hover:text-fg ${
                  isActive ? "text-fg" : "text-mid"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>
        <div className="md:hidden">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
