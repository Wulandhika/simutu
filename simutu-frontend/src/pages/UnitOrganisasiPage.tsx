import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  Building2,
  GraduationCap,
  BookOpen,
  BriefcaseBusiness,
  Download,
  Plus,
  Search,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  MoreVertical,
  Eye,
  Pencil,
  ListChecks,
  UserPlus,
  Ban,
  ShieldCheck,
  Wallet,
  FlaskConical,
  Scale,
  Stethoscope,
  Code2,
  Database,
  X,
} from "lucide-react";

import AdminLayout from "../components/AdminLayout";
import "./UnitOrganisasiPage.css";

type Unit = {
  id: number;
  kode: string;
  nama: string;
  jenis: string;
  pic: string;
  jabatan: string;
  standar: number;
  indikator: number;
  status: "Aktif" | "Nonaktif";
  parentId?: number;
};

const jenisUnit = [
  "Lembaga",
  "Biro / Bagian",
  "Fakultas",
  "Program Studi",
  "Pascasarjana",
];

const initialUnits: Unit[] = [
  {
    id: 1,
    kode: "BPM-UIS",
    nama: "BPM UIS (Badan Penjaminan Mutu)",
    jenis: "Lembaga",
    pic: "Dr. Ir. Hendra, M.Kom",
    jabatan: "Ketua BPM",
    standar: 24,
    indikator: 76,
    status: "Aktif",
  },
  {
    id: 2,
    kode: "KEU-002",
    nama: "Bagian Keuangan",
    jenis: "Biro / Bagian",
    pic: "Hj. Siti Nurjanah, S.E., M.M.",
    jabatan: "Kabag Keuangan",
    standar: 6,
    indikator: 18,
    status: "Aktif",
  },
  {
    id: 3,
    kode: "ASP-003",
    nama: "Bagian Aset & Sarana Prasarana",
    jenis: "Biro / Bagian",
    pic: "Ir. M. Taufik, M.T.",
    jabatan: "Kabag Aset & Sarpras",
    standar: 5,
    indikator: 16,
    status: "Aktif",
  },
  {
    id: 4,
    kode: "FST-UIS",
    nama: "Fakultas Sains & Teknologi",
    jenis: "Fakultas",
    pic: "Dr. Oksep Adiyanto, S.T., M.T.",
    jabatan: "Dekan FTIK / FST",
    standar: 8,
    indikator: 24,
    status: "Aktif",
  },
  {
    id: 5,
    kode: "PRODI-TI",
    nama: "Program Studi Teknik Informatika (S1)",
    jenis: "Program Studi",
    pic: "Fitri Wahyuni, M.Kom",
    jabatan: "Kaprodi TI",
    standar: 9,
    indikator: 32,
    status: "Aktif",
    parentId: 4,
  },
  {
    id: 6,
    kode: "PRODI-SI",
    nama: "Program Studi Sistem Informasi (S1)",
    jenis: "Program Studi",
    pic: "Ridwan, S.Kom., M.S.I.",
    jabatan: "Kaprodi SI",
    standar: 9,
    indikator: 28,
    status: "Aktif",
    parentId: 4,
  },
  {
    id: 7,
    kode: "FEB-UIS",
    nama: "Fakultas Ekonomi & Bisnis",
    jenis: "Fakultas",
    pic: "Dr. H. Mustaqim, S.E., M.Si.",
    jabatan: "Dekan FEB",
    standar: 7,
    indikator: 22,
    status: "Aktif",
  },
  {
    id: 8,
    kode: "FH-UIS",
    nama: "Fakultas Hukum",
    jenis: "Fakultas",
    pic: "Dr. H. M. Alfan, S.H., M.H.",
    jabatan: "Dekan FH",
    standar: 7,
    indikator: 19,
    status: "Aktif",
  },
  {
    id: 9,
    kode: "FK-UIS",
    nama: "Fakultas Kedokteran",
    jenis: "Fakultas",
    pic: "dr. Suryo Wibowo, Sp.A.",
    jabatan: "Dekan FK",
    standar: 8,
    indikator: 26,
    status: "Aktif",
  },
  {
    id: 10,
    kode: "PASC-UIS",
    nama: "Program Pascasarjana",
    jenis: "Pascasarjana",
    pic: "Prof. Dr. Ir. Budi Hartono, M.T.",
    jabatan: "Direktur Pascasarjana",
    standar: 6,
    indikator: 18,
    status: "Aktif",
  },
  {
    id: 11,
    kode: "PRODI-MNJ",
    nama: "Program Studi Manajemen (S1)",
    jenis: "Program Studi",
    pic: "-",
    jabatan: "Kaprodi Manajemen",
    standar: 8,
    indikator: 20,
    status: "Aktif",
    parentId: 7,
  },
  {
    id: 12,
    kode: "PRODI-AKT",
    nama: "Program Studi Akuntansi (S1)",
    jenis: "Program Studi",
    pic: "-",
    jabatan: "Kaprodi Akuntansi",
    standar: 8,
    indikator: 20,
    status: "Aktif",
    parentId: 7,
  },
  ...Array.from({ length: 6 }, (_, index): Unit => ({
    id: 13 + index,
    kode: `PRODI-${String(index + 3).padStart(3, "0")}`,
    nama: `Program Studi Contoh ${index + 3}`,
    jenis: "Program Studi",
    pic: "-",
    jabatan: "Ketua Program Studi",
    standar: 0,
    indikator: 0,
    status: "Aktif",
    parentId: [7, 8, 8, 9, 9, 10][index],
  })),
];

