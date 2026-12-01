
function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-gradient-to-br from-green-950 via-green-800 to-emerald-950 px-6 py-20 text-white"
    >
      {/* Dekorasi latar */}
      <div className="pointer-events-none absolute inset-0 bg-black/10" />

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">

        {/* Badge */}
        <span className="mb-7 inline-block rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold text-emerald-200">
          ✨ Portal Sistem Penjaminan Mutu Internal UIS Batam
        </span>

        {/* Judul utama */}
        <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
          Sistem Informasi Penjaminan Mutu
          <span className="mt-3 block text-emerald-400">
            Universitas Ibnu Sina
          </span>
        </h1>

        {/* Deskripsi */}
        <p className="mx-auto mb-10 max-w-3xl text-base leading-relaxed text-emerald-100 md:text-xl">
          Mengintegrasikan Siklus PPEPP untuk Mewujudkan
          Budaya Mutu Berkelanjutan, Berkarakter, dan
          Berdaya Saing Global di Universitas Ibnu Sina Batam.
        </p>

        {/* Tombol */}
        <div className="mb-16 flex flex-wrap justify-center gap-4">

          <a
            href="#portal-akses"
            className="rounded-xl bg-emerald-400 px-7 py-4 font-bold text-green-950 shadow-lg transition hover:bg-emerald-300"
          >
            Pilih Portal Akses Anda ↓
          </a>

          <a
            href="#ppepp"
            className="rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white transition hover:bg-white/20"
          >
            Pelajari Alur Siklus PPEPP
          </a>

        </div>

        {/* Statistik */}
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-green-950/80 p-6 text-left shadow-2xl md:grid-cols-4">

          <div className="border-l-2 border-emerald-400 pl-4">
            <h2 className="text-3xl font-extrabold">—</h2>
            <p className="mt-2 text-xs uppercase text-emerald-200">
              Total Standar SPMI
            </p>
          </div>

          <div className="border-l-2 border-yellow-400 pl-4">
            <h2 className="text-3xl font-extrabold">—</h2>
            <p className="mt-2 text-xs uppercase text-emerald-200">
              Capaian Mutu
            </p>
          </div>

          <div className="border-l-2 border-emerald-400 pl-4">
            <h2 className="text-3xl font-extrabold">5 Tahap</h2>
            <p className="mt-2 text-xs uppercase text-emerald-200">
              Siklus PPEPP
            </p>
          </div>

          <div className="border-l-2 border-yellow-400 pl-4">
            <h2 className="text-3xl font-extrabold">—</h2>
            <p className="mt-2 text-xs uppercase text-emerald-200">
              Audit Mutu Internal
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;
