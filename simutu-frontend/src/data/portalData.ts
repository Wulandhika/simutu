export type PortalRole =
  | "super_admin"
  | "rektor"
  | "kepala_lpmi"
  | "auditor"
  | "unit";

export interface Portal {
  id: string;
  name: string;
  category: string;
  icon: string;
  color: string;
  role: PortalRole;
  description: string;
  programs?: string[];
}

export const portals: Portal[] = [
  {
    id: "super-admin",
    name: "Super Admin",
    category: "Administrator Sistem",
    icon: "settings",
    color: "purple",
    role: "super_admin",
    description:
      "Pengelolaan pengguna, hak akses, unit organisasi, konfigurasi dan administrasi sistem SIMUTU UIS.",
  },
  {
    id: "rektor",
    name: "Rektorat",
    category: "Pimpinan Universitas",
    icon: "building",
    color: "yellow",
    role: "rektor",
    description:
      "Monitoring capaian mutu institusi, persetujuan standar SPMI dan evaluasi hasil penjaminan mutu.",
  },
  {
    id: "lpmi",
    name: "LPMI / Penjaminan Mutu",
    category: "Lembaga Sentral",
    icon: "shield",
    color: "green",
    role: "kepala_lpmi",
    description:
      "Pengelolaan standar SPMI, indikator mutu, Audit Mutu Internal dan seluruh tahapan siklus PPEPP.",
  },
  {
    id: "keuangan",
    name: "Bagian Keuangan",
    category: "Unit Finansial",
    icon: "wallet",
    color: "gray",
    role: "unit",
    description:
      "Pelaksanaan standar pembiayaan, pengelolaan anggaran, pelaporan keuangan dan pengunggahan bukti kinerja.",
  },
  {
    id: "sarpras",
    name: "Bagian Aset & Sarana Prasarana",
    category: "Unit Non-Akademik",
    icon: "building",
    color: "gray",
    role: "unit",
    description:
      "Pengelolaan standar sarana prasarana, inventarisasi aset, fasilitas pembelajaran dan bukti pemenuhan mutu.",
  },
  {
    id: "fst",
    name: "Fakultas Sains & Teknologi",
    category: "Fakultas Akademik",
    icon: "monitor",
    color: "blue",
    role: "unit",
    description:
      "Pelaksanaan standar mutu akademik, penelitian, pengabdian masyarakat dan evaluasi program studi.",
    programs: [
      "S1 Teknik Informatika",
      "S1 Sistem Informasi",
    ],
  },
  {
    id: "feb",
    name: "Fakultas Ekonomi & Bisnis",
    category: "Fakultas Akademik",
    icon: "trend",
    color: "blue",
    role: "unit",
    description:
      "Pengelolaan mutu pendidikan, kurikulum, penelitian dan capaian program studi ekonomi dan bisnis.",
    programs: [
      "S1 Manajemen",
      "S2 Manajemen",
      "S1 Akuntansi",
    ],
  },
  {
    id: "fikes",
    name: "Fakultas Ilmu Kesehatan",
    category: "Fakultas Akademik",
    icon: "heart",
    color: "blue",
    role: "unit",
    description:
      "Pelaksanaan dan evaluasi standar mutu pendidikan kesehatan, penelitian serta pengabdian masyarakat.",
    programs: [
      "S1 Kesehatan Lingkungan",
      "S1 Kesehatan dan Keselamatan Kerja",
      "S2 Kesehatan Masyarakat",
    ],
  },
  {
    id: "auditor",
    name: "Auditor Internal",
    category: "Audit Internal",
    icon: "clipboard",
    color: "yellow",
    role: "auditor",
    description:
      "Pelaksanaan Audit Mutu Internal, pemeriksaan bukti kinerja, pencatatan temuan dan rekomendasi perbaikan.",
  },
];

export function getPortalById(id: string | null) {
  return portals.find((portal) => portal.id === id);
}