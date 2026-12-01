
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Pencil,
  SlidersHorizontal,
  Info,
  CalendarDays,
  RefreshCw,
  ClipboardCheck,
  ListChecks,
  CircleCheck,
  TrendingUp,
  LayoutGrid,
  FolderOpen,
  History,
  Check,
  Play,
  Clock,
  Lock,
  Flag,
  Search,
  Download,
  Wallet,
  Landmark,
  FileText,
  Calculator,
  ShieldCheck,
  X,
} from "lucide-react";

import AdminLayout from "../components/AdminLayout";
import "./DetailUnitPage.css";

const initialUnit = {
  name: "Bagian Keuangan",
  code: "KEU-002",
  type: "Biro / Bagian Non-Akademik",
  pic: "Kepala Bagian Keuangan",
  status: "Aktif",
};

const standards = [
  {
    id: 1,
    code: "STD-KEU-01",
    name: "Standar Pembiayaan Pembelajaran & Penelitian",
    description: "SN-Dikti • Standar Bidang Keuangan",
    indicators: 4,
    achieved: 4,
    pending: 0,
    icon: Wallet,
  },
  {
    id: 2,
    code: "STD-KEU-02",
    name: "Standar Pengelolaan Keuangan Universitas",
    description: "Standar Mutu Tambahan UIS",
    indicators: 3,
    achieved: 2,
    pending: 1,
    icon: Landmark,
  },
  {
    id: 3,
    code: "STD-KEU-03",
    name: "Standar Perencanaan Anggaran & RKAT",
    description: "Standar Mutu Tambahan UIS",
    indicators: 3,
    achieved: 3,
    pending: 0,
    icon: Calculator,
  },
  {
    id: 4,
    code: "STD-KEU-04",
    name: "Standar Realisasi Anggaran Unit Kerja",
    description: "Akuntabilitas Finansial",
    indicators: 3,
    achieved: 2,
    pending: 1,
    icon: ClipboardCheck,
  },
  {
    id: 5,
    code: "STD-KEU-05",
    name: "Standar Pelaporan & Audit Laporan Keuangan",
    description: "Standar Opini WTP",
    indicators: 3,
    achieved: 2,
    pending: 1,
    icon: FileText,
  },
  {
    id: 6,
    code: "STD-KEU-06",
    name: "Standar Pengendalian & Mitigasi Risiko Finansial",
    description: "Manajemen Risiko Kampus",
    indicators: 2,
    achieved: 1,
    pending: 1,
    icon: ShieldCheck,
  },
];

const stages = [
  {
    name: "Penetapan",
    status: "Selesai (100%)",
    description: "Standar disahkan Rektor",
    icon: Check,
    state: "completed",
  },
  {
    name: "Pelaksanaan",
    status: "Sedang Berlangsung",
    description: "14/18 Bukti Kinerja (77,8%)",
    icon: Play,
    state: "current",
  },
  {
    name: "Evaluasi (AMI)",
    status: "Belum Dimulai",
    description: "Menunggu jadwal AMI",
    icon: Clock,
    state: "waiting",
  },
  {
    name: "Pengendalian",
    status: "Belum Dimulai",
    description: "Audit & PTK Temuan",
    icon: Lock,
    state: "waiting",
  },
  {
    name: "Peningkatan",
    status: "Belum Dimulai",
    description: "Rencana Siklus XII",
    icon: Flag,
    state: "waiting",
  },
];

const tabs = [
  {
    id: "ringkasan",
    label: "Ringkasan",
    icon: LayoutGrid,
  },
  {
    id: "standar",
    label: "Standar & Indikator",
    icon: ListChecks,
    count: 6,
  },
  {
    id: "dokumen",
    label: "Bukti Kinerja (Dokumen)",
    icon: FolderOpen,
    count: 24,
  },
  {
    id: "riwayat",
    label: "Riwayat Siklus PPEPP",
    icon: History,
  },
];

type Standard = (typeof standards)[number];

const formatPercent = (value: number) =>
  value.toFixed(1).replace(".", ",") + "%";

function DetailUnitPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [unit, setUnit] = useState(initialUnit);
  const [draft, setDraft] = useState(initialUnit);

  const [activeTab, setActiveTab] = useState("ringkasan");
  const [search, setSearch] = useState("");

  const [year, setYear] = useState("2025/2026");
  const [semester, setSemester] = useState("Ganjil");
  const [cycle, setCycle] = useState("XI");

  const [showEdit, setShowEdit] = useState(false);

  const [selectedStandard, setSelectedStandard] =
    useState<Standard | null>(null);

  const modalOpen = showEdit || selectedStandard !== null;

  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowEdit(false);
        setSelectedStandard(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
      previousFocus?.focus();
    };
  }, [modalOpen]);

  const totalIndicators = standards.reduce(
    (total, item) => total + item.indicators,
    0
  );

  const totalAchieved = standards.reduce(
    (total, item) => total + item.achieved,
    0
  );

  const totalPending = standards.reduce(
    (total, item) => total + item.pending,
    0
  );

  const achievement =
    (totalAchieved / totalIndicators) * 100;

  const filteredStandards = standards.filter((item) =>
    `${item.name} ${item.code} ${item.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  const resetPeriod = () => {
    setYear("2025/2026");
    setSemester("Ganjil");
    setCycle("XI");
    setSearch("");
  };

  const downloadReport = () => {
    const rows = [
      [
        "Kode Standar",
        "Nama Standar",
        "Jumlah Indikator",
        "Tercapai",
        "Menunggu Verifikasi",
        "Capaian",
      ],
      ...filteredStandards.map((item) => [
        item.code,
        item.name,
        item.indicators,
        item.achieved,
        item.pending,
        formatPercent(
          (item.achieved / item.indicators) * 100
        ),
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value).replace(/"/g, '""')}"`
          )
          .join(";")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Rekap-${unit.code}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const openEdit = () => {
    setDraft({ ...unit });
    setShowEdit(true);
  };

  const standardPercent = selectedStandard
    ? (selectedStandard.achieved /
        selectedStandard.indicators) *
      100
    : 0;

  const pendingPercent = selectedStandard
    ? (selectedStandard.pending /
        selectedStandard.indicators) *
      100
    : 0;

  const remaining = selectedStandard
    ? Math.max(
        0,
        selectedStandard.indicators -
          selectedStandard.achieved -
          selectedStandard.pending
      )
    : 0;

  const isComplete = standardPercent === 100;

  const StandardIcon =
    selectedStandard?.icon ?? ClipboardCheck;

  // Detail sementara tersedia untuk Bagian Keuangan.
  if (
    id &&
    id !== "2" &&
    id !== "KEU-002" &&
    id !== "bagian-keuangan"
  ) {
    return (
      <AdminLayout title="Unit Organisasi">
        <div className="du-page">
          <Link to="/unit-organisasi" className="du-back">
            <ArrowLeft size={16} />
            Kembali ke Unit Organisasi
          </Link>

          <div className="du-card du-empty">
            <Info size={32} />
            <h2>Detail Unit Belum Tersedia</h2>
            <p>
              Data detail unit ini sedang dalam tahap
              pengembangan.
            </p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Unit Organisasi">
      <div className="du-page">

        {/* KEMBALI */}
        <Link to="/unit-organisasi" className="du-back">
          <ArrowLeft size={15} />
          Kembali ke Unit Organisasi
        </Link>

        {/* JUDUL HALAMAN */}
        <div className="du-heading">
          <div>
            <div className="du-title-row">
              <h1>{unit.name}</h1>

              <span
                className={`du-status ${
                  unit.status === "Aktif"
                    ? ""
                    : "du-inactive"
                }`}
              >
                <span className="du-dot" />
                {unit.status}
              </span>
            </div>

            <p>
              Monitoring dan evaluasi kepatuhan SPMI,
              pemenuhan standar, dan siklus penjaminan
              mutu internal Universitas Ibnu Sina Batam.
            </p>
          </div>

          <div className="du-actions">
            <button
              className="du-button du-button-outline"
              onClick={openEdit}
            >
              <Pencil size={16} />
              Edit Unit
            </button>

            <button
              className="du-button du-button-primary"
              onClick={() =>
                navigate(
                  `/standar-indikator?tab=penugasan&unit=${encodeURIComponent(
                    unit.code
                  )}`
                )
              }
            >
              <SlidersHorizontal size={16} />
              Atur Standar & Indikator
            </button>
          </div>
        </div>

        {/* INFORMASI UNIT */}
        <section className="du-card du-information">
          <div className="du-section-heading">
            <h2>
              <Info size={18} />
              Informasi Unit
            </h2>

            <span className="du-muted">
              Data contoh • SIMUTU UIS
            </span>
          </div>

          <div className="du-info-grid">
            <div>
              <span>Nama Unit</span>
              <strong>{unit.name}</strong>
            </div>

            <div>
              <span>Kode Unit</span>
              <strong className="du-code">
                {unit.code}
              </strong>
            </div>

            <div>
              <span>Jenis Unit</span>
              <strong>{unit.type}</strong>
            </div>

            <div>
              <span>Penanggung Jawab (PIC)</span>

              <div className="du-pic">
                <div className="du-avatar">
                  {unit.pic.charAt(0)}
                </div>

                <strong>{unit.pic}</strong>
              </div>
            </div>

            <div>
              <span>Status Unit</span>

              <div>
                <span
                  className={`du-status ${
                    unit.status === "Aktif"
                      ? ""
                      : "du-inactive"
                  }`}
                >
                  <span className="du-dot" />
                  {unit.status}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FILTER PERIODE */}
        <section className="du-card du-period">
          <div className="du-period-left">
            <div className="du-period-label">
              <CalendarDays size={17} />
              Periode SPMI:
            </div>

            <select
              aria-label="Tahun akademik"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="2025/2026">
                Tahun Akademik 2025/2026
              </option>
              <option value="2024/2025">
                Tahun Akademik 2024/2025
              </option>
              <option value="2026/2027">
                Tahun Akademik 2026/2027
              </option>
            </select>

            <select
              aria-label="Semester"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              <option value="Ganjil">Semester Ganjil</option>
              <option value="Genap">Semester Genap</option>
            </select>

            <select
              aria-label="Siklus SPMI"
              value={cycle}
              onChange={(e) => setCycle(e.target.value)}
            >
              <option value="X">Siklus SPMI X</option>
              <option value="XI">Siklus SPMI XI</option>
              <option value="XII">Siklus SPMI XII</option>
            </select>
          </div>

          <div className="du-period-right">
            <span className="du-status">
              <span className="du-dot" />
              Siklus Aktif Berjalan
            </span>

            <button
              className="du-icon-button"
              onClick={resetPeriod}
              title="Reset periode"
              aria-label="Reset periode"
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </section>

        {/* STATISTIK */}
        <div className="du-stats">
          <div className="du-card du-stat">
            <div className="du-stat-top">
              <span>Standar Ditugaskan</span>

              <div className="du-stat-icon">
                <ClipboardCheck size={21} />
              </div>
            </div>

            <h3>{standards.length}</h3>

            <p>
              <span className="du-dot" />
              SN-Dikti & Standar Mutu UIS
            </p>
          </div>

          <div className="du-card du-stat">
            <div className="du-stat-top">
              <span>Total Indikator</span>

              <div className="du-stat-icon">
                <ListChecks size={21} />
              </div>
            </div>

            <h3>{totalIndicators}</h3>

            <p>
              <strong>14 Kuantitatif</strong>
              {" • "}4 Kualitatif
            </p>
          </div>

          <div className="du-card du-stat">
            <div className="du-stat-top">
              <span>Indikator Tercapai</span>

              <div className="du-stat-icon du-icon-green">
                <CircleCheck size={21} />
              </div>
            </div>

            <h3 className="du-green">
              {totalAchieved}
              <small> / {totalIndicators}</small>
            </h3>

            <div className="du-stat-bottom">
              <span>
                {totalPending} Menunggu Verifikasi AMI
              </span>

              <strong>
                {formatPercent(achievement)}
              </strong>
            </div>
          </div>

          <div className="du-card du-stat">
            <div className="du-stat-top">
              <span>Capaian Indikator Mutu</span>

              <div className="du-stat-icon">
                <TrendingUp size={21} />
              </div>
            </div>

            <h3 className="du-green">
              {formatPercent(achievement)}
            </h3>

            <div className="du-progress">
              <div style={{ width: `${achievement}%` }} />
            </div>

            <div className="du-stat-bottom">
              <span>Target SPMI: 80,0%</span>

              <strong>
                Selisih: {formatPercent(achievement - 80)}
              </strong>
            </div>
          </div>
        </div>

        {/* TAB NAVIGASI */}
        <div className="du-card du-tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                className={`du-tab ${
                  activeTab === tab.id
                    ? "du-tab-active"
                    : ""
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={17} />
                {tab.label}

                {tab.count !== undefined && (
                  <span className="du-tab-count">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* PROGRES PPEPP */}
        {activeTab === "ringkasan" && (
          <section className="du-card du-cycle">
            <div className="du-section-heading">
              <div>
                <div className="du-cycle-title">
                  <h2>
                    Progres Siklus PPEPP
                    {" (Siklus " + cycle + ") — "}
                    {unit.name}
                  </h2>

                  <span className="du-status">
                    <span className="du-dot" />
                    Fase Pelaksanaan
                  </span>
                </div>

                <p>
                  Alur tahapan Penetapan, Pelaksanaan,
                  Evaluasi (AMI), Pengendalian, dan
                  Peningkatan mutu.
                </p>
              </div>

              <span className="du-muted">
                Periode pilihan: TA {year} {semester}
              </span>
            </div>

            <div className="du-stage-grid">
              {stages.map((stage, index) => {
                const Icon = stage.icon;

                return (
                  <div
                    key={stage.name}
                    className={`du-stage ${stage.state}`}
                  >
                    <div className="du-stage-icon">
                      <Icon size={18} />
                    </div>

                    <h4>
                      {index + 1}. {stage.name}
                    </h4>

                    <strong>{stage.status}</strong>
                    <p>{stage.description}</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TABEL STANDAR */}
        {(activeTab === "ringkasan" ||
          activeTab === "standar") && (
          <section className="du-card du-table-card">
            <div className="du-table-heading">
              <div>
                <div className="du-table-title">
                  <h2>
                    {activeTab === "ringkasan"
                      ? "Ringkasan Standar & Indikator"
                      : "Daftar Standar & Indikator"}
                  </h2>

                  <span className="du-count-label">
                    {standards.length} Standar Terpilih
                  </span>
                </div>

                <p>
                  Daftar standar SPMI institusi yang
                  ditugaskan kepada {unit.name} beserta
                  status verifikasi capaian bukti kinerja.
                </p>
              </div>

              <div className="du-table-actions">
                <div className="du-search">
                  <Search size={16} />

                  <input
                    type="text"
                    placeholder="Saring tabel standar..."
                    aria-label="Cari standar mutu"
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                  />
                </div>

                <button
                  className="du-button du-button-soft"
                  onClick={downloadReport}
                >
                  <Download size={15} />
                  Unduh Rekap
                </button>
              </div>
            </div>

            <div className="du-table-scroll">
              <table className="du-table">
                <thead>
                  <tr>
                    <th>Nama Standar Mutu</th>
                    <th>Jml Indikator</th>
                    <th>Tercapai</th>
                    <th>Menunggu Verifikasi</th>
                    <th>Capaian Kinerja</th>
                    <th>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStandards.map((item) => {
                    const Icon = item.icon;

                    const percent =
                      (item.achieved / item.indicators) *
                      100;

                    return (
                      <tr key={item.id}>
                        <td>
                          <div className="du-standard-name">
                            <div className="du-standard-icon">
                              <Icon size={18} />
                            </div>

                            <div>
                              <strong>{item.name}</strong>

                              <span>
                                Kode: {item.code}
                                {" • "}
                                {item.description}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td>{item.indicators}</td>

                        <td>
                          <span className="du-achieved">
                            {item.achieved}
                          </span>
                        </td>

                        <td>
                          {item.pending > 0 ? (
                            <span className="du-pending">
                              {item.pending}
                            </span>
                          ) : (
                            <span className="du-muted">
                              0
                            </span>
                          )}
                        </td>

                        <td>
                          <div className="du-table-progress">
                            <div className="du-progress">
                              <div
                                style={{
                                  width: `${percent}%`,
                                }}
                              />
                            </div>

                            <strong>
                              {formatPercent(percent)}
                            </strong>
                          </div>
                        </td>

                        <td>
                          <button
                            className="du-detail-button"
                            onClick={() =>
                              setSelectedStandard(item)
                            }
                          >
                            Detail
                            <ChevronRight size={15} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredStandards.length === 0 && (
                    <tr>
                      <td colSpan={6}>
                        <div className="du-empty">
                          <Search size={28} />
                          Standar tidak ditemukan.
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="du-table-footer">
              <span>
                Menampilkan {filteredStandards.length} dari{" "}
                {standards.length} Standar SPMI
                {" • "}
                Total: {totalIndicators} Indikator
                {" ("}
                {totalAchieved} Tercapai,{" "}
                {totalPending} Menunggu Verifikasi)
              </span>

              <button
                className="du-detail-button"
                onClick={() => {
                  setSearch("");
                  setActiveTab("standar");
                }}
              >
                Lihat Semua Standar & Indikator
                <ArrowRight size={15} />
              </button>
            </div>
          </section>
        )}

        {/* TAB BUKTI KINERJA */}
        {activeTab === "dokumen" && (
          <section className="du-card du-empty">
            <FolderOpen size={40} />

            <h2>Bukti Kinerja (Dokumen)</h2>

            <p>
              Dokumen bukti kinerja {unit.name} akan
              ditampilkan setelah terhubung dengan
              backend SIMUTU UIS.
            </p>

            <button
              className="du-button du-button-outline"
              onClick={() => setActiveTab("standar")}
            >
              <ArrowLeft size={15} />
              Kembali ke Standar & Indikator
            </button>
          </section>
        )}

        {/* TAB RIWAYAT */}
        {activeTab === "riwayat" && (
          <section className="du-card du-empty">
            <History size={40} />

            <h2>Riwayat Siklus PPEPP</h2>

            <p>
              Riwayat pelaksanaan siklus PPEPP akan
              tersedia setelah integrasi backend.
            </p>
          </section>
        )}

        {/* MODAL EDIT UNIT */}
        {showEdit && (
          <div
            className="du-modal-overlay"
            onClick={() => setShowEdit(false)}
          >
            <div
              className="du-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="du-edit-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="du-modal-heading">
                <h2 id="du-edit-title">
                  Edit Unit Organisasi
                </h2>

                <button
                  className="du-icon-button"
                  onClick={() => setShowEdit(false)}
                  aria-label="Tutup"
                >
                  <X size={21} />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setUnit({ ...draft });
                  setShowEdit(false);
                }}
              >
                <label htmlFor="du-edit-name">
                  Nama Unit
                </label>

                <input
                  id="du-edit-name"
                  required
                  autoFocus
                  value={draft.name}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      name: e.target.value,
                    })
                  }
                />

                <label htmlFor="du-edit-code">
                  Kode Unit
                </label>

                <input
                  id="du-edit-code"
                  value={draft.code}
                  readOnly
                />

                <label htmlFor="du-edit-type">
                  Jenis Unit
                </label>

                <input
                  id="du-edit-type"
                  required
                  value={draft.type}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      type: e.target.value,
                    })
                  }
                />

                <label htmlFor="du-edit-pic">
                  Penanggung Jawab
                </label>

                <input
                  id="du-edit-pic"
                  required
                  value={draft.pic}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      pic: e.target.value,
                    })
                  }
                />

                <label htmlFor="du-edit-status">
                  Status Unit
                </label>

                <select
                  id="du-edit-status"
                  value={draft.status}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      status: e.target.value,
                    })
                  }
                >
                  <option>Aktif</option>
                  <option>Nonaktif</option>
                </select>

                <p className="du-muted">
                  Perubahan sementara hanya disimpan
                  pada tampilan frontend.
                </p>

                <div className="du-modal-actions">
                  <button
                    type="button"
                    className="du-button du-button-outline"
                    onClick={() => setShowEdit(false)}
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    className="du-button du-button-primary"
                  >
                    <Check size={16} />
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* =====================================
            MODAL DETAIL STANDAR MUTU - DESAIN BARU
        ====================================== */}

        {selectedStandard && (
          <div
            className="du-modal-overlay du-sm-overlay"
            onClick={() => setSelectedStandard(null)}
          >
            <div
              className="du-sm-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="du-sm-title"
              onClick={(e) => e.stopPropagation()}
            >

              {/* HEADER MODAL */}
              <div className="du-sm-header">
                <div className="du-sm-header-left">
                  <div className="du-sm-header-icon">
                    <ClipboardCheck size={25} />
                  </div>

                  <div>
                    <h2 id="du-sm-title">
                      Detail Standar Mutu
                    </h2>

                    <p>
                      Monitoring Standar SPMI • SIMUTU UIS
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="du-sm-close"
                  aria-label="Tutup detail standar"
                  autoFocus
                  onClick={() => setSelectedStandard(null)}
                >
                  <X size={22} />
                </button>
              </div>

              {/* BODY MODAL */}
              <div className="du-sm-body">

                {/* INFORMASI STANDAR */}
                <section className="du-sm-banner">
                  <div className="du-sm-banner-top">
                    <span className="du-sm-code">
                      {selectedStandard.code}
                    </span>

                    <span
                      className={`du-sm-status ${
                        isComplete ? "complete" : "process"
                      }`}
                    >
                      {isComplete ? (
                        <CircleCheck size={14} />
                      ) : (
                        <Clock size={14} />
                      )}

                      {isComplete
                        ? "Tercapai Sepenuhnya"
                        : "Belum Tercapai Sepenuhnya"}
                    </span>
                  </div>

                  <div className="du-sm-standard">
                    <div className="du-sm-standard-icon">
                      <StandardIcon size={28} />
                    </div>

                    <div>
                      <h3>{selectedStandard.name}</h3>
                      <p>{selectedStandard.description}</p>
                    </div>
                  </div>

                  <div className="du-sm-meta">
                    <div>
                      <Landmark size={15} />
                      <span>
                        Unit: <strong>{unit.name}</strong>
                      </span>
                    </div>

                    <div>
                      <CalendarDays size={15} />
                      <span>
                        Periode: {year} • {semester}
                      </span>
                    </div>

                    <div>
                      <RefreshCw size={15} />
                      <span>Siklus SPMI {cycle}</span>
                    </div>
                  </div>
                </section>

                {/* STATISTIK INDIKATOR */}
                <section className="du-sm-section">
                  <div className="du-sm-section-title">
                    <ListChecks size={18} />
                    <h3>Ringkasan Kinerja Standar</h3>
                  </div>

                  <div className="du-sm-stat-grid">
                    <div className="du-sm-stat-card">
                      <div className="du-sm-stat-top">
                        <div className="du-sm-stat-icon blue">
                          <ListChecks size={20} />
                        </div>

                        <span>Total</span>
                      </div>

                      <h4>{selectedStandard.indicators}</h4>
                      <p>Jumlah Indikator</p>
                      <small>Indikator yang ditugaskan</small>
                    </div>

                    <div className="du-sm-stat-card">
                      <div className="du-sm-stat-top">
                        <div className="du-sm-stat-icon green">
                          <CircleCheck size={20} />
                        </div>

                        <span>Tercapai</span>
                      </div>

                      <h4 className="du-sm-text-green">
                        {selectedStandard.achieved}
                      </h4>

                      <p>Indikator Tercapai</p>
                      <small>Memenuhi capaian mutu</small>
                    </div>

                    <div className="du-sm-stat-card">
                      <div className="du-sm-stat-top">
                        <div className="du-sm-stat-icon orange">
                          <Clock size={20} />
                        </div>

                        <span>Verifikasi</span>
                      </div>

                      <h4 className="du-sm-text-orange">
                        {selectedStandard.pending}
                      </h4>

                      <p>Menunggu Verifikasi</p>
                      <small>Memerlukan pemeriksaan</small>
                    </div>
                  </div>
                </section>

                {/* ANALISIS CAPAIAN KINERJA */}
                <section className="du-sm-chart-card">
                  <div className="du-sm-section-title">
                    <TrendingUp size={18} />
                    <h3>Analisis Capaian Kinerja</h3>
                  </div>

                  <p className="du-sm-section-description">
                    Persentase pemenuhan indikator pada
                    standar mutu yang dipilih.
                  </p>

                  <div className="du-sm-chart-content">

                    {/* DONUT CHART */}
                    <div
                      className="du-sm-donut"
                      role="img"
                      aria-label={`Capaian ${formatPercent(
                        standardPercent
                      )}, menunggu verifikasi ${formatPercent(
                        pendingPercent
                      )}`}
                      style={{
                        background: `conic-gradient(
                          #006b4d 0% ${standardPercent}%,
                          #d97706 ${standardPercent}% ${
                            standardPercent + pendingPercent
                          }%,
                          #e5ebe8 ${
                            standardPercent + pendingPercent
                          }% 100%
                        )`,
                      }}
                    >
                      <div className="du-sm-donut-inner">
                        <strong>
                          {formatPercent(standardPercent)}
                        </strong>

                        <span>Capaian Kinerja</span>
                      </div>
                    </div>

                    {/* LEGENDA GRAFIK */}
                    <div className="du-sm-chart-info">
                      <div className="du-sm-legend">
                        <div className="du-sm-legend-label">
                          <span className="du-sm-legend-dot green" />
                          Indikator Tercapai
                        </div>

                        <strong>
                          {selectedStandard.achieved}
                          {" / "}
                          {selectedStandard.indicators}
                        </strong>
                      </div>

                      <div className="du-sm-legend">
                        <div className="du-sm-legend-label">
                          <span className="du-sm-legend-dot orange" />
                          Menunggu Verifikasi
                        </div>

                        <strong>
                          {selectedStandard.pending}
                        </strong>
                      </div>

                      <div className="du-sm-legend">
                        <div className="du-sm-legend-label">
                          <span className="du-sm-legend-dot gray" />
                          Indikator Lainnya
                        </div>

                        <strong>{remaining}</strong>
                      </div>

                      <div className="du-sm-progress-label">
                        <span>Progres Pemenuhan</span>

                        <strong>
                          {formatPercent(standardPercent)}
                        </strong>
                      </div>

                      <div
                        className="du-sm-progress-track"
                        role="progressbar"
                        aria-label="Progres pemenuhan"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={standardPercent}
                      >
                        <div
                          style={{
                            width: `${standardPercent}%`,
                          }}
                        />
                      </div>

                      <p className="du-sm-progress-caption">
                        {selectedStandard.achieved} dari{" "}
                        {selectedStandard.indicators} indikator
                        telah tercapai.
                      </p>
                    </div>
                  </div>
                </section>

                {/* RINCIAN INDIKATOR */}
                <section className="du-sm-indicator-card">
                  <div className="du-sm-indicator-heading">
                    <div>
                      <div className="du-sm-section-title">
                        <FileText size={18} />
                        <h3>Rincian Indikator Mutu</h3>
                      </div>

                      <p className="du-sm-section-description">
                        Ringkasan status indikator standar.
                      </p>
                    </div>

                    <span className="du-sm-count">
                      {selectedStandard.indicators} Indikator
                    </span>
                  </div>

                  <div className="du-sm-table-scroll">
                    <table className="du-sm-table">
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>Kelompok Indikator</th>
                          <th>Jumlah</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr>
                          <td>01</td>

                          <td>
                            <div className="du-sm-indicator-name">
                              <strong>Indikator Terpenuhi</strong>

                              <span>
                                Pemenuhan capaian standar
                              </span>
                            </div>
                          </td>

                          <td>{selectedStandard.achieved}</td>

                          <td>
                            <span className="du-sm-indicator-status complete">
                              <CircleCheck size={13} />
                              Tercapai
                            </span>
                          </td>
                        </tr>

                        <tr>
                          <td>02</td>

                          <td>
                            <div className="du-sm-indicator-name">
                              <strong>
                                Indikator dalam Verifikasi
                              </strong>

                              <span>
                                Pemeriksaan bukti kinerja
                              </span>
                            </div>
                          </td>

                          <td>{selectedStandard.pending}</td>

                          <td>
                            <span
                              className={`du-sm-indicator-status ${
                                selectedStandard.pending > 0
                                  ? "process"
                                  : "complete"
                              }`}
                            >
                              {selectedStandard.pending > 0 ? (
                                <Clock size={13} />
                              ) : (
                                <CircleCheck size={13} />
                              )}

                              {selectedStandard.pending > 0
                                ? "Menunggu Verifikasi"
                                : "Tidak Ada Antrean"}
                            </span>
                          </td>
                        </tr>

                        {remaining > 0 && (
                          <tr>
                            <td>03</td>

                            <td>
                              <div className="du-sm-indicator-name">
                                <strong>
                                  Indikator Lainnya
                                </strong>
                              </div>
                            </td>

                            <td>{remaining}</td>

                            <td>
                              <span className="du-sm-indicator-status process">
                                Belum Tercapai
                              </span>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="du-sm-data-note">
                    <Info size={15} />

                    <p>
                      Nama, kode, target, dan dokumen setiap
                      indikator akan tersedia setelah
                      integrasi database SIMUTU UIS.
                    </p>
                  </div>
                </section>

                {/* HASIL EVALUASI */}
                <div
                  className={`du-sm-evaluation ${
                    isComplete ? "complete" : "process"
                  }`}
                >
                  <div className="du-sm-evaluation-icon">
                    {isComplete ? (
                      <ShieldCheck size={24} />
                    ) : (
                      <Info size={24} />
                    )}
                  </div>

                  <div>
                    <h4>
                      {isComplete
                        ? "Seluruh Indikator Telah Tercapai"
                        : "Pemenuhan Standar Belum Lengkap"}
                    </h4>

                    <p>
                      {isComplete
                        ? `Standar mutu ini telah mencapai ${formatPercent(
                            standardPercent
                          )}. Seluruh indikator yang ditugaskan telah terpenuhi.`
                        : `Capaian standar saat ini sebesar ${formatPercent(
                            standardPercent
                          )}. Terdapat ${
                            selectedStandard.pending
                          } indikator yang masih menunggu verifikasi.`}
                    </p>
                  </div>
                </div>

                <div className="du-sm-demo-note">
                  <Info size={14} />
                  <span>
                    Data contoh frontend • Pilihan periode
                    belum memfilter data standar.
                  </span>
                </div>
              </div>

              {/* FOOTER MODAL */}
              <div className="du-sm-footer">
                <div className="du-sm-footer-info">
                  <ShieldCheck size={17} />

                  <span>
                    Sistem Penjaminan Mutu Internal UIS
                  </span>
                </div>

                <div className="du-sm-footer-actions">
                  <button
                    type="button"
                    className="du-sm-button du-sm-button-outline"
                    onClick={() => setSelectedStandard(null)}
                  >
                    Tutup
                  </button>

                  <button
                    type="button"
                    className="du-sm-button du-sm-button-primary"
                    onClick={() => {
                      setSelectedStandard(null);
                      setActiveTab("dokumen");
                    }}
                  >
                    <FolderOpen size={17} />
                    Lihat Bukti Kinerja
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default DetailUnitPage;
