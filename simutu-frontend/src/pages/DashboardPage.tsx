import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Building2,
  ShieldCheck,
  ListChecks,
  TrendingUp,
  RefreshCw,
  Check,
  Play,
  Clock,
  Flag,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Search,
  BadgeCheck,
  Wallet,
  Cpu,
  Landmark,
  Gavel,
  BriefcaseMedical,
  GraduationCap,
  CornerDownRight,
  ChartNoAxesColumn,
  TriangleAlert,
  FilePenLine,
  ClipboardClock,
  TrendingDown,
  ClipboardList,
  CalendarDays,
  CalendarCheck,
  ClipboardCheck,
  DoorOpen,
  SlidersHorizontal,
  X,
  Eye,
  Target,
  CircleCheck,
  Info,
  Layers,
  Activity,
  BookOpen,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import AdminLayout from "../components/AdminLayout";
import "./DashboardPage.css";

/* =========================================
   TYPE DATA
========================================= */

interface Unit {
  id: string;
  name: string;
  description: string;
  type: string;
  icon: LucideIcon;
  standards: number;
  indicators: number;
  achieved: number;
  pending: number;
  percentage: number;
  children?: Unit[];
}

interface Information {
  title: string;
  description: string;
  value?: string;
  icon: LucideIcon;
  color: string;
}

/* =========================================
   KONFIGURASI
========================================= */

const TARGET_MUTU = 80;

const ACADEMIC_YEAR = "2025/2026";

const ACTIVE_CYCLE = "Siklus XI";

const detailRoutes: Record<string, string> = {
  keuangan: "/unit-organisasi/KEU-002",
};

/* =========================================
   DATA UNIT ORGANISASI
========================================= */

const units: Unit[] = [
  {
    id: "bpm",
    name: "BPM / Penjaminan Mutu",
    description: "Lembaga Universitas",
    type: "Lembaga",
    icon: BadgeCheck,
    standards: 24,
    indicators: 32,
    achieved: 30,
    pending: 2,
    percentage: 93.8,
  },
  {
    id: "keuangan",
    name: "Bagian Keuangan",
    description: "Biro Administrasi Umum",
    type: "Biro / Unit",
    icon: Wallet,
    standards: 6,
    indicators: 18,
    achieved: 14,
    pending: 2,
    percentage: 77.8,
  },
  {
    id: "aset",
    name: "Bagian Aset & Sarana Prasarana",
    description: "Biro Administrasi Umum",
    type: "Biro / Unit",
    icon: Building2,
    standards: 6,
    indicators: 14,
    achieved: 11,
    pending: 1,
    percentage: 78.6,
  },
  {
    id: "fst",
    name: "Fakultas Sains & Teknologi",
    description: "Fakultas Akademik (2 Prodi)",
    type: "Fakultas",
    icon: Cpu,
    standards: 18,
    indicators: 28,
    achieved: 24,
    pending: 3,
    percentage: 85.7,
    children: [
      {
        id: "ti",
        name: "Program Studi Teknik Informatika",
        description: "Jenjang S1",
        type: "Program Studi",
        icon: GraduationCap,
        standards: 9,
        indicators: 14,
        achieved: 12,
        pending: 2,
        percentage: 85.7,
      },
      {
        id: "si",
        name: "Program Studi Sistem Informasi",
        description: "Jenjang S1",
        type: "Program Studi",
        icon: GraduationCap,
        standards: 9,
        indicators: 14,
        achieved: 12,
        pending: 1,
        percentage: 85.7,
      },
    ],
  },
  {
    id: "feb",
    name: "Fakultas Ekonomi & Bisnis",
    description: "Fakultas Akademik (2 Prodi)",
    type: "Fakultas",
    icon: Landmark,
    standards: 16,
    indicators: 24,
    achieved: 21,
    pending: 2,
    percentage: 87.5,
    children: [
      {
        id: "manajemen",
        name: "Program Studi Manajemen",
        description: "Jenjang S1",
        type: "Program Studi",
        icon: GraduationCap,
        standards: 8,
        indicators: 12,
        achieved: 11,
        pending: 1,
        percentage: 91.7,
      },
      {
        id: "akuntansi",
        name: "Program Studi Akuntansi",
        description: "Jenjang S1",
        type: "Program Studi",
        icon: GraduationCap,
        standards: 8,
        indicators: 12,
        achieved: 10,
        pending: 1,
        percentage: 83.3,
      },
    ],
  },
  {
    id: "hukum",
    name: "Fakultas Hukum",
    description: "Fakultas Akademik",
    type: "Fakultas",
    icon: Gavel,
    standards: 14,
    indicators: 20,
    achieved: 16,
    pending: 2,
    percentage: 80,
  },
  {
    id: "kedokteran",
    name: "Fakultas Kedokteran",
    description: "Fakultas Akademik",
    type: "Fakultas",
    icon: BriefcaseMedical,
    standards: 18,
    indicators: 26,
    achieved: 20,
    pending: 4,
    percentage: 76.9,
  },
  {
    id: "pascasarjana",
    name: "Program Pascasarjana",
    description: "Program Multidisiplin",
    type: "Pascasarjana",
    icon: GraduationCap,
    standards: 12,
    indicators: 18,
    achieved: 15,
    pending: 2,
    percentage: 83.3,
  },
];