const emptyForm: Omit<Unit, "id"> = {
  kode: "",
  nama: "",
  jenis: "Lembaga",
  pic: "",
  jabatan: "",
  standar: 0,
  indikator: 0,
  status: "Aktif",
};

// Daftar halaman detail yang sudah tersedia.
// Unit lainnya dapat ditambahkan nanti.

const detailRoutes: Record<string, string> = {
  "KEU-002": "/unit-organisasi/KEU-002",
};

function getUnitIcon(unit: Unit) {
  switch (unit.kode) {
    case "BPM-UIS":
      return ShieldCheck;
    case "KEU-002":
      return Wallet;
    case "ASP-003":
      return BriefcaseBusiness;
    case "FST-UIS":
      return FlaskConical;
    case "FH-UIS":
      return Scale;
    case "FK-UIS":
      return Stethoscope;
    case "PRODI-TI":
      return Code2;
    case "PRODI-SI":
      return Database;
    case "PASC-UIS":
      return GraduationCap;
    default:
      return Building2;
  }
}

function UnitOrganisasiPage() {
  const navigate = useNavigate();

  const [units, setUnits] = useState<Unit[]>(initialUnits);
  const [search, setSearch] = useState("");
  const [filterJenis, setFilterJenis] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const [expanded, setExpanded] = useState<number[]>([4]);
  const [activeMenu, setActiveMenu] = useState<number | null>(null);

  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [detailUnit, setDetailUnit] = useState<Unit | null>(null);

  const [form, setForm] = useState<Omit<Unit, "id">>({
    ...emptyForm,
  });

  const pageSize = 8;

  // STATISTIK

  const stats = [
    {
      label: "Total Unit Organisasi",
      value: units.length,
      icon: Building2,
      green: false,
    },
    {
      label: "Fakultas",
      value: units.filter((u) => u.jenis === "Fakultas").length,
      icon: GraduationCap,
      green: true,
    },
    {
      label: "Program Studi",
      value: units.filter((u) => u.jenis === "Program Studi").length,
      icon: BookOpen,
      green: true,
    },
    {
      label: "Unit Lainnya",
      value: units.filter(
        (u) =>
          u.jenis !== "Fakultas" &&
          u.jenis !== "Program Studi"
      ).length,
      icon: BriefcaseBusiness,
      green: false,
    },
  ];

  // PENCARIAN DAN FILTER

  const isFiltering =
    search.trim() !== "" ||
    filterJenis !== "all" ||
    filterStatus !== "all";

  const filteredUnits = units.filter((unit) => {
    const keyword = search.toLowerCase().trim();

    const matchesSearch =
      unit.nama.toLowerCase().includes(keyword) ||
      unit.kode.toLowerCase().includes(keyword);

    const matchesJenis =
      filterJenis === "all" ||
      unit.jenis === filterJenis;

    const matchesStatus =
      filterStatus === "all" ||
      unit.status === filterStatus;

    return matchesSearch && matchesJenis && matchesStatus;
  });

  const tableUnits = isFiltering
    ? filteredUnits
    : units.filter((unit) => !unit.parentId);

  const totalPages = Math.max(
    1,
    Math.ceil(tableUnits.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedUnits = tableUnits.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // NAVIGASI DETAIL UNIT

  function openUnitDetail(unit: Unit) {
    setActiveMenu(null);

    const route = detailRoutes[unit.kode];

    if (route) {
      navigate(route);
      return;
    }

    // Unit yang belum mempunyai halaman detail
    // tetap menggunakan modal informasi.

    setDetailUnit(unit);
  }

  // EXPAND PROGRAM STUDI

  function toggleExpand(id: number) {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function resetFilter() {
    setSearch("");
    setFilterJenis("all");
    setFilterStatus("all");
    setPage(1);
    setActiveMenu(null);
  }

  // TAMBAH DAN EDIT UNIT

  function openAddForm() {
    setEditingId(null);
    setForm({ ...emptyForm });
    setActiveMenu(null);
    setShowForm(true);
  }

  function openEditForm(unit: Unit) {
    const { id, ...data } = unit;

    setEditingId(id);
    setForm(data);
    setActiveMenu(null);
    setShowForm(true);
  }

  function updateForm<K extends keyof Omit<Unit, "id">>(
    key: K,
    value: Omit<Unit, "id">[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function saveUnit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const kode = form.kode.trim().toUpperCase();

    const duplicate = units.some(
      (unit) =>
        unit.kode.toUpperCase() === kode &&
        unit.id !== editingId
    );

    if (duplicate) {
      alert("Kode unit sudah digunakan.");
      return;
    }

    if (!form.nama.trim() || !kode) {
      alert("Nama dan kode unit wajib diisi.");
      return;
    }

    const originalUnit = units.find(
      (unit) => unit.id === editingId
    );

    if (
      originalUnit &&
      detailRoutes[originalUnit.kode] &&
      originalUnit.kode !== kode
    ) {
      alert(
        "Kode unit ini terhubung dengan halaman detail dan belum dapat diubah."
      );
      return;
    }

    if (form.jenis === "Program Studi") {
      const validParent = units.some(
        (unit) =>
          unit.id === form.parentId &&
          unit.id !== editingId &&
          (
            unit.jenis === "Fakultas" ||
            unit.jenis === "Pascasarjana"
          )
      );

      if (!validParent) {
        alert("Pilih unit induk program studi.");
        return;
      }
    }

    const hasChildren = units.some(
      (unit) => unit.parentId === editingId
    );

    if (
      hasChildren &&
      form.jenis !== "Fakultas" &&
      form.jenis !== "Pascasarjana"
    ) {
      alert("Unit ini masih memiliki program studi.");
      return;
    }

    const newData = {
      ...form,
      kode,
      nama: form.nama.trim(),
      parentId:
        form.jenis === "Program Studi"
          ? form.parentId
          : undefined,
    };

    if (editingId !== null) {
      setUnits((previous) =>
        previous.map((unit) =>
          unit.id === editingId
            ? { ...newData, id: editingId }
            : unit
        )
      );
    } else {
      setUnits((previous) => [
        ...previous,
        {
          ...newData,
          id: Date.now(),
        },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
  }

  // STATUS UNIT

  function toggleStatus(unit: Unit) {
    const nextStatus =
      unit.status === "Aktif" ? "Nonaktif" : "Aktif";

    const confirmed = window.confirm(
      `Ubah status ${unit.nama} menjadi ${nextStatus}?`
    );

    if (!confirmed) return;

    setUnits((previous) =>
      previous.map((item) =>
        item.id === unit.id
          ? { ...item, status: nextStatus }
          : item
      )
    );

    setActiveMenu(null);
  }

  // EKSPOR CSV

  function exportCSV() {
    const headers = [
      "Kode Unit",
      "Nama Unit",
      "Jenis Unit",
      "Penanggung Jawab",
      "Jabatan",
      "Standar",
      "Indikator",
      "Status",
    ];

    const rows = units.map((unit) => [
      unit.kode,
      unit.nama,
      unit.jenis,
      unit.pic,
      unit.jabatan,
      unit.standar,
      unit.indikator,
      unit.status,
    ]);

    const escapeCSV = (value: string | number) => {
      let text = String(value);

      if (/^[=+\-@\t\r]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "struktur-unit-organisasi-simutu.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  // RENDER BARIS TABEL

  function renderUnitRow(unit: Unit, isChild = false) {
    const Icon = getUnitIcon(unit);

    const children = units.filter(
      (item) => item.parentId === unit.id
    );

    const isExpanded = expanded.includes(unit.id);

    const hasDetailPage = Boolean(
      detailRoutes[unit.kode]
    );

    return (
      <tr
        key={unit.id}
        className={[
          isChild ? "uo-child-row" : "",
          isExpanded && children.length > 0
            ? "uo-expanded-row"
            : "",
        ].join(" ")}
      >
        <td>
          <div className="uo-unit-name">
            {isChild && (
              <span className="uo-child-arrow">↳</span>
            )}

            {!isChild && children.length > 0 && (
              <button
                type="button"
                className="uo-expand-button"
                aria-label="Buka atau tutup program studi"
                aria-expanded={isExpanded}
                onClick={() => toggleExpand(unit.id)}
              >
                {isExpanded ? (
                  <ChevronDown size={17} />
                ) : (
                  <ChevronRight size={17} />
                )}
              </button>
            )}

            <div
              className={`uo-unit-icon ${
                isExpanded && children.length > 0
                  ? "uo-unit-icon-active"
                  : ""
              }`}
            >
              <Icon size={18} />
            </div>

            <div className="uo-name-content">
              <button
                type="button"
                className="uo-name-button"
                title={`Lihat detail ${unit.nama}`}
                onClick={() => openUnitDetail(unit)}
              >
                {unit.nama}
              </button>

              <span className="uo-unit-code">
                {unit.kode}

                {children.length > 0 &&
                  ` • ${children.length} Prodi`}
              </span>
            </div>
          </div>
        </td>

        <td>
          <span
            className={`uo-type-badge ${
              unit.jenis === "Fakultas" ||
              unit.jenis === "Lembaga"
                ? "uo-type-green"
                : ""
            }`}
          >
            {unit.jenis}
          </span>
        </td>

        <td>
          <div className="uo-pic-name">
            {unit.pic || "-"}
          </div>

          <div className="uo-pic-position">
            {unit.jabatan || "-"}
          </div>
        </td>

        <td className="uo-number">
          {unit.standar}
        </td>

        <td className="uo-number uo-indicator">
          {unit.indikator}
        </td>

        <td className="uo-center">
          <span
            className={`uo-status ${
              unit.status === "Aktif"
                ? "uo-status-active"
                : "uo-status-inactive"
            }`}
          >
            {unit.status}
          </span>
        </td>

        <td className="uo-center">
          <div className="uo-action-wrapper">

            {/* TOMBOL DETAIL LANGSUNG */}

            <button
              type="button"
              className={`uo-view-button ${
                hasDetailPage
                  ? "uo-view-available"
                  : ""
              }`}
              title={`Lihat detail ${unit.nama}`}
              aria-label={`Lihat detail ${unit.nama}`}
              onClick={() => openUnitDetail(unit)}
            >
              <Eye size={16} />
            </button>

            {/* TOMBOL TITIK TIGA */}

            <button
              type="button"
              className="uo-action-button"
              aria-label={`Menu aksi ${unit.nama}`}
              aria-expanded={activeMenu === unit.id}
              onClick={(event) => {
                event.stopPropagation();

                setActiveMenu(
                  activeMenu === unit.id
                    ? null
                    : unit.id
                );
              }}
            >
              <MoreVertical size={19} />
            </button>

            {activeMenu === unit.id && (
              <div
                className="uo-dropdown"
                onClick={(event) =>
                  event.stopPropagation()
                }
              >
                <button
                  type="button"
                  onClick={() => openUnitDetail(unit)}
                >
                  <Eye size={16} />
                  Lihat Detail
                </button>

                <button
                  type="button"
                  onClick={() => openEditForm(unit)}
                >
                  <Pencil size={16} />
                  Edit Unit
                </button>

                <button
                  type="button"
                  onClick={() => openEditForm(unit)}
                >
                  <ListChecks size={16} />
                  Atur Standar & Indikator
                </button>

                <button
                  type="button"
                  onClick={() => openEditForm(unit)}
                >
                  <UserPlus size={16} />
                  Kelola Penanggung Jawab
                </button>

                <div className="uo-dropdown-divider" />

                <button
                  type="button"
                  className={
                    unit.status === "Aktif"
                      ? "uo-danger"
                      : "uo-activate"
                  }
                  onClick={() => toggleStatus(unit)}
                >
                  <Ban size={16} />

                  {unit.status === "Aktif"
                    ? "Nonaktifkan Unit"
                    : "Aktifkan Unit"}
                </button>
              </div>
            )}
          </div>
        </td>
      </tr>
    );
  }

  return (
    <AdminLayout title="Unit Organisasi">
      <div
        className="uo-page"
        onClick={() => setActiveMenu(null)}
      >
        {/* JUDUL HALAMAN */}

        <div className="uo-page-heading">
          <div>
            <h1>Unit Organisasi</h1>

            <p>
              Kelola struktur organisasi, fakultas,
              program studi, dan penugasan mutu setiap unit.
            </p>
          </div>

          <div className="uo-heading-actions">
            <button
              type="button"
              className="uo-button uo-button-outline"
              onClick={exportCSV}
            >
              <Download size={17} />
              Ekspor Struktur
            </button>

            <button
              type="button"
              className="uo-button uo-button-primary"
              onClick={openAddForm}
            >
              <Plus size={19} />
              Tambah Unit
            </button>
          </div>
        </div>

        {/* KARTU STATISTIK */}

        <div className="uo-stat-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                className="uo-stat-card"
                key={stat.label}
              >
                <div>
                  <p>{stat.label}</p>
                  <h2>{stat.value}</h2>
                </div>

                <div
                  className={`uo-stat-icon ${
                    stat.green
                      ? "uo-stat-icon-green"
                      : ""
                  }`}
                >
                  <Icon size={22} />
                </div>
              </div>
            );
          })}
        </div>

        {/* DAFTAR UNIT ORGANISASI */}

        <section className="uo-table-card">
          <div className="uo-table-heading">
            <div className="uo-table-title">
              <h2>Daftar Unit Organisasi</h2>

              <p>
                Klik nama unit atau ikon mata untuk
                melihat detail unit organisasi.
              </p>
            </div>

            <div className="uo-filters">
              <div className="uo-search">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Cari nama atau kode unit..."
                  aria-label="Cari unit organisasi"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                />
              </div>

              <select
                aria-label="Filter jenis unit"
                value={filterJenis}
                onChange={(event) => {
                  setFilterJenis(event.target.value);
                  setPage(1);
                }}
              >
                <option value="all">
                  Semua Jenis Unit
                </option>

                {jenisUnit.map((jenis) => (
                  <option key={jenis} value={jenis}>
                    {jenis}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter status"
                value={filterStatus}
                onChange={(event) => {
                  setFilterStatus(event.target.value);
                  setPage(1);
                }}
              >
                <option value="all">
                  Semua Status
                </option>
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">
                  Nonaktif
                </option>
              </select>

              <button
                type="button"
                className="uo-reset-button"
                title="Reset Filter"
                aria-label="Reset filter"
                onClick={resetFilter}
              >
                <RefreshCw size={16} />
              </button>
            </div>
          </div>

          {/* TABEL */}

          <div className="uo-table-scroll">
            <table className="uo-table">
              <thead>
                <tr>
                  <th>Nama Unit Organisasi</th>
                  <th>Jenis Unit</th>
                  <th>Penanggung Jawab (PIC)</th>
                  <th className="uo-center">Standar</th>
                  <th className="uo-center">Indikator</th>
                  <th className="uo-center">Status</th>
                  <th className="uo-center">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {paginatedUnits.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="uo-empty"
                    >
                      <Search size={30} />
                      <h3>Unit tidak ditemukan</h3>
                      <p>
                        Coba gunakan kata kunci lainnya.
                      </p>
                    </td>
                  </tr>
                ) : (
                  paginatedUnits.flatMap((unit) => {
                    const rows = [
                      renderUnitRow(
                        unit,
                        Boolean(unit.parentId)
                      ),
                    ];

                    if (
                      !isFiltering &&
                      expanded.includes(unit.id)
                    ) {
                      units
                        .filter(
                          (child) =>
                            child.parentId === unit.id
                        )
                        .forEach((child) => {
                          rows.push(
                            renderUnitRow(child, true)
                          );
                        });
                    }

                    return rows;
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}

          <div className="uo-pagination">
            <p>
              Menampilkan{" "}
              <strong>{paginatedUnits.length}</strong>{" "}
              dari{" "}
              <strong>{tableUnits.length}</strong>{" "}
              {isFiltering
                ? "hasil pencarian"
                : "unit induk"}
              {" "}• {units.length} total unit organisasi
            </p>

            <div className="uo-pagination-buttons">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setPage(currentPage - 1)
                }
              >
                <ChevronLeft size={15} />
                Sebelumnya
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((number) => (
                <button
                  type="button"
                  key={number}
                  className={
                    currentPage === number
                      ? "uo-page-active"
                      : ""
                  }
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ))}

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setPage(currentPage + 1)
                }
              >
                Berikutnya
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* MODAL TAMBAH DAN EDIT UNIT */}

        {showForm && (
          <div
            className="uo-modal-overlay"
            onClick={() => setShowForm(false)}
          >
            <div
              className="uo-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="uo-form-title"
              onClick={(event) =>
                event.stopPropagation()
              }
            >
              <div className="uo-modal-header">
                <div>
                  <h2 id="uo-form-title">
                    {editingId !== null
                      ? "Edit Unit Organisasi"
                      : "Tambah Unit Organisasi"}
                  </h2>

                  <p>
                    Lengkapi informasi unit organisasi.
                  </p>
                </div>

                <button
                  type="button"
                  className="uo-close-button"
                  aria-label="Tutup formulir"
                  onClick={() => setShowForm(false)}
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={saveUnit}>
                <div className="uo-modal-body">
                  <div className="uo-form-grid">
                    <label>
                      Kode Unit

                      <input
                        required
                        placeholder="Contoh: FST-UIS"
                        value={form.kode}
                        readOnly={
                          editingId !== null &&
                          Boolean(
                            detailRoutes[
                              units.find(
                                (u) => u.id === editingId
                              )?.kode ?? ""
                            ]
                          )
                        }
                        onChange={(event) =>
                          updateForm(
                            "kode",
                            event.target.value
                          )
                        }
                      />
                    </label>

                    <label>
                      Jenis Unit

                      <select
                        value={form.jenis}
                        onChange={(event) =>
                          setForm((previous) => ({
                            ...previous,
                            jenis: event.target.value,
                            parentId: undefined,
                          }))
                        }
                      >
                        {jenisUnit.map((jenis) => (
                          <option
                            key={jenis}
                            value={jenis}
                          >
                            {jenis}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="uo-form-full">
                      Nama Unit Organisasi

                      <input
                        required
                        placeholder="Masukkan nama unit"
                        value={form.nama}
                        onChange={(event) =>
                          updateForm(
                            "nama",
                            event.target.value
                          )
                        }
                      />
                    </label>

                    {form.jenis === "Program Studi" && (
                      <label className="uo-form-full">
                        Unit Induk

                        <select
                          required
                          value={form.parentId ?? ""}
                          onChange={(event) =>
                            updateForm(
                              "parentId",
                              event.target.value
                                ? Number(
                                    event.target.value
                                  )
                                : undefined
                            )
                          }
                        >
                          <option value="">
                            Pilih Unit Induk
                          </option>

                          {units
                            .filter(
                              (unit) =>
                                unit.id !== editingId &&
                                (
                                  unit.jenis === "Fakultas" ||
                                  unit.jenis === "Pascasarjana"
                                )
                            )
                            .map((unit) => (
                              <option
                                key={unit.id}
                                value={unit.id}
                              >
                                {unit.nama}
                              </option>
                            ))}
                        </select>
                      </label>
                    )}

                    <label>
                      Penanggung Jawab (PIC)

                      <input
                        placeholder="Nama penanggung jawab"
                        value={form.pic}
                        onChange={(event) =>
                          updateForm(
                            "pic",
                            event.target.value
                          )
                        }
                      />
                    </label>

                    <label>
                      Jabatan

                      <input
                        placeholder="Masukkan jabatan"
                        value={form.jabatan}
                        onChange={(event) =>
                          updateForm(
                            "jabatan",
                            event.target.value
                          )
                        }
                      />
                    </label>

                    <label>
                      Jumlah Standar

                      <input
                        type="number"
                        min={0}
                        step={1}
                        required
                        value={form.standar}
                        onChange={(event) =>
                          updateForm(
                            "standar",
                            Number(event.target.value)
                          )
                        }
                      />
                    </label>

                    <label>
                      Jumlah Indikator

                      <input
                        type="number"
                        min={0}
                        step={1}
                        required
                        value={form.indikator}
                        onChange={(event) =>
                          updateForm(
                            "indikator",
                            Number(event.target.value)
                          )
                        }
                      />
                    </label>

                    <label className="uo-form-full">
                      Status

                      <select
                        value={form.status}
                        onChange={(event) =>
                          updateForm(
                            "status",
                            event.target.value as
                              | "Aktif"
                              | "Nonaktif"
                          )
                        }
                      >
                        <option value="Aktif">
                          Aktif
                        </option>

                        <option value="Nonaktif">
                          Nonaktif
                        </option>
                      </select>
                    </label>
                  </div>
                </div>

                <div className="uo-modal-footer">
                  <button
                    type="button"
                    className="uo-button uo-button-outline"
                    onClick={() => setShowForm(false)}
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    className="uo-button uo-button-primary"
                  >
                    Simpan Unit
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL DETAIL UNIT LAINNYA */}

        {detailUnit && (
          <div
            className="uo-modal-overlay"
            onClick={() => setDetailUnit(null)}
          >
            <div
              className="uo-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="uo-detail-title"
              onClick={(event) =>
                event.stopPropagation()
              }
            >
              <div className="uo-modal-header">
                <div>
                  <h2 id="uo-detail-title">
                    Detail Unit Organisasi
                  </h2>

                  <p>
                    Informasi lengkap unit organisasi.
                  </p>
                </div>

                <button
                  type="button"
                  className="uo-close-button"
                  aria-label="Tutup detail"
                  onClick={() => setDetailUnit(null)}
                >
                  <X size={21} />
                </button>
              </div>

              <div className="uo-modal-body">
                <div className="uo-detail-banner">
                  <Building2 size={30} />

                  <div>
                    <h3>{detailUnit.nama}</h3>
                    <p>{detailUnit.kode}</p>
                  </div>
                </div>

                <div className="uo-detail-grid">
                  {[
                    ["Jenis Unit", detailUnit.jenis],
                    ["Penanggung Jawab", detailUnit.pic],
                    ["Jabatan", detailUnit.jabatan],
                    ["Status", detailUnit.status],
                    ["Jumlah Standar", detailUnit.standar],
                    ["Jumlah Indikator", detailUnit.indikator],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="uo-modal-footer">
                <button
                  type="button"
                  className="uo-button uo-button-outline"
                  onClick={() => setDetailUnit(null)}
                >
                  Tutup
                </button>

                <button
                  type="button"
                  className="uo-button uo-button-primary"
                  onClick={() => {
                    openEditForm(detailUnit);
                    setDetailUnit(null);
                  }}
                >
                  <Pencil size={16} />
                  Edit Unit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default UnitOrganisasiPage;