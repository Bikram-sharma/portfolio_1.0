export function HomeSection() {
  return (
    <section id="home" className="grid grid-cols-1 gap-8 py-12 sm:gap-10 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
      <div className="space-y-6 sm:space-y-8 lg:col-span-7">
        <div className="inline-flex items-center gap-2 rounded-r-lg border-l-2 border-primary px-3 py-1">
          <span className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
            Available for Hire
          </span>
        </div>
        <h1 className="max-w-3xl text-4xl leading-tight font-extrabold tracking-tight text-on-background sm:text-5xl md:text-6xl lg:text-7xl">
          Engineering <span className="text-primary">Impact</span> Through Code.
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
                <span>initializing_portfolio</span>
                <span className="cursor-blink">_</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