/* =========================================
   STATISTIK DASHBOARD
========================================= */

const statistics = [
  {
    title: "Unit Organisasi",
    value: "18",
    description: "Fakultas, Prodi, & Biro",
    icon: Building2,
    color: "green",
    route: "/unit-organisasi",
  },
  {
    title: "Standar SPMI Aktif",
    value: "24",
    description: "SN-Dikti & Standar UIS",
    icon: ShieldCheck,
    color: "blue",
    route: "",
  },
  {
    title: "Indikator Mutu",
    value: "120",
    description: "96 Kuantitatif • 24 Kualitatif",
    icon: ListChecks,
    color: "purple",
    route: "",
  },
];

/* =========================================
   DATA PPEPP
========================================= */

const ppeppSteps = [
  {
    name: "Penetapan",
    description: "Selesai",
    status: "completed",
    icon: Check,
    detail:
      "Tahapan penetapan standar mutu sebagai dasar pelaksanaan SPMI.",
  },
  {
    name: "Pelaksanaan",
    description: "Sedang Berlangsung",
    status: "current",
    icon: Play,
    detail:
      "Pelaksanaan standar mutu dan pengumpulan bukti kinerja oleh setiap unit organisasi.",
  },
  {
    name: "Evaluasi",
    description: "Jadwal AMI",
    status: "pending",
    icon: Clock,
    detail:
      "Evaluasi pelaksanaan standar melalui Audit Mutu Internal (AMI).",
  },
  {
    name: "Pengendalian",
    description: "RTM",
    status: "pending",
    icon: Clock,
    detail:
      "Pengendalian hasil evaluasi dan penyusunan tindak lanjut melalui Rapat Tinjauan Manajemen.",
  },
  {
    name: "Peningkatan",
    description: "Benchmarking",
    status: "pending",
    icon: Flag,
    detail:
      "Peningkatan standar mutu secara berkelanjutan berdasarkan hasil evaluasi dan pengendalian.",
  },
];

/* =========================================
   DATA PERLU PERHATIAN
========================================= */

const attentionItems = [
  {
    name: "Indikator belum diisi",
    count: "14 Indikator",
    icon: FilePenLine,
    color: "blue",
    description:
      "Terdapat indikator mutu yang belum memiliki data realisasi kinerja. Unit terkait perlu melengkapi pengisian indikator pada periode berjalan.",
  },
  {
    name: "Bukti kinerja menunggu verifikasi",
    count: "18 Berkas",
    icon: ClipboardClock,
    color: "amber",
    description:
      "Dokumen bukti kinerja telah dikumpulkan dan masih menunggu pemeriksaan serta verifikasi oleh pihak yang berwenang.",
  },
  {
    name: "Indikator belum mencapai target",
    count: "8 Indikator",
    icon: TrendingDown,
    color: "amber",
    description:
      "Sejumlah indikator belum memenuhi target mutu yang ditetapkan. Unit terkait perlu melakukan evaluasi dan menyusun rencana perbaikan.",
  },
  {
    name: "Tindak lanjut audit belum selesai",
    count: "5 Temuan",
    icon: ClipboardList,
    color: "red",
    description:
      "Masih terdapat temuan Audit Mutu Internal yang memerlukan penyelesaian tindak lanjut.",
  },
];

/* =========================================
   DATA AGENDA MUTU
========================================= */

const agendaItems = [
  {
    name: "Batas pengumpulan bukti kinerja",
    date: "31 Jan 2026",
    status: "Sisa 12 Hari",
    icon: CalendarDays,
    color: "red",
    description:
      "Batas pengumpulan dokumen pendukung dan bukti pelaksanaan indikator mutu dari setiap unit organisasi.",
  },
  {
    name: "Jadwal Audit Mutu Internal (AMI)",
    date: "16 Feb 2026",
    status: "Terjadwal",
    icon: ClipboardCheck,
    color: "green",
    description:
      "Pelaksanaan Audit Mutu Internal untuk mengevaluasi kesesuaian pelaksanaan standar mutu.",
  },
  {
    name: "Rapat Tinjauan Manajemen (RTM)",
    date: "15 Mar 2026",
    status: "Draft Agenda",
    icon: DoorOpen,
    color: "blue",
    description:
      "Rapat pembahasan hasil evaluasi mutu, temuan audit, dan rencana tindak lanjut.",
  },
  {
    name: "Evaluasi Standar SPMI",
    date: "25 Mar 2026",
    status: "Persiapan",
    icon: SlidersHorizontal,
    color: "blue",
    description:
      "Evaluasi standar SPMI sebagai bagian dari proses peningkatan mutu berkelanjutan.",
  },
];

/* =========================================
   KOMPONEN GRAFIK LINGKARAN
========================================= */

