
function AboutSection() {
  const features = [
    {
      icon: "✓",
      title: "Berbasis Standar SPMI & SN-Dikti",
      description:
        "Pengelolaan standar penjaminan mutu internal yang terintegrasi dengan kebijakan dan indikator mutu universitas.",
    },
    {
      icon: "↻",
      title: "Siklus PPEPP Terintegrasi",
      description:
        "Penelusuran proses mutu mulai dari Penetapan, Pelaksanaan, Evaluasi, Pengendalian, hingga Peningkatan.",
    },
    {
      icon: "▥",
      title: "Monitoring & Evaluasi Digital",
      description:
        "Mendukung audit mutu internal, evaluasi capaian standar, dan tindak lanjut hasil evaluasi secara terstruktur.",
    },
  ];

  return (
    <section id="tentang" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase text-green-800">
            Tentang Sistem Mutu
          </span>

          <h2 className="mt-6 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Fondasi Transformasi Budaya Mutu Akademik
            Universitas Ibnu Sina
          </h2>

          <p className="mt-5 text-slate-600">
            SIMUTU UIS merupakan sistem informasi untuk membantu
            pengelolaan, pengendalian, evaluasi, dan peningkatan
            mutu pendidikan tinggi di Universitas Ibnu Sina Batam.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-2xl font-bold text-green-800">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default AboutSection;
