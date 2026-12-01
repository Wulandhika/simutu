
function PPEPPSection() {
  const steps = [
    {
      number: "01",
      title: "PENETAPAN",
      description:
        "Perumusan dan pengesahan standar SPMI, indikator mutu, target capaian, serta dokumen kebijakan.",
      output: "Dokumen Standar Mutu",
    },
    {
      number: "02",
      title: "PELAKSANAAN",
      description:
        "Pelaksanaan standar oleh fakultas, program studi, dan unit kerja disertai pencatatan realisasi serta bukti pendukung.",
      output: "Bukti dan Laporan Pelaksanaan",
    },
    {
      number: "03",
      title: "EVALUASI",
      description:
        "Monitoring ketercapaian standar dan pelaksanaan Audit Mutu Internal untuk menemukan kesenjangan serta peluang perbaikan.",
      output: "Laporan Evaluasi dan AMI",
    },
    {
      number: "04",
      title: "PENGENDALIAN",
      description:
        "Pelaksanaan tindakan korektif, Rapat Tinjauan Manajemen, dan verifikasi tindak lanjut hasil evaluasi.",
      output: "Matriks Tindak Lanjut",
    },
    {
      number: "05",
      title: "PENINGKATAN",
      description:
        "Evaluasi efektivitas tindakan perbaikan dan pengusulan peningkatan standar mutu pada periode berikutnya.",
      output: "Usulan Peningkatan Standar",
    },
  ];

  return (
    <section id="ppepp" className="bg-white px-6 pb-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase text-green-800">
            Model Penjaminan Mutu
          </span>

          <h2 className="mt-6 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Alur Proses Siklus PPEPP
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Lima tahapan penjaminan mutu yang saling terhubung
            untuk mendukung peningkatan mutu berkelanjutan.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-xl ${
                index === 2
                  ? "border-emerald-500 bg-green-900 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-900"
              }`}
            >
              <div>
                <span
                  className={`text-3xl font-extrabold ${
                    index === 2
                      ? "text-emerald-300"
                      : "text-green-700"
                  }`}
                >
                  {step.number}
                </span>

                <h3 className="mb-3 mt-5 text-lg font-bold">
                  {step.title}
                </h3>

                <p
                  className={`text-sm leading-relaxed ${
                    index === 2
                      ? "text-emerald-100"
                      : "text-slate-600"
                  }`}
                >
                  {step.description}
                </p>
              </div>

              <div
                className={`mt-6 rounded-lg p-3 text-xs font-semibold ${
                  index === 2
                    ? "bg-emerald-300 text-green-950"
                    : "bg-emerald-100 text-green-900"
                }`}
              >
                Output: {step.output}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default PPEPPSection;