function QualityRing({
  percentage,
}: {
  percentage: number;
}) {
  const radius = 64;

  const circumference = 2 * Math.PI * radius;

  const safePercentage = Math.min(
    100,
    Math.max(0, percentage)
  );

  const offset =
    circumference -
    (safePercentage / 100) * circumference;

  const meetsTarget = percentage >= TARGET_MUTU;

  return (
    <div
      className={`dashboard-quality-ring ${
        meetsTarget ? "green" : "amber"
      }`}
      role="img"
      aria-label={`Capaian mutu ${percentage.toFixed(1)} persen`}
    >
      <svg viewBox="0 0 160 160">
        <circle
          className="dashboard-ring-track"
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          strokeWidth="12"
        />

        <circle
          className="dashboard-ring-value"
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 80 80)"
        />
      </svg>

      <div className="dashboard-ring-content">
        <strong>
          {percentage.toFixed(1)}%
        </strong>

        <span>Capaian Mutu</span>
      </div>
    </div>
  );
}

/* =========================================
   KOMPONEN MODAL DETAIL UNIT
========================================= */

interface UnitDetailModalProps {
  unit: Unit;
  onClose: () => void;
  onNavigate: () => void;
  hasDetailPage: boolean;
}

function UnitDetailModal({
  unit,
  onClose,
  onNavigate,
  hasDetailPage,
}: UnitDetailModalProps) {
  const UnitIcon = unit.icon;

  const meetsTarget =
    unit.percentage >= TARGET_MUTU;

  const remaining = Math.max(
    0,
    unit.indicators - unit.achieved - unit.pending
  );

  const difference =
    unit.percentage - TARGET_MUTU;

  const distribution = [
    {
      label: "Indikator Tercapai",
      value: unit.achieved,
      color: "green",
    },
    {
      label: "Menunggu Verifikasi",
      value: unit.pending,
      color: "amber",
    },
    {
      label: "Indikator Lainnya",
      value: remaining,
      color: "red",
    },
  ];

  const metrics = [
    {
      label: "Jumlah Standar",
      value: unit.standards,
      description: "Standar mutu unit",
      icon: BookOpen,
      color: "blue",
    },
    {
      label: "Jumlah Indikator",
      value: unit.indicators,
      description: "Total indikator mutu",
      icon: ListChecks,
      color: "purple",
    },
    {
      label: "Indikator Tercapai",
      value: unit.achieved,
      description: "Memenuhi indikator",
      icon: CircleCheck,
      color: "green",
    },
    {
      label: "Menunggu Verifikasi",
      value: unit.pending,
      description: "Dalam pemeriksaan",
      icon: Clock,
      color: "amber",
    },
  ];

  return (
    <div
      className="dashboard-modal-overlay"
      onClick={onClose}
    >
      <div
        className="dashboard-modal dashboard-unit-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dashboard-unit-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER MODAL */}

        <div className="dashboard-modal-header">
          <div className="dashboard-modal-heading">
            <div className="dashboard-modal-heading-icon">
              <Activity size={20} />
            </div>

            <div>
              <h2 id="dashboard-unit-modal-title">
                Detail Unit Organisasi
              </h2>

              <p>
                Ringkasan monitoring kinerja mutu unit
              </p>
            </div>
          </div>

          <button
            type="button"
            className="dashboard-close-button"
            aria-label="Tutup detail unit"
            onClick={onClose}
            autoFocus
          >
            <X size={21} />
          </button>
        </div>

        <div className="dashboard-modal-body">

          {/* IDENTITAS UNIT */}

          <div className="dashboard-unit-profile">
            <div className="dashboard-profile-icon">
              <UnitIcon size={30} />
            </div>

            <div className="dashboard-profile-text">
              <span className="dashboard-eyebrow">
                PROFIL UNIT ORGANISASI
              </span>

              <h3>{unit.name}</h3>

              <p>{unit.description}</p>

              <span className="dashboard-profile-type">
                <Layers size={12} />
                {unit.type}
              </span>
            </div>

            <span
              className={`dashboard-target-badge ${
                meetsTarget ? "green" : "amber"
              }`}
            >
              {meetsTarget ? (
                <CircleCheck size={15} />
              ) : (
                <TriangleAlert size={15} />
              )}

              {meetsTarget
                ? "Memenuhi Target"
                : "Perlu Perhatian"}
            </span>
          </div>

          {/* PERIODE AKADEMIK */}

          <div className="dashboard-modal-period">
            <div className="dashboard-period-item">
              <CalendarDays size={18} />

              <div>
                <span>Tahun Akademik</span>
                <strong>{ACADEMIC_YEAR}</strong>
              </div>
            </div>

            <div className="dashboard-period-divider" />

            <div className="dashboard-period-item">
              <RefreshCw size={18} />

              <div>
                <span>Siklus SPMI</span>
                <strong>{ACTIVE_CYCLE}</strong>
              </div>
            </div>

            <div className="dashboard-period-divider" />

            <div className="dashboard-period-item">
              <Play size={18} />

              <div>
                <span>Tahapan PPEPP</span>
                <strong>Pelaksanaan</strong>
              </div>
            </div>
          </div>

          {/* STATISTIK UNIT */}

          <div className="dashboard-modal-section-title">
            <h3>Ringkasan Indikator Mutu</h3>

            <span>Periode berjalan</span>
          </div>

          <div className="dashboard-modal-metrics">
            {metrics.map(
              ({
                label,
                value,
                description,
                icon: Icon,
                color,
              }) => (
                <div
                  className="dashboard-metric-card"
                  key={label}
                >
                  <div className="dashboard-metric-top">
                    <span>{label}</span>

                    <div
                      className={`dashboard-metric-icon ${color}`}
                    >
                      <Icon size={19} />
                    </div>
                  </div>

                  <strong>{value}</strong>

                  <small>{description}</small>
                </div>
              )
            )}
          </div>

          {/* CAPAIAN MUTU */}

          <section className="dashboard-achievement-card">
            <div className="dashboard-achievement-header">
              <div>
                <h3>
                  <ChartNoAxesColumn size={19} />
                  Capaian Kinerja Mutu
                </h3>

                <p>
                  Distribusi ketercapaian indikator unit
                </p>
              </div>

              <span className="dashboard-institution-target">
                <Target size={15} />
                Target {TARGET_MUTU}%
              </span>
            </div>

            <div className="dashboard-achievement-content">

              <div className="dashboard-ring-section">
                <QualityRing
                  percentage={unit.percentage}
                />

                <span
                  className={`dashboard-achievement-difference ${
                    meetsTarget ? "green" : "amber"
                  }`}
                >
                  {meetsTarget ? (
                    <TrendingUp size={15} />
                  ) : (
                    <TrendingDown size={15} />
                  )}

                  {difference >= 0 ? "+" : ""}
                  {difference.toFixed(1)} poin dari target
                </span>
              </div>

              <div className="dashboard-distribution">

                {distribution.map((item) => (
                  <div
                    className="dashboard-distribution-row"
                    key={item.label}
                  >
                    <span
                      className={`dashboard-distribution-dot ${item.color}`}
                    />

                    <span className="dashboard-distribution-label">
                      {item.label}
                    </span>

                    <strong>{item.value}</strong>

                    <small>
                      {unit.indicators > 0
                        ? (
                            (item.value /
                              unit.indicators) *
                            100
                          ).toFixed(1)
                        : "0.0"}
                      %
                    </small>
                  </div>
                ))}

                <div className="dashboard-segmented-progress">
                  {distribution.map((item) => (
                    <div
                      key={item.label}
                      className={item.color}
                      style={{
                        width: `${
                          unit.indicators > 0
                            ? (item.value /
                                unit.indicators) *
                              100
                            : 0
                        }%`,
                      }}
                      title={`${item.label}: ${item.value}`}
                    />
                  ))}
                </div>

                <p className="dashboard-distribution-note">
                  {unit.achieved} dari{" "}
                  {unit.indicators} indikator mutu
                  telah tercapai.
                </p>
              </div>
            </div>
          </section>

          {/* RINGKASAN EVALUASI */}

          <div
            className={`dashboard-evaluation-note ${
              meetsTarget ? "green" : "amber"
            }`}
          >
            <div className="dashboard-evaluation-icon">
              {meetsTarget ? (
                <ShieldCheck size={23} />
              ) : (
                <TriangleAlert size={23} />
              )}
            </div>

            <div>
              <h4>
                {meetsTarget
                  ? "Capaian Mutu Memenuhi Target"
                  : "Capaian Mutu Memerlukan Perhatian"}
              </h4>

              <p>
                {meetsTarget
                  ? `Unit ini telah memenuhi target mutu institusi sebesar ${TARGET_MUTU}%.`
                  : `Capaian mutu unit masih berada di bawah target institusi sebesar ${TARGET_MUTU}%.`}

                {unit.pending > 0 &&
                  ` Terdapat ${unit.pending} indikator yang masih menunggu verifikasi.`}

                {remaining > 0 &&
                  ` Sebanyak ${remaining} indikator lainnya memerlukan pemeriksaan status lebih lanjut.`}
              </p>
            </div>
          </div>

          {/* PROGRAM STUDI TERKAIT */}

          {unit.children &&
            unit.children.length > 0 && (
              <section className="dashboard-related-section">
                <div className="dashboard-modal-section-title">
                  <h3>Program Studi Terkait</h3>

                  <span>
                    {unit.children.length} Program Studi
                  </span>
                </div>

                <div className="dashboard-related-list">
                  {unit.children.map((child) => (
                    <div
                      className="dashboard-related-item"
                      key={child.id}
                    >
                      <div className="dashboard-related-icon">
                        <GraduationCap size={19} />
                      </div>

                      <div className="dashboard-related-text">
                        <strong>{child.name}</strong>

                        <span>
                          {child.achieved} dari{" "}
                          {child.indicators} indikator
                          tercapai
                        </span>
                      </div>

                      <span
                        className={`dashboard-tag ${
                          child.percentage >= TARGET_MUTU
                            ? "green"
                            : "amber"
                        }`}
                      >
                        {child.percentage.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
        </div>

        {/* FOOTER MODAL */}

        <div className="dashboard-modal-footer">
          <div className="dashboard-footer-note">
            <Info size={15} />

            <span>
              {hasDetailPage
                ? "Informasi lengkap tersedia pada halaman detail."
                : "Halaman detail lengkap unit ini belum tersedia."}
            </span>
          </div>

          <div className="dashboard-modal-actions">
            <button
              type="button"
              className="dashboard-outline-button"
              onClick={onClose}
            >
              Tutup
            </button>

            <button
              type="button"
              className="dashboard-primary-button"
              onClick={onNavigate}
              disabled={!hasDetailPage}
            >
              Lihat Detail Lengkap
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================
   KOMPONEN MODAL INFORMASI
========================================= */

function InformationModal({
  information,
  onClose,
}: {
  information: Information;
  onClose: () => void;
}) {
  const Icon = information.icon;

  return (
    <div
      className="dashboard-modal-overlay"
      onClick={onClose}
    >
      <div
        className="dashboard-modal dashboard-information-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dashboard-information-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dashboard-modal-header">
          <div className="dashboard-modal-heading">
            <div className="dashboard-modal-heading-icon">
              <Info size={20} />
            </div>

            <div>
              <h2 id="dashboard-information-title">
                Informasi Mutu
              </h2>

              <p>SIMUTU Universitas Ibnu Sina</p>
            </div>
          </div>

          <button
            type="button"
            className="dashboard-close-button"
            aria-label="Tutup informasi"
            onClick={onClose}
            autoFocus
          >
            <X size={21} />
          </button>
        </div>

        <div className="dashboard-modal-body">
          <div className="dashboard-information-content">
            <div
              className={`dashboard-information-icon ${information.color}`}
            >
              <Icon size={30} />
            </div>

            <h3>{information.title}</h3>

            {information.value && (
              <div className="dashboard-information-value">
                {information.value}
              </div>
            )}

            <p>{information.description}</p>
          </div>

          <div className="dashboard-information-note">
            <Info size={17} />

            <span>
              Informasi ini menggunakan data contoh
              pengembangan SIMUTU UIS.
            </span>
          </div>
        </div>

        <div className="dashboard-modal-footer">
          <span className="dashboard-footer-note">
            Sistem Informasi Manajemen Mutu
          </span>

          <button
            type="button"
            className="dashboard-primary-button"
            onClick={onClose}
          >
            Tutup Informasi
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================
   DASHBOARD PAGE
========================================= */

function DashboardPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [unitType, setUnitType] = useState("all");

  const [status, setStatus] = useState("all");

  const [expandedUnits, setExpandedUnits] =
    useState<string[]>(["fst", "feb"]);

  const [selectedUnit, setSelectedUnit] =
    useState<Unit | null>(null);

  const [information, setInformation] =
    useState<Information | null>(null);

  /* =========================================
     MODAL KEYBOARD & SCROLL
  ========================================= */

  useEffect(() => {
    if (!selectedUnit && !information) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedUnit(null);
        setInformation(null);
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [selectedUnit, information]);

  /* =========================================
     NAVIGASI DETAIL
  ========================================= */

  const openFullDetail = () => {
    if (!selectedUnit) return;

    const route = detailRoutes[selectedUnit.id];

    if (!route) return;

    setSelectedUnit(null);

    navigate(route);
  };

  /* =========================================
     EXPAND UNIT
  ========================================= */

  const toggleUnit = (id: string) => {
    setExpandedUnits((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  /* =========================================
     FILTER UNIT
  ========================================= */

  const matchesFilter = (unit: Unit) => {
    const keyword = search.trim().toLowerCase();

    const matchesSearch =
      unit.name.toLowerCase().includes(keyword) ||
      unit.description.toLowerCase().includes(keyword);

    const matchesType =
      unitType === "all" || unit.type === unitType;

    const matchesStatus =
      status === "all" ||
      (
        status === "achieved" &&
        unit.percentage >= TARGET_MUTU
      ) ||
      (
        status === "attention" &&
        unit.percentage < TARGET_MUTU
      );

    return (
      matchesSearch &&
      matchesType &&
      matchesStatus
    );
  };

  const filteredUnits = units.filter(
    (unit) =>
      matchesFilter(unit) ||
      unit.children?.some(matchesFilter)
  );

  const isFiltering =
    search.trim() !== "" ||
    unitType !== "all" ||
    status !== "all";

  const resetFilters = () => {
    setSearch("");
    setUnitType("all");
    setStatus("all");
  };

  /* =========================================
     RENDER BARIS UNIT
  ========================================= */

  const renderUnitRow = (
    unit: Unit,
    isChild = false
  ) => {
    const Icon = unit.icon;

    const isExpanded =
      expandedUnits.includes(unit.id) ||
      isFiltering;

    const meetsTarget =
      unit.percentage >= TARGET_MUTU;

    return (
      <tr
        key={unit.id}
        className={
          isChild ? "dashboard-child-row" : ""
        }
      >
        <td>
          <div className="dashboard-unit-name">
            {isChild ? (
              <CornerDownRight
                size={15}
                className="dashboard-child-arrow"
              />
            ) : (
              <>
                {unit.children && (
                  <button
                    type="button"
                    className="dashboard-expand-button"
                    onClick={() =>
                      toggleUnit(unit.id)
                    }
                    aria-expanded={isExpanded}
                    aria-label={`Tampilkan program studi ${unit.name}`}
                    disabled={isFiltering}
                  >
                    {isExpanded ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    )}
                  </button>
                )}

                <div
                  className={`dashboard-unit-icon ${
                    meetsTarget ? "green" : "blue"
                  }`}
                >
                  <Icon size={18} />
                </div>
              </>
            )}

            <div className="dashboard-unit-text">
              <button
                type="button"
                className="dashboard-unit-name-button"
                onClick={() =>
                  setSelectedUnit(unit)
                }
              >
                {unit.name}
              </button>

              <span>{unit.description}</span>
            </div>
          </div>
        </td>

        <td className="dashboard-center">
          {unit.standards}
        </td>

        <td className="dashboard-center">
          {unit.indicators}
        </td>

        <td className="dashboard-center">
          <span className="dashboard-tag green">
            {unit.achieved}
          </span>
        </td>

        <td className="dashboard-center">
          <span className="dashboard-tag amber">
            {unit.pending}
          </span>
        </td>

        <td>
          <div className="dashboard-progress-cell">
            <div className="dashboard-progress-track">
              <div
                className={`dashboard-progress-fill ${
                  !meetsTarget ? "below-target" : ""
                }`}
                style={{
                  width: `${unit.percentage}%`,
                }}
              />
            </div>

            <strong
              className={
                meetsTarget
                  ? "text-green"
                  : "text-amber"
              }
            >
              {unit.percentage.toFixed(1)}%
            </strong>
          </div>
        </td>

        <td className="dashboard-action-cell">
          <button
            type="button"
            className="dashboard-detail-button"
            onClick={() => setSelectedUnit(unit)}
          >
            <Eye size={14} />
            Detail
            <ChevronRight size={13} />
          </button>
        </td>
      </tr>
    );
  };

  /* =========================================
     TAMPILAN DASHBOARD
  ========================================= */

  return (
    <AdminLayout title="Beranda">
      <div className="dashboard-page">

        {/* JUDUL HALAMAN */}

        <section className="dashboard-heading">
          <div>
            <div className="dashboard-heading-label">
              <span />
              SISTEM PENJAMINAN MUTU INTERNAL
            </div>

            <h1>Beranda</h1>

            <p>
              Ringkasan monitoring dan pengelolaan
              penjaminan mutu Universitas Ibnu Sina.
            </p>
          </div>

          <button
            type="button"
            className="dashboard-outline-button"
            onClick={() =>
              navigate("/unit-organisasi")
            }
          >
            <Building2 size={16} />
            Kelola Unit Organisasi
            <ArrowRight size={15} />
          </button>
        </section>

        {/* INFORMASI SIKLUS */}

        <section className="dashboard-cycle-bar dashboard-panel">
          <div className="dashboard-cycle-period">
            <div className="dashboard-cycle-icon">
              <CalendarDays size={21} />
            </div>

            <div>
              <span>Periode Akademik</span>

              <strong>
                Tahun Akademik {ACADEMIC_YEAR}
              </strong>
            </div>
          </div>

          <div className="dashboard-cycle-right">
            <span className="dashboard-cycle-badge">
              <span className="dashboard-status-dot" />
              Siklus SPMI Aktif: {ACTIVE_CYCLE}
            </span>

            <span className="dashboard-cycle-stage">
              Tahap Pelaksanaan
            </span>
          </div>
        </section>

        {/* STATISTIK */}

        <section className="dashboard-stat-grid">
          {statistics.map(
            ({
              title,
              value,
              description,
              icon: Icon,
              color,
              route,
            }) => (
              <article
                className="dashboard-stat-card dashboard-panel"
                key={title}
              >
                <div className="dashboard-stat-top">
                  <div>
                    <span className="dashboard-stat-label">
                      {title}
                    </span>

                    <h2>{value}</h2>
                  </div>

                  <div
                    className={`dashboard-stat-icon ${color}`}
                  >
                    <Icon size={23} />
                  </div>
                </div>

                <div className="dashboard-stat-description">
                  {description}
                </div>

                <button
                  type="button"
                  className="dashboard-stat-link"
                  onClick={() => {
                    if (route) {
                      navigate(route);
                    } else {
                      setInformation({
                        title,
                        value,
                        description,
                        icon: Icon,
                        color,
                      });
                    }
                  }}
                >
                  Lihat Detail
                  <ArrowRight size={14} />
                </button>
              </article>
            )
          )}

          <article className="dashboard-stat-card dashboard-panel">
            <div className="dashboard-stat-top">
              <div>
                <span className="dashboard-stat-label">
                  Ketercapaian Mutu
                </span>

                <h2 className="text-green">82%</h2>
              </div>

              <div className="dashboard-stat-icon green">
                <TrendingUp size={23} />
              </div>
            </div>

            <div className="dashboard-stat-progress">
              <div className="dashboard-progress-track">
                <div
                  className="dashboard-progress-fill"
                  style={{ width: "82%" }}
                />
              </div>

              <div className="dashboard-target-text">
                <span>Target Institusi: 80%</span>

                <strong>+2.0 poin</strong>
              </div>
            </div>

            <button
              type="button"
              className="dashboard-stat-link"
              onClick={() =>
                setInformation({
                  title: "Ketercapaian Mutu Institusi",
                  value: "82%",
                  description:
                    "Capaian mutu institusi berada 2 poin persentase di atas target mutu sebesar 80%.",
                  icon: TrendingUp,
                  color: "green",
                })
              }
            >
              Lihat Detail
              <ArrowRight size={14} />
            </button>
          </article>
        </section>

        {/* PROGRES PPEPP */}

        <section className="dashboard-panel dashboard-ppepp">
          <div className="dashboard-section-header">
            <div>
              <h2>
                <RefreshCw size={21} />
                Progres Siklus PPEPP ({ACTIVE_CYCLE})
              </h2>

              <p>
                Pelacakan 5 tahapan utama siklus
                penjaminan mutu internal Universitas
                Ibnu Sina T.A. {ACADEMIC_YEAR}.
              </p>
            </div>

            <button
              type="button"
              className="dashboard-outline-button"
              onClick={() =>
                setInformation({
                  title: "Siklus PPEPP",
                  value: "Tahap 2 dari 5",
                  description:
                    "Siklus XI berada pada tahapan Pelaksanaan. Tahapan Penetapan telah selesai, sedangkan Evaluasi, Pengendalian, dan Peningkatan merupakan tahapan berikutnya.",
                  icon: RefreshCw,
                  color: "green",
                })
              }
            >
              Lihat Detail PPEPP
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="dashboard-stepper-scroll">
            <div className="dashboard-stepper">
              {ppeppSteps.map(
                (
                  {
                    name,
                    description,
                    status: stepStatus,
                    icon: Icon,
                    detail,
                  },
                  index
                ) => (
                  <button
                    type="button"
                    className={`dashboard-step ${stepStatus}`}
                    key={name}
                    onClick={() =>
                      setInformation({
                        title: `Tahap ${name}`,
                        value: description,
                        description: detail,
                        icon: Icon,
                        color:
                          stepStatus === "pending"
                            ? "blue"
                            : "green",
                      })
                    }
                  >
                    <div className="dashboard-step-icon">
                      <Icon size={19} />
                    </div>

                    <strong>
                      {index + 1}. {name}
                    </strong>

                    <span>{description}</span>
                  </button>
                )
              )}
            </div>
          </div>
        </section>

        {/* MONITORING UNIT */}

        <section className="dashboard-panel dashboard-monitoring">
          <div className="dashboard-monitoring-header">
            <div className="dashboard-section-header">
              <div>
                <h2>
                  <ChartNoAxesColumn size={21} />
                  Monitoring Mutu Unit Organisasi
                </h2>

                <p>
                  Status kepatuhan dan pencapaian
                  indikator kinerja per unit kerja UIS
                  periode berjalan.
                </p>
              </div>
            </div>

            <div className="dashboard-filters">
              <div className="dashboard-filter-search">
                <Search size={17} />

                <input
                  type="search"
                  placeholder="Cari unit organisasi..."
                  aria-label="Cari unit organisasi"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />
              </div>

              <select
                value={unitType}
                aria-label="Filter jenis unit"
                onChange={(event) =>
                  setUnitType(event.target.value)
                }
              >
                <option value="all">
                  Semua Jenis
                </option>

                <option value="Lembaga">
                  Lembaga
                </option>

                <option value="Biro / Unit">
                  Biro / Unit
                </option>

                <option value="Fakultas">
                  Fakultas
                </option>

                <option value="Program Studi">
                  Program Studi
                </option>

                <option value="Pascasarjana">
                  Pascasarjana
                </option>
              </select>

              <select
                value={status}
                aria-label="Filter status capaian"
                onChange={(event) =>
                  setStatus(event.target.value)
                }
              >
                <option value="all">
                  Semua Status
                </option>

                <option value="achieved">
                  Memenuhi Target
                </option>

                <option value="attention">
                  Perlu Perhatian
                </option>
              </select>

              <button
                type="button"
                className="dashboard-reset-button"
                title="Reset filter"
                aria-label="Reset filter"
                onClick={resetFilters}
              >
                <RefreshCw size={16} />
              </button>

              <button
                type="button"
                className="dashboard-primary-button"
                onClick={() =>
                  navigate("/unit-organisasi")
                }
              >
                Lihat Semua Unit
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* TABEL UNIT */}

          <div className="dashboard-table-scroll">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Nama Unit Organisasi</th>
                  <th>Standar</th>
                  <th>Indikator</th>
                  <th>Tercapai</th>
                  <th>Menunggu Verifikasi</th>
                  <th>Capaian Mutu</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredUnits.flatMap((unit) => [
                  renderUnitRow(unit),

                  ...(
                    unit.children &&
                    (
                      expandedUnits.includes(unit.id) ||
                      isFiltering
                    )
                      ? unit.children
                          .filter(
                            (child) =>
                              !isFiltering ||
                              matchesFilter(child)
                          )
                          .map((child) =>
                            renderUnitRow(child, true)
                          )
                      : []
                  ),
                ])}

                {filteredUnits.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="dashboard-empty"
                    >
                      <Search size={32} />

                      <h3>Unit tidak ditemukan</h3>

                      <p>
                        Coba gunakan kata kunci atau
                        filter lainnya.
                      </p>

                      <button
                        type="button"
                        className="dashboard-outline-button"
                        onClick={resetFilters}
                      >
                        Reset Filter
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* FOOTER TABEL */}

          <div className="dashboard-table-footer">
            <span>
              Menampilkan{" "}
              <strong>{filteredUnits.length}</strong>{" "}
              dari <strong>{units.length}</strong>{" "}
              unit induk dalam data contoh
            </span>

            <div className="dashboard-table-legend">
              <span>
                <i className="dashboard-legend-dot green" />
                Memenuhi Target
              </span>

              <span>
                <i className="dashboard-legend-dot amber" />
                Perlu Perhatian
              </span>
            </div>
          </div>
        </section>

        {/* PERLU PERHATIAN DAN AGENDA */}

        <section className="dashboard-bottom-grid">
          <article className="dashboard-panel dashboard-bottom-card">
            <div className="dashboard-bottom-header">
              <h2>
                <TriangleAlert
                  size={21}
                  className="text-red"
                />

                Perlu Perhatian
              </h2>

              <span className="dashboard-tag red">
                4 Butuh Tindakan
              </span>
            </div>

            <div className="dashboard-list">
              {attentionItems.map(
                ({
                  name,
                  count,
                  icon: Icon,
                  color,
                  description,
                }) => (
                  <div
                    className="dashboard-list-item"
                    key={name}
                  >
                    <div
                      className={`dashboard-list-icon ${color}`}
                    >
                      <Icon size={18} />
                    </div>

                    <div className="dashboard-list-content">
                      <span className="dashboard-list-name">
                        {name}
                      </span>

                      <span
                        className={`dashboard-tag ${color}`}
                      >
                        {count}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="dashboard-list-detail"
                      aria-label={`Detail ${name}`}
                      onClick={() =>
                        setInformation({
                          title: name,
                          value: count,
                          description,
                          icon: Icon,
                          color,
                        })
                      }
                    >
                      <ChevronRight size={19} />
                    </button>
                  </div>
                )
              )}
            </div>
          </article>

          {/* AGENDA */}

          <article className="dashboard-panel dashboard-bottom-card">
            <div className="dashboard-bottom-header">
              <h2>
                <CalendarCheck
                  size={21}
                  className="text-green"
                />

                Agenda Mutu Terdekat
              </h2>

              <span className="dashboard-tag blue">
                Kalender SPMI
              </span>
            </div>

            <div className="dashboard-list">
              {agendaItems.map(
                ({
                  name,
                  date,
                  status: agendaStatus,
                  icon: Icon,
                  color,
                  description,
                }) => (
                  <div
                    className="dashboard-list-item"
                    key={name}
                  >
                    <div
                      className={`dashboard-list-icon ${color}`}
                    >
                      <Icon size={18} />
                    </div>

                    <div className="dashboard-list-content">
                      <span className="dashboard-list-name">
                        {name}
                      </span>

                      <div className="dashboard-agenda-meta">
                        <span>{date}</span>

                        <span
                          className={`dashboard-tag ${color}`}
                        >
                          {agendaStatus}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="dashboard-list-detail"
                      aria-label={`Detail ${name}`}
                      onClick={() =>
                        setInformation({
                          title: name,
                          value: date,
                          description:
                            `${description} Status agenda: ${agendaStatus}.`,
                          icon: Icon,
                          color,
                        })
                      }
                    >
                      <ChevronRight size={19} />
                    </button>
                  </div>
                )
              )}
            </div>
          </article>
        </section>

        {/* MODAL DETAIL UNIT */}

        {selectedUnit && (
          <UnitDetailModal
            unit={selectedUnit}
            onClose={() => setSelectedUnit(null)}
            onNavigate={openFullDetail}
            hasDetailPage={Boolean(
              detailRoutes[selectedUnit.id]
            )}
          />
        )}

        {/* MODAL INFORMASI */}

        {information && (
          <InformationModal
            information={information}
            onClose={() => setInformation(null)}
          />
        )}
      </div>
    </AdminLayout>
  );
}

export default DashboardPage;