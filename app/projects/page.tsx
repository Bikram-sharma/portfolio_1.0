import Link from "next/link";

import { ProjectsSection } from "@/components/sections/ProjectsSection";

export default function ProjectsPage() {
  return (
    <div className="obsidian-depth min-h-screen pb-24 md:pb-0">
      <header className="fixed top-0 z-50 w-full border-b border-secondary-container/70 bg-surface-container/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6 md:h-20 md:px-12">
          <div className="flex items-center gap-3">
            {/* <span className="material-symbols-outlined text-primary">menu</span> */}
            <span className="text-sm font-bold tracking-tight text-primary sm:text-base md:text-lg">
              BIKRAM.SHARMA
            </span>
          </div>
          <nav className="hidden items-center gap-7 md:flex">
            <Link
              className="rounded px-3 py-1 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-primary"
              href="/"
            >
              Home
            </Link>
            <Link
              className="rounded px-3 py-1 text-primary transition-colors hover:bg-surface-container-high"
              href="/projects"
            >
              Projects
            </Link>
            <Link
              className="rounded px-3 py-1 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-primary"
              href="/skills"
            >
              Skills
            </Link>
            <Link
              className="rounded px-3 py-1 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-primary"
              href="/contact"
            >
              Contact
            </Link>
          </nav>
          <span className="material-symbols-outlined hidden text-primary sm:inline-block">
            code
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-4 pt-20 pb-16 sm:px-6 md:px-12 md:pt-28">
        <ProjectsSection />
      </main>

      <nav className="fixed right-0 bottom-0 left-0 z-50 flex items-center justify-around border-t border-secondary-container bg-surface-container/90 px-3 py-2.5 backdrop-blur md:hidden">
        <Link
          className="flex flex-col items-center justify-center text-on-surface-variant"
          href="/"
        >
          <span className="material-symbols-outlined">home</span>
          <span className="text-xs">Home</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center rounded-xl bg-primary-container px-4 py-1 text-on-primary-container"
          href="/projects"
        >
          <span className="material-symbols-outlined">terminal</span>
          <span className="text-xs">Projects</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center text-on-surface-variant"
          href="/skills"
        >
          <span className="material-symbols-outlined">psychology</span>
          <span className="text-xs">Skills</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center text-on-surface-variant"
          href="/contact"
        >
          <span className="material-symbols-outlined">alternate_email</span>
          <span className="text-xs">Contact</span>
        </Link>
      </nav>
    </div>
  );
}
