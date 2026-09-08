import Link from "next/link";

import { TypewriterText } from "@/components/TypewriterText";
import { resumeUrl } from "@/lib/portfolio";

export function HomeSection() {
  return (
    <>
      <section className="grid grid-cols-1 gap-8 py-12 sm:gap-10 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="space-y-6 sm:space-y-8 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-r-lg border-l-2 border-fg px-3 py-1">
            <span className="font-mono text-xs tracking-[0.2em] text-mid uppercase">
              Available for Hire
            </span>
          </div>
          <h1 className="max-w-3xl text-4xl leading-tight font-semibold tracking-[-0.038em] text-fg sm:text-5xl md:text-6xl lg:text-7xl">
            Engineering Impact Through Code.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-mid sm:text-lg">
            Software Engineer transitioning from a four-year career as a Land
            Surveyor. Passionate about building responsive, scalable, and
            user-friendly web applications.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              href="/projects"
              className="w-full rounded-lg border border-fg bg-fg px-6 py-3.5 text-center text-base font-medium text-bg transition-opacity hover:opacity-90 active:scale-95 sm:w-auto sm:px-8 sm:py-4 sm:text-lg"
            >
              View Work
            </Link>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-lg border border-bd bg-transparent px-6 py-3.5 text-center text-base font-medium text-fg transition-colors hover:bg-card-2 active:scale-95 sm:w-auto sm:px-8 sm:py-4 sm:text-lg"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="group relative lg:col-span-5">
          <div className="relative overflow-hidden rounded-xl border border-bd bg-card shadow-2xl">
            <div className="flex items-center gap-2 border-b border-bd bg-card-2 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-red-600" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-green-500" />
              <span className="ml-4 font-mono text-xs text-dim">bash - 80x24</span>
            </div>
            <div className="space-y-2 overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
              <div className="flex gap-2">
                <span className="text-mid">➜</span>
                <span className="text-dim">~</span>
                <span className="text-fg">whoami</span>
              </div>
              <div className="text-mid">Hello World, I&apos;m Bikram Sharma</div>
              <div className="flex gap-2 pt-2">
                <span className="text-mid">➜</span>
                <span className="text-dim">~</span>
                <span className="text-fg">skills --list</span>
              </div>
              <div className="grid grid-cols-1 gap-x-4 gap-y-1 text-mid sm:grid-cols-2">
                <div>- JavaScript / React</div>
                <div>- Next.js / Elixir</div>
                <div>- Phoenix Framework</div>
                <div>- Python / SQL</div>
              </div>
              <div className="flex gap-2 pt-2">
                <span className="text-mid">➜</span>
                <span className="text-dim">~</span>
                <span className="inline-flex text-fg">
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
        <article className="rounded-xl border border-bd bg-card p-6">
          <span className="text-4xl font-semibold text-fg md:text-5xl">8+</span>
          <p className="mt-1 font-mono text-xs tracking-[0.2em] text-dim uppercase">
            Years Exp.
          </p>
        </article>
        <article className="rounded-xl border border-bd bg-card p-6">
          <span className="text-3xl font-semibold text-fg">Precision</span>
          <p className="mt-1 font-mono text-xs tracking-[0.2em] text-dim uppercase">
            Focused Build
          </p>
        </article>
        <article className="rounded-xl border border-bd bg-card p-6 md:col-span-2">
          <h3 className="text-3xl font-semibold text-fg">Technical Rigor</h3>
          <p className="mt-2 text-sm leading-relaxed text-mid sm:text-base">
            Leveraging four years of precision measurement expertise from Land
            Surveying into high-fidelity software engineering and scalability.
          </p>
        </article>
      </section>

      <section className="grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute -inset-4 rotate-3 rounded-2xl border border-bd-2" />
            <div className="absolute -inset-4 -rotate-3 rounded-2xl border border-bd" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Bikram Sharma - Software Engineer"
              className="relative z-10 h-full w-full rounded-xl object-cover grayscale transition-all duration-700 hover:grayscale-0"
              src="/profile.png"
            />
          </div>
        </div>
        <div className="order-1 space-y-6 lg:order-2">
          <h2 className="text-3xl font-semibold tracking-[-0.028em] text-fg md:text-5xl">
            Architecting Scalable Solutions
          </h2>
          <p className="text-base leading-relaxed text-mid sm:text-lg">
            My approach to software is rooted in clean architecture and
            performance. I believe that code is a craft that requires both
            technical precision and creative problem-solving, a mindset
            I&apos;ve carried from my background in precision surveying.
          </p>
          <div className="space-y-4">
            <div className="rounded-lg border border-bd bg-card p-4">
              <h4 className="text-xl font-semibold text-fg">Modern Web Stack</h4>
              <p className="mt-1 text-mid">
                Building robust applications with React, Next.js, and Elixir for
                seamless user experiences.
              </p>
            </div>
            <div className="rounded-lg border border-bd bg-card p-4">
              <h4 className="text-xl font-semibold text-fg">
                Precision Engineering
              </h4>
              <p className="mt-1 text-mid">
                Applying structural accuracy and systematic problem-solving to
                every line of code.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-2xl border border-bd bg-card p-6 text-center sm:p-10 md:p-16">
        <h2 className="text-3xl font-semibold tracking-[-0.028em] text-fg sm:text-4xl md:text-6xl">
          Ready to build the future?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-mid sm:text-base md:text-lg">
          I&apos;m currently accepting new projects and consulting opportunities.
          Let&apos;s discuss how we can bring your vision to life with
          world-class engineering and precision.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="w-full max-w-xs rounded-lg border border-fg bg-fg px-8 py-4 text-lg font-medium text-bg transition-opacity hover:opacity-90"
          >
            Start a Project
          </Link>
          <Link
            href="/projects"
            className="w-full max-w-xs rounded-lg border border-bd px-8 py-4 text-lg font-medium text-fg transition-colors hover:bg-card-2"
          >
            View Case Studies
          </Link>
        </div>
      </section>
    </>
  );
}
