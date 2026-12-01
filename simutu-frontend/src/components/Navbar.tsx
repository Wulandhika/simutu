
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { label: "Beranda", href: "#beranda" },
  { label: "Standar SPMI", href: "#tentang" },
  { label: "Siklus PPEPP", href: "#ppepp" },
  { label: "Agenda Mutu", href: "#agenda-mutu" },
  { label: "Portal Akses", href: "#portal-akses" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Jika bukan di halaman utama, arahkan ke "/#section"
  const getHref = (hash: string) => {
    return location.pathname === "/" ? hash : `/${hash}`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* LOGO DAN IDENTITAS */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-green-700 to-green-950 text-lg font-extrabold text-white shadow-md">
            UIS
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                SIMUTU UIS
              </span>

              <span className="hidden rounded-md bg-emerald-100 px-2 py-1 text-[10px] font-bold text-green-800 sm:inline-block">
                SPMI
              </span>
            </div>

            <span className="text-xs font-medium text-slate-500">
              Universitas Ibnu Sina Batam
            </span>
          </div>
        </Link>

        {/* NAVIGASI DESKTOP */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={getHref(item.href)}
              className="whitespace-nowrap text-sm font-semibold text-slate-700 transition-colors hover:text-green-700 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-green-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* AKSI KANAN */}
        <div className="flex items-center gap-3">

          {/* TOMBOL LOGIN */}
          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F7A3F] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#0b4e28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 sm:px-5"
          >
            <span>Login</span>
            <span aria-hidden="true">→</span>
          </Link>

          {/* TOMBOL MENU MOBILE */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 lg:hidden"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* MENU MOBILE */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi mobile"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={getHref(item.href)}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-green-800"
              >
                {item.label}
              </a>
            ))}

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-lg bg-green-700 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-green-800"
            >
              Masuk ke Sistem →
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
