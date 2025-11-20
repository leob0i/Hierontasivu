// components/Footer.js
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-black py-4 text-slate-100">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 text-xs sm:text-sm">
        {/* VASEN BLOKKI: nimi + yhteystiedot kompaktisti */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
          {/* Nimi + copyright */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold sm:text-base">
              Matti Partio
            </span>
            <span className="hidden text-[10px] text-slate-400 sm:inline">
              © {year} Hieroja Matti Partio
            </span>
          </div>

          {/* Yhteystiedot – pientä tekstiä, Matti Partion oikealla puolella */}
          <div className="mt-1 flex flex-col text-[11px] text-slate-300 sm:mt-0 sm:flex-row sm:gap-4">
            <span>Puh: 045 123 456 79</span>
            <span>MattiPartio@gmail.com</span>
          </div>

          {/* Mobiilissa copyright omalle riville alas */}
          <p className="mt-1 text-[10px] text-slate-500 sm:hidden">
            © {year} Hieroja Matti Partio
          </p>
        </div>

        {/* OIKEA BLOKKI: some-ikonit */}
        <div className="ml-4 flex gap-3">
          {/* Instagram */}
          <a
            href="https://www.instagram.com/omatunnus" // ← oma linkki
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition group-hover:scale-105">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#E4405F] group-hover:text-[#E1306C]"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  ry="5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
              </svg>
            </div>
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/omasivu" // ← oma linkki
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition group-hover:scale-105">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#1877F2] group-hover:text-[#1459B8]"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.5L18 10h-4V7a1 1 0 0 1 1-1h3V2z" />
              </svg>
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}
