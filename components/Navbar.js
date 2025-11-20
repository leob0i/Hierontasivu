"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = () => setMobileOpen((prev) => !prev);
  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20">
      {/* DESKTOP-NAVI – alkuperäinen, näkyy vain md+ */}
      <nav className="pointer-events-auto mx-auto hidden max-w-6xl items-center justify-between px-6 pt-6 text-base sm:text-lg font-semibold text-white tracking-[0.12em] md:flex">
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

      {/* MOBIILI – bränditeksti vasemmalle, valikko-nappi oikealle */}
      <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between px-4 pt-4 md:hidden">
        <Link
          href="/"
          onClick={closeMobile}
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90"
        >
          Hieronta Matti Partio
        </Link>

        <button
          type="button"
          onClick={toggleMobile}
          className="inline-flex items-center justify-center rounded-full border border-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
          aria-label="Avaa valikko"
        >
          {mobileOpen ? "Sulje" : "Valikko"}
        </button>
      </div>

      {/* Ohut viiva navin alle – sama kuin ennen */}
      <div className="pointer-events-none mx-auto mt-4 h-px max-w-5xl bg-white/70" />

      {/* MOBIILI-MENU – avautuu napista, linkit allekkain */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-6xl px-4 pb-3 md:hidden">
          <div className="divide-y divide-white/10 rounded-2xl bg-black/60 backdrop-blur-sm">
            <Link
              href="/"
              onClick={closeMobile}
              className="block px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-white/5"
            >
              Etusivu
            </Link>
            <Link
              href="/hinnat"
              onClick={closeMobile}
              className="block px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-white/5"
            >
              Hieronnat ja hinnat
            </Link>
            <Link
              href="/tuotteet"
              onClick={closeMobile}
              className="block px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-white/5"
            >
              Tuotteet
            </Link>
            <a
              href="https://toinennettikauppasi.fi"
              target="_blank"
              rel="noreferrer"
              onClick={closeMobile}
              className="block px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-white/5"
            >
              Toinennettikauppasi.fi
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
