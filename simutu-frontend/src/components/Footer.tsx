
function Footer() {
  return (
    <footer
      id="footer-links"
      className="bg-[#062316] px-6 pt-16 text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">

        {/* Identitas SIMUTU */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-700 font-bold">
              UIS
            </div>

            <div>
              <h3 className="font-extrabold">
                SIMUTU UIS
              </h3>
              <p className="text-xs text-emerald-300">
                Universitas Ibnu Sina Batam
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-emerald-100/80">
            Sistem Informasi Penjaminan Mutu
            untuk mendukung penerapan siklus
            PPEPP dan peningkatan budaya mutu
            secara berkelanjutan.
          </p>
        </div>

        {/* PPEPP */}
        <div>
          <h3 className="mb-5 font-bold">
            SIKLUS PPEPP
          </h3>

          <ul className="space-y-3 text-sm text-emerald-100/80">
            <li>Penetapan Standar</li>
            <li>Pelaksanaan Standar</li>
            <li>Evaluasi Standar</li>
            <li>Pengendalian Standar</li>
            <li>Peningkatan Standar</li>
          </ul>
        </div>

        {/* Menu */}
        <div>
          <h3 className="mb-5 font-bold">
            MENU WEBSITE
          </h3>

          <ul className="space-y-3 text-sm text-emerald-100/80">
            <li>
              <a href="#beranda" className="hover:text-white">
                Beranda
              </a>
            </li>
            <li>
              <a href="#tentang" className="hover:text-white">
                Tentang SIMUTU
              </a>
            </li>
            <li>
              <a href="#ppepp" className="hover:text-white">
                Siklus PPEPP
              </a>
            </li>
            <li>
              <a href="#agenda-mutu" className="hover:text-white">
                Agenda Mutu
              </a>
            </li>
            <li>
              <a href="#portal-akses" className="hover:text-white">
                Portal Akses
              </a>
            </li>
          </ul>
        </div>

        {/* Bantuan */}
        <div>
          <h3 className="mb-5 font-bold">
            PUSAT BANTUAN
          </h3>

          <p className="mb-5 text-sm leading-relaxed text-emerald-100/80">
            Informasi penggunaan sistem,
            panduan pengisian standar mutu,
            dan kegiatan penjaminan mutu.
          </p>

          <span className="inline-block rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold">
            Universitas Ibnu Sina Batam
          </span>
        </div>

      </div>

      <div className="mx-auto max-w-7xl border-t border-emerald-800 py-6 text-center text-xs text-emerald-200/70">
        © {new Date().getFullYear()} SIMUTU UIS —
        Universitas Ibnu Sina Batam
      </div>
    </footer>
  );
}

export default Footer;
