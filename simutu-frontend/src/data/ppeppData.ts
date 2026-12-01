export type ActivityStatus =
  | "Selesai"
  | "Dalam Proses"
  | "Terjadwal";

export interface PPEPPActivity {
  id: string;
  title: string;
  unit: string;
  description: string;
  status: ActivityStatus;
}

export interface PPEPPDocument {
  title: string;
  description: string;
  url?: string;
}

export interface PPEPPStage {
  id: string;
  number: string;
  stage: string;
  icon: string;
  title: string;
  description: string;
  output: string;
  active: boolean;
  activities: PPEPPActivity[];
  documents: PPEPPDocument[];
}

export const ppeppStages: PPEPPStage[] = [
  {
    id: "penetapan",
    number: "01",
    stage: "Tahap I",
    icon: "file",
    title: "PENETAPAN",
    description:
      "Perumusan standar SPMI, indikator capaian IKU/IKT, target capaian, manual standar serta SK penetapan Rektor UIS.",
    output: "Dokumen Standar & Buku Kebijakan",
    active: false,
    activities: [
      {
        id: "p1",
        title: "Penyusunan Standar SPMI",
        unit: "LPMI UIS",
        description:
          "Penyusunan rancangan standar mutu akademik dan non-akademik.",
        status: "Selesai",
      },
      {
        id: "p2",
        title: "Penetapan Indikator Mutu",
        unit: "LPMI UIS",
        description:
          "Penyusunan indikator dan target capaian standar mutu.",
        status: "Selesai",
      },
      {
        id: "p3",
        title: "Pengesahan Standar Mutu",
        unit: "Rektorat",
        description:
          "Persetujuan dan pengesahan dokumen standar SPMI.",
        status: "Selesai",
      },
    ],
    documents: [
      {
        title: "Buku Kebijakan SPMI",
        description: "Kebijakan sistem penjaminan mutu internal.",
      },
      {
        title: "Dokumen Standar SPMI",
        description: "Standar mutu akademik dan non-akademik.",
      },
      {
        title: "Manual SPMI",
        description: "Pedoman pelaksanaan siklus PPEPP.",
      },
    ],
  },
  {
    id: "pelaksanaan",
    number: "02",
    stage: "Tahap II",
    icon: "briefcase",
    title: "PELAKSANAAN",
    description:
      "Realisasi standar mutu oleh fakultas, program studi dan unit kerja serta pengunggahan bukti kinerja secara berkala.",
    output: "Portofolio & Logbook Capaian",
    active: false,
    activities: [
      {
        id: "l1",
        title: "Sosialisasi Standar SPMI",
        unit: "LPMI UIS",
        description:
          "Penyampaian standar dan indikator mutu kepada seluruh unit kerja.",
        status: "Selesai",
      },
      {
        id: "l2",
        title: "Pelaksanaan Standar Pembelajaran",
        unit: "Fakultas Sains & Teknologi",
        description:
          "Pelaksanaan pembelajaran berdasarkan standar dan kurikulum.",
        status: "Selesai",
      },
      {
        id: "l3",
        title: "Pelaksanaan Standar Akademik",
        unit: "Fakultas Ekonomi & Bisnis",
        description:
          "Pemenuhan standar pendidikan dan kegiatan akademik.",
        status: "Selesai",
      },
      {
        id: "l4",
        title: "Pengumpulan Bukti Kinerja",
        unit: "Fakultas Ilmu Kesehatan",
        description:
          "Pengumpulan dokumen pendukung pemenuhan indikator mutu.",
        status: "Dalam Proses",
      },
      {
        id: "l5",
        title: "Realisasi Anggaran Mutu",
        unit: "Bagian Keuangan",
        description:
          "Pelaksanaan pembiayaan kegiatan sesuai standar mutu.",
        status: "Selesai",
      },
      {
        id: "l6",
        title: "Pemenuhan Standar Sarana Prasarana",
        unit: "Bagian Aset & Sarana Prasarana",
        description:
          "Evaluasi kesiapan fasilitas dan sarana pembelajaran.",
        status: "Dalam Proses",
      },
    ],
    documents: [
      {
        title: "Ringkasan Pelaksanaan Standar",
        description: "Informasi pelaksanaan standar mutu institusi.",
      },
      {
        title: "Ringkasan Capaian Mutu",
        description: "Rekapitulasi capaian mutu unit dan fakultas.",
      },
    ],
  },
  {
    id: "evaluasi",
    number: "03",
    stage: "Tahap III",
    icon: "clipboard",
    title: "EVALUASI",
    description:
      "Audit Mutu Internal (AMI), evaluasi pemenuhan indikator dan pemeriksaan bukti kinerja oleh auditor internal.",
    output: "Laporan Hasil Audit AMI",
    active: true,
    activities: [
      {
        id: "e1",
        title: "Penyusunan Jadwal Audit",
        unit: "LPMI UIS",
        description:
          "Penyusunan jadwal audit dan penugasan auditor.",
        status: "Selesai",
      },
      {
        id: "e2",
        title: "Audit Kecukupan Dokumen",
        unit: "Auditor Internal",
        description:
          "Pemeriksaan kelengkapan dokumen pemenuhan standar.",
        status: "Selesai",
      },
      {
        id: "e3",
        title: "Visitasi Lapangan",
        unit: "Auditor Internal",
        description:
          "Verifikasi pelaksanaan standar pada unit dan fakultas.",
        status: "Dalam Proses",
      },
      {
        id: "e4",
        title: "Penyusunan Laporan Audit",
        unit: "LPMI UIS",
        description:
          "Penyusunan ringkasan hasil evaluasi dan rekomendasi.",
        status: "Terjadwal",
      },
    ],
    documents: [
      {
        title: "Pedoman Audit Mutu Internal",
        description: "Pedoman umum pelaksanaan AMI.",
      },
      {
        title: "Ringkasan Hasil Audit",
        description: "Ringkasan hasil audit yang dapat dipublikasikan.",
      },
    ],
  },
  {
    id: "pengendalian",
    number: "04",
    stage: "Tahap IV",
    icon: "settings",
    title: "PENGENDALIAN",
    description:
      "Rapat Tinjauan Manajemen (RTM), tindakan koreksi dan penyusunan rencana tindak lanjut hasil evaluasi.",
    output: "Berita Acara & Matriks RTL",
    active: false,
    activities: [
      {
        id: "g1",
        title: "Rapat Tinjauan Manajemen",
        unit: "Rektorat & LPMI",
        description:
          "Pembahasan hasil evaluasi dan rekomendasi perbaikan.",
        status: "Terjadwal",
      },
      {
        id: "g2",
        title: "Penyusunan Rencana Tindak Lanjut",
        unit: "Seluruh Unit Kerja",
        description:
          "Penyusunan tindakan koreksi terhadap hasil evaluasi.",
        status: "Terjadwal",
      },
      {
        id: "g3",
        title: "Monitoring Tindakan Koreksi",
        unit: "LPMI UIS",
        description:
          "Pemantauan penyelesaian tindakan perbaikan mutu.",
        status: "Terjadwal",
      },
    ],
    documents: [
      {
        title: "Ringkasan Rapat Tinjauan Manajemen",
        description: "Informasi umum hasil rapat tinjauan manajemen.",
      },
      {
        title: "Ringkasan Rencana Tindak Lanjut",
        description: "Ringkasan program perbaikan mutu institusi.",
      },
    ],
  },
  {
    id: "peningkatan",
    number: "05",
    stage: "Tahap V",
    icon: "trend",
    title: "PENINGKATAN",
    description:
      "Benchmarking, pengembangan standar dan penyesuaian target mutu yang lebih tinggi dari periode sebelumnya.",
    output: "Revisi Standar Mutu Baru",
    active: false,
    activities: [
      {
        id: "t1",
        title: "Evaluasi Target Standar Mutu",
        unit: "LPMI UIS",
        description:
          "Peninjauan target capaian berdasarkan hasil siklus sebelumnya.",
        status: "Terjadwal",
      },
      {
        id: "t2",
        title: "Benchmarking Penjaminan Mutu",
        unit: "LPMI UIS",
        description:
          "Pengembangan mutu melalui studi perbandingan.",
        status: "Terjadwal",
      },
      {
        id: "t3",
        title: "Pengesahan Standar Mutu Baru",
        unit: "Rektorat",
        description:
          "Penetapan standar yang telah ditingkatkan.",
        status: "Terjadwal",
      },
    ],
    documents: [
      {
        title: "Rencana Peningkatan Standar",
        description: "Rencana pengembangan standar mutu institusi.",
      },
      {
        title: "Dokumen Revisi Standar SPMI",
        description: "Dokumen hasil peningkatan standar mutu.",
      },
    ],
  },
];