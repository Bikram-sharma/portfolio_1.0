export function SiteFooter() {
  return (
    <footer className="mx-auto hidden w-full max-w-[1200px] items-center justify-between border-t border-bd px-12 py-10 text-sm text-mid md:flex">
      <div className="flex items-center gap-4 font-mono">
        <span className="font-medium text-fg">Bikram Sharma</span>
        <span className="opacity-40">|</span>
        <span>{new Date().getFullYear()}</span>
      </div>
      <div className="flex gap-8">
        <a
          className="transition-colors hover:text-fg"
          href="https://github.com/Bikram-sharma"
          target="_blank"
          rel="noopener noreferrer"
        >
          Github
        </a>
        <a
          className="transition-colors hover:text-fg"
          href="https://www.linkedin.com/in/bikram-sharma-16b3a5170/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a className="transition-colors hover:text-fg" href="#">
          X / Twitter
        </a>
      </div>
    </footer>
  );
}
