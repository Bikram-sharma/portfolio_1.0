import Link from "next/link";

import { TypewriterText } from "@/components/TypewriterText";

export default function Home() {
  return (
    <div className="obsidian-depth min-h-screen pb-24 md:pb-0">
      <header className="fixed top-0 z-50 w-full border-b border-secondary-container/70 bg-surface-container/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6 md:h-20 md:px-12">
          <span className="text-sm font-bold tracking-tight text-primary sm:text-base md:text-lg">
            BIKRAM.SHARMA
          </span>
          <nav className="hidden items-center gap-7 md:flex">
            <Link
              className="rounded px-3 py-1 text-primary transition-colors hover:bg-surface-container-high"
              href="/"
            >
              Home
            </Link>
            <Link
              className="rounded px-3 py-1 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-primary"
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
        <section
          id="home"
          className="grid grid-cols-1 gap-8 py-12 sm:gap-10 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20"
        >
          <div className="space-y-6 sm:space-y-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-r-lg border-l-2 border-primary px-3 py-1">
              <span className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
                Available for Hire
              </span>
            </div>
            <h1 className="max-w-3xl text-4xl leading-tight font-extrabold tracking-tight text-on-background sm:text-5xl md:text-6xl lg:text-7xl">
              Engineering <span className="text-primary">Impact</span> Through
              Code.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
              Software Engineer transitioning from a four-year career as a Land
              Surveyor. Passionate about building responsive, scalable, and
              user-friendly web applications.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
              <button className="red-pulse w-full rounded-lg bg-primary-container px-6 py-3.5 text-base font-semibold text-white transition-all active:scale-95 sm:w-auto sm:px-8 sm:py-4 sm:text-lg">
                View Work
              </button>
              <button className="border-glow w-full rounded-lg border border-white/20 bg-transparent px-6 py-3.5 text-base font-semibold text-white transition-all active:scale-95 sm:w-auto sm:px-8 sm:py-4 sm:text-lg">
                Download CV
              </button>
            </div>
          </div>

          <div className="group relative lg:col-span-5">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-transparent opacity-50 blur-2xl transition duration-1000 group-hover:opacity-75" />
            <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-surface-container-lowest shadow-2xl">
              <div className="terminal-header flex items-center gap-2 border-b border-slate-800 px-4 py-3">
                <div className="h-3 w-3 rounded-full bg-red-600" />
                <div className="h-3 w-3 rounded-full bg-amber-400" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-4 font-mono text-xs text-on-surface-variant/60">
                  bash - 80x24
                </span>
              </div>
              <div className="space-y-2 overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
                <div className="flex gap-2">
                  <span className="text-primary">➜</span>
                  <span className="text-blue-200">~</span>
                  <span className="text-on-background">whoami</span>
                </div>
                <div className="text-on-surface-variant">
                  Hello World, I&apos;m Bikram Sharma
                </div>
                <div className="flex gap-2 pt-2">
                  <span className="text-primary">➜</span>
                  <span className="text-blue-200">~</span>
                  <span className="text-on-background">skills --list</span>
                </div>
                <div className="grid grid-cols-1 gap-x-4 gap-y-1 text-on-surface-variant sm:grid-cols-2">
                  <div>- JavaScript / React</div>
                  <div>- Next.js / Elixir</div>
                  <div>- Phoenix Framework</div>
                  <div>- Python / SQL</div>
                </div>
                <div className="flex gap-2 pt-2">
                  <span className="text-primary">➜</span>
                  <span className="text-blue-200">~</span>
                  <span className="inline-flex text-on-background">
                    <TypewriterText
                      phrases={[
                        "precision_enabled",
                        "initializing_portfolio",
                        "loading_experience",
                        "fetching_skills",
                        "connection_established",
                      ]}
                    />
                    <span className="cursor-blink">_</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
          <article className="rounded-xl border border-slate-800 bg-surface-container p-6">
            <span className="text-4xl font-bold text-primary md:text-5xl">
              8+
            </span>
            <p className="mt-1 font-mono text-xs tracking-[0.2em] text-on-surface-variant uppercase">
              Years Exp.
            </p>
          </article>
          <article className="rounded-xl border border-slate-800 bg-surface-container p-6">
            <span className="text-3xl font-semibold text-primary">
              Precision
            </span>
            <p className="mt-1 font-mono text-xs tracking-[0.2em] text-on-surface-variant uppercase">
              Focused Build
            </p>
          </article>
          <article className="rounded-xl border border-slate-800 bg-surface-container p-6 md:col-span-2">
            <h3 className="text-3xl font-semibold text-primary">
              Technical Rigor
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant sm:text-base">
              Leveraging four years of precision measurement expertise from Land
              Surveying into high-fidelity software engineering and scalability.
            </p>
          </article>
        </section>

        <section className="grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute -inset-4 rotate-3 rounded-2xl border border-primary/20" />
              <div className="absolute -inset-4 -rotate-3 rounded-2xl border border-slate-800" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Bikram Sharma - Software Engineer"
                className="relative z-10 h-full w-full rounded-xl object-cover grayscale transition-all duration-700 hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAJ0kTEZQ8DQCDX10eyCCvAtWWssJgeWfacmbBPyuVXKGiIZ-2BBmAOaE09TlDTyFx__EwZt72shobAg7NcGAKxLVCa3JH48WRkUed4hxuY5P7RicI9SgPecLoB4uWGv-pNWBZpC7KEXxrcGzOUIbiTGKZmOIpKv4PrzfxYXTk8--YQU4_enOn4Ou6E6BKTONP5TpCa8M4gJc4cKf3kQkZ61mhbRVCVlsSYVjMs1CR9cdDG3x51DamRxDGuu73A1M00mg_px0MlYA"
              />
            </div>
          </div>
          <div className="order-1 space-y-6 lg:order-2">
            <h2 className="text-3xl font-bold text-on-background md:text-5xl">
              Architecting <span className="text-primary">Scalable</span>{" "}
              Solutions
            </h2>
            <p className="text-base leading-relaxed text-on-surface-variant sm:text-lg">
              My approach to software is rooted in clean architecture and
              performance. I believe that code is a craft that requires both
              technical precision and creative problem-solving, a mindset
              I&apos;ve carried from my background in precision surveying.
            </p>
            <div className="space-y-4">
              <div className="rounded-lg border border-slate-800 bg-surface-container-low p-4">
                <h4 className="text-xl font-semibold text-on-background">
                  Modern Web Stack
                </h4>
                <p className="mt-1 text-on-surface-variant">
                  Building robust applications with React, Next.js, and Elixir
                  for seamless user experiences.
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-surface-container-low p-4">
                <h4 className="text-xl font-semibold text-on-background">
                  Precision Engineering
                </h4>
                <p className="mt-1 text-on-surface-variant">
                  Applying structural accuracy and systematic problem-solving to
                  every line of code.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-2xl border border-slate-700 bg-surface-container-highest p-6 text-center sm:p-10 md:p-16">
          <h2 className="text-3xl font-extrabold text-on-background sm:text-4xl md:text-6xl">
            Ready to build the <span className="text-primary">future</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base md:text-lg">
            I&apos;m currently accepting new projects and consulting
            opportunities. Let&apos;s discuss how we can bring your vision to
            life with world-class engineering and precision.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="red-pulse w-full max-w-xs rounded-lg bg-primary-container px-8 py-4 text-lg font-semibold text-white sm:w-auto">
              Start a Project
            </button>
            <button className="border-glow w-full max-w-xs rounded-lg border border-white/20 px-8 py-4 text-lg font-semibold text-white sm:w-auto">
              View Case Studies
            </button>
          </div>
        </section>
      </main>

      <nav className="fixed right-0 bottom-0 left-0 z-50 flex items-center justify-around border-t border-secondary-container bg-surface-container/90 px-3 py-2.5 backdrop-blur md:hidden">
        <Link
          className="flex flex-col items-center justify-center rounded-xl bg-primary-container px-4 py-1 text-on-primary-container"
          href="/"
        >
          <span className="material-symbols-outlined">home</span>
          <span className="text-xs">Home</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center text-on-surface-variant"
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

      <footer className="mx-auto hidden w-full max-w-[1200px] items-center justify-between border-t border-slate-800/50 px-12 py-10 text-sm text-on-surface-variant md:flex">
        <div className="flex items-center gap-4 font-mono">
          <span className="font-bold text-primary">BIKRAM.SHARMA</span>
          <span className="opacity-40">|</span>
          <span>2026 Built With Precision</span>
        </div>
        <div className="flex gap-8">
          <a className="hover:text-primary" href="#">
            Github
          </a>
          <a className="hover:text-primary" href="#">
            LinkedIn
          </a>
          <a className="hover:text-primary" href="#">
            X / Twitter
          </a>
        </div>
      </footer>
    </div>
  );
}
