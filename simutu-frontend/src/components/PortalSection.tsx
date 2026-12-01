
import { useState } from "react";

const portals = [
  {
    name: "LPMI / Penjaminan Mutu",
    category: "Lembaga Sentral",
    description:
      "Pengelolaan standar SPMI, Audit Mutu Internal, dan monitoring seluruh siklus PPEPP.",
    icon: "🛡️",
  },
  {
    name: "Bagian Keuangan",
    category: "Unit Kerja",
    description:
      "Monitoring pemenuhan standar mutu tata kelola keuangan universitas.",
    icon: "💼",
  },
  {
    name: "Bagian Aset & Sarpras",
    category: "Unit Kerja",
    description:
      "Pengelolaan standar sarana, prasarana, dan fasilitas universitas.",
    icon: "🏢",
  },
  {
    name: "Fakultas Sains & Teknologi",
    category: "Fakultas",
    description:
      "Pelaksanaan dan evaluasi standar mutu pendidikan, penelitian, dan pengabdian.",
    icon: "💻",
  },
  {
    name: "Fakultas Ekonomi & Bisnis",
    category: "Fakultas",
    description:
      "Monitoring standar mutu akademik dan pelaksanaan tridharma.",
    icon: "📈",
  },
  {
    name: "Fakultas Hukum",
    category: "Fakultas",
    description:
      "Pengendalian mutu akademik, penelitian, dan pengabdian.",
    icon: "⚖️",
  },
  {
    name: "Fakultas Kedokteran",
    category: "Fakultas",
    description:
      "Monitoring standar mutu pembelajaran dan pendidikan profesi.",
    icon: "🩺",
  },
  {
    name: "Program Pascasarjana",
    category: "Pascasarjana",
    description:
      "Pengelolaan standar mutu pendidikan dan penelitian pascasarjana.",
    icon: "🎓",
  },
  {
    name: "Auditor Internal",
    category: "Audit Mutu",
    description:
      "Pelaksanaan audit, pencatatan temuan, dan verifikasi tindak lanjut.",
    icon: "📋",
  },
];

function PortalSection() {
  const [search, setSearch] = useState("");

  const filteredPortals = portals.filter((portal) =>
    `${portal.name} ${portal.category}`
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  return (
    <section
      id="portal-akses"
      className="bg-slate-50 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold text-green-800">
            SISTEM INFORMASI PENJAMINAN MUTU
          </span>

          <h2 className="mt-6 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Pilih Portal Akses Anda
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Pilih unit kerja, fakultas, atau auditor untuk
            mengakses layanan penjaminan mutu SIMUTU UIS.
          </p>
        </div>

        <div className="mx-auto mb-12 max-w-2xl">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Cari fakultas atau unit kerja..."
            aria-label="Cari portal akses"
            className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 outline-none focus:border-green-700 focus:ring-2 focus:ring-emerald-100"
          />

          <p className="mt-2 text-right text-xs text-slate-500">
            {filteredPortals.length} portal ditemukan
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPortals.map((portal) => (
            <div
              key={portal.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-green-600 hover:shadow-xl"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
                    {portal.icon}
                  </div>

                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-green-800">
                    {portal.category}
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-bold text-slate-900">
                  {portal.name}
                </h3>

                <p className="mb-6 text-sm leading-relaxed text-slate-600">
                  {portal.description}
                </p>
              </div>

              <button
                type="button"
                disabled
                title="Fitur login belum diintegrasikan"
                className="flex w-full cursor-not-allowed items-center justify-between rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white opacity-70"
              >
                <span>Masuk ke Portal</span>
                <span>→</span>
              </button>
            </div>
          ))}
        </div>

        {filteredPortals.length === 0 && (
          <p className="py-12 text-center text-slate-500">
            Tidak ada portal yang sesuai dengan pencarian.
          </p>
        )}

        <div className="mx-auto mt-12 max-w-3xl rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
          <p className="font-semibold text-green-900">
            🔒 Autentikasi dan Hak Akses Terpusat
          </p>
          <p className="mt-2 text-sm text-green-800">
            Fitur login sedang dikembangkan dan nantinya
            akan dihubungkan dengan backend SIMUTU UIS.
          </p>
        </div>

        <p className="mt-5 text-center text-xs text-slate-500">
          Daftar portal merupakan rancangan awal dan perlu
          disesuaikan dengan struktur organisasi resmi UIS.
        </p>
      </div>
    </section>
  );
}

export default PortalSection;
