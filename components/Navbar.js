// components/Navbar.js
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20">
      <nav className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between px-6 pt-6 text-base sm:text-lg font-semibold text-white tracking-[0.12em]">


        <Link href="/" className="hover:opacity-80">
          Etusivu
        </Link>
        <Link href="/hinnat" className="hover:opacity-80">
          Hieronnat ja hinnat
        </Link>
        <Link href="/tuotteet" className="hover:opacity-80">
          Tuotteet
        </Link>
        <a
          href="https://toinennettikauppasi.fi"
          target="_blank"
          rel="noreferrer"
          className="hover:opacity-80"
        >
          Toinennettikauppasi.fi
        </a>
      </nav>

      {/* Pelkkä viiva navin alle */}
      <div className="pointer-events-none mx-auto mt-4 h-px max-w-5xl bg-white/70" />
    </header>
  );
}
