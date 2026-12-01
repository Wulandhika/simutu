
const agendas = [
  {
    date: "12 NOV 2026",
    category: "AUDIT INTERNAL",
    title: "Audit Mutu Internal (AMI)",
    description:
      "Kegiatan audit mutu internal fakultas dan program studi.",
    location: "Ruang Audit LPMI",
    status: "Contoh Agenda",
  },
  {
    date: "15 NOV 2026",
    category: "RAPAT PIMPINAN",
    title: "Rapat Tinjauan Manajemen (RTM)",
    description:
      "Evaluasi hasil audit dan penyusunan rencana tindak lanjut.",
    location: "Ruang Rapat Rektorat",
    status: "Contoh Agenda",
  },
  {
    date: "20 NOV 2026",
    category: "PENETAPAN",
    title: "Finalisasi Revisi Standar SPMI",
    description:
      "Pembahasan dan penyelarasan dokumen standar mutu.",
    location: "Auditorium Universitas",
    status: "Contoh Agenda",
  },
];

function AgendaSection() {
  return (
    <section
      id="agenda-mutu"
      className="bg-slate-50 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase text-green-800">
            Agenda Mutu Institusi
          </span>

          <h2 className="mt-6 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Agenda Mutu Terdekat
          </h2>

          <p className="mt-4 text-slate-600">
            Informasi jadwal kegiatan penjaminan mutu
            Universitas Ibnu Sina Batam.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {agendas.map((agenda) => (
            <div
              key={agenda.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-emerald-100 px-3 py-2 text-xs font-bold text-green-800">
                  {agenda.date}
                </span>

                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                  {agenda.status}
                </span>
              </div>

              <p className="mb-2 text-xs font-semibold tracking-widest text-slate-400">
                {agenda.category}
              </p>

              <h3 className="mb-3 text-lg font-bold text-slate-900">
                {agenda.title}
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-slate-600">
                {agenda.description}
              </p>

              <div className="border-t border-slate-100 pt-4 text-xs font-semibold text-green-700">
                📍 {agenda.location}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Agenda di atas adalah data simulasi untuk pengembangan tampilan.
        </p>
      </div>
    </section>
  );
}

export default AgendaSection;
