export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10 md:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center text-sm text-white/40 md:flex-row md:text-left">
        <p>© {new Date().getFullYear()} Gutenberg Index</p>
        <a
          href="https://www.gutenberg.org"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-white/70"
        >
          gutenberg.org
        </a>
      </div>
    </footer>
  )
}
