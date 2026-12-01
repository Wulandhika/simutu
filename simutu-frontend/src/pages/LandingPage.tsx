import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Building2,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  Settings,
  Wallet,
  Users,
  Search,
  Clock,
  MapPin,
  Phone,
  Mail,
  LockKeyhole,
  Menu,
  X,
  Play,
  Pause,
  Target,
  CheckCircle2,
  TrendingUp,
  RefreshCw,
} from "lucide-react";

import PPEPPDetailModal from "../components/PPEPPDetailModal";
import "./LandingPage.css";

/* DATA PORTAL AKSES */

const portals = [
  {
    id: "super-admin",
    name: "Super Admin",
    category: "Administrator",
    color: "green",
    icon: Settings,
    description:
      "Pengelolaan sistem, pengguna, hak akses, dan konfigurasi SIMUTU UIS.",
    programs: [],
  },
  {
    id: "rektorat",
    name: "Rektorat",
    category: "Pimpinan Universitas",
    color: "green",
    icon: Building2,
    description:
      "Monitoring capaian mutu dan pengambilan keputusan strategis universitas.",
    programs: [],
  },
  {
    id: "lpmi",
    name: "LPMI / Penjaminan Mutu",
    category: "Penjaminan Mutu",
    color: "green",
    icon: ShieldCheck,
    description:
      "Pengelolaan standar SPMI, siklus PPEPP, audit mutu internal, dan evaluasi mutu.",
    programs: [],
  },
  {
    id: "keuangan",
    name: "Bagian Keuangan",
    category: "Unit Non-Akademik",
    color: "gray",
    icon: Wallet,
    description:
      "Pengelolaan indikator mutu keuangan, anggaran, dan pelaporan keuangan.",
    programs: [],
  },
  {
    id: "aset",
    name: "Bagian Aset & Sarana Prasarana",
    category: "Unit Non-Akademik",
    color: "gray",
    icon: Building2,
    description:
      "Monitoring standar sarana prasarana, inventaris, dan fasilitas universitas.",
    programs: [],
  },
  {
    id: "fst",
    name: "Fakultas Sains & Teknologi",
    category: "Unit Akademik",
    color: "blue",
    icon: GraduationCap,
    description:
      "Pengelolaan standar dan indikator mutu akademik Fakultas Sains dan Teknologi.",
    programs: [
      "Teknik Informatika",
      "Teknik Industri",
    ],
  },
  {
    id: "feb",
    name: "Fakultas Ekonomi & Bisnis",
    category: "Unit Akademik",
    color: "blue",
    icon: GraduationCap,
    description:
      "Monitoring dan evaluasi mutu akademik Fakultas Ekonomi dan Bisnis.",
    programs: [
      "Manajemen",
      "Akuntansi",
      "Program Studi Lainnya",
    ],
  },
  {
    id: "fik",
    name: "Fakultas Ilmu Kesehatan",
    category: "Unit Akademik",
    color: "blue",
    icon: GraduationCap,
    description:
      "Pengelolaan mutu pendidikan dan kegiatan akademik bidang kesehatan.",
    programs: [
      "Program Studi 1",
      "Program Studi 2",
      "Program Studi 3",
    ],
  },
  {
    id: "auditor",
    name: "Auditor Internal",
    category: "Auditor Mutu",
    color: "purple",
    icon: ClipboardCheck,
    description:
      "Pelaksanaan audit mutu internal, pencatatan temuan, dan rekomendasi perbaikan.",
    programs: [],
  },
];

/* DATA FITUR SPMI */

const features = [
  {
    icon: BookOpen,
    title: "Berbasis Standar SPMI & SN-Dikti",
    description:
      "Pengelolaan standar mutu pendidikan tinggi yang terstruktur untuk mendukung pencapaian visi dan misi Universitas Ibnu Sina.",
  },
  {
    icon: RefreshCw,
    title: "Siklus PPEPP Terintegrasi",
    description:
      "Mengintegrasikan Penetapan, Pelaksanaan, Evaluasi, Pengendalian, dan Peningkatan standar secara berkelanjutan.",
  },
  {
    icon: BarChart3,
    title: "Monitoring & Evaluasi Digital",
    description:
      "Mendukung pemantauan capaian indikator mutu, dokumentasi bukti kinerja, dan evaluasi unit organisasi.",
  },
];

/* DATA SIKLUS PPEPP */

const stages = [
  {
    number: "01",
    letter: "P",
    title: "Penetapan",
    icon: Target,
    description:
      "Menetapkan standar mutu sebagai dasar pelaksanaan kegiatan akademik dan non-akademik.",
    output: "Dokumen Standar SPMI",
    activities: [
      "Penyusunan standar mutu universitas.",
      "Penetapan indikator dan target mutu.",
      "Penetapan dokumen standar SPMI.",
      "Sosialisasi standar kepada unit organisasi.",
    ],
  },
  {
    number: "02",
    letter: "P",
    title: "Pelaksanaan",
    icon: Play,
    description:
      "Melaksanakan standar mutu yang telah ditetapkan pada seluruh unit organisasi.",
    output: "Bukti Pelaksanaan Standar",
    activities: [
      "Pelaksanaan program kerja unit.",
      "Pengumpulan bukti kinerja.",
      "Pengisian capaian indikator mutu.",
      "Dokumentasi kegiatan akademik dan non-akademik.",
    ],
  },
  {
    number: "03",
    letter: "E",
    title: "Evaluasi",
    icon: ClipboardCheck,
    description:
      "Melakukan evaluasi terhadap ketercapaian standar melalui monitoring dan audit mutu internal.",
    output: "Laporan Evaluasi & AMI",
    activities: [
      "Monitoring ketercapaian indikator.",
      "Pelaksanaan Audit Mutu Internal.",
      "Identifikasi temuan dan ketidaksesuaian.",
      "Penyusunan laporan hasil evaluasi.",
    ],
  },
  {
    number: "04",
    letter: "P",
    title: "Pengendalian",
    icon: ShieldCheck,
    description:
      "Melaksanakan tindakan korektif terhadap hasil evaluasi dan temuan ketidaksesuaian.",
    output: "Rencana Tindak Lanjut",
    activities: [
      "Analisis penyebab ketidaksesuaian.",
      "Penyusunan rencana tindak lanjut.",
      "Pelaksanaan tindakan korektif.",
      "Pemantauan penyelesaian temuan.",
    ],
  },
  {
    number: "05",
    letter: "P",
    title: "Peningkatan",
    icon: TrendingUp,
    description:
      "Meningkatkan standar mutu secara berkelanjutan berdasarkan hasil evaluasi dan pengendalian.",
    output: "Standar Mutu yang Ditingkatkan",
    activities: [
      "Pelaksanaan Rapat Tinjauan Manajemen.",
      "Evaluasi efektivitas tindakan perbaikan.",
      "Peninjauan kembali standar mutu.",
      "Penetapan target peningkatan mutu.",
    ],
  },
];

/* DATA AGENDA */

const agendas = [
  {
    day: "12",
    month: "NOV",
    year: "2026",
    title: "Audit Mutu Internal",
    category: "Evaluasi",
    time: "08.30 WIB",
    location: "Ruang Audit LPMI",
    description:
      "Pelaksanaan audit mutu internal terhadap ketercapaian standar SPMI.",
  },
  {
    day: "15",
    month: "NOV",
    year: "2026",
    title: "Rapat Tinjauan Manajemen",
    category: "Pengendalian",
    time: "10.00 WIB",
    location: "Ruang Rapat Rektorat",
    description:
      "Pembahasan hasil evaluasi dan tindak lanjut peningkatan mutu.",
  },
  {
    day: "20",
    month: "NOV",
    year: "2026",
    title: "Peninjauan Standar SPMI",
    category: "Peningkatan",
    time: "13.30 WIB",
    location: "Auditorium Utama",
    description:
      "Peninjauan dan pengembangan standar mutu universitas.",
  },
];

const navigation = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang SPMI", href: "#tentang" },
  { label: "Siklus PPEPP", href: "#ppepp" },
  { label: "Agenda Mutu", href: "#agenda" },
  { label: "Portal Akses", href: "#portal-akses" },
];

/* KOMPONEN LOGO */

function UniversityLogo() {
  return (
    <div className="lp-logo">
      <img
        src="/images/logo-uis.png"
        alt="Logo Universitas Ibnu Sina"
        width={72}
        height={72}
      />
    </div>
  );
}

/* LANDING PAGE */

export default function LandingPage() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const [selectedStage, setSelectedStage] = useState<
    (typeof stages)[number] | null
  >(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const manuallyPaused = useRef(false);

  /* OPTIMASI VIDEO */

  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreference = () => {
      setVideoEnabled(!preference.matches);
    };

    updatePreference();

    preference.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      preference.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const hero = heroRef.current;

    if (!videoEnabled || !video || !hero) return;

    let heroVisible = true;

    const updatePlayback = () => {
      if (
        heroVisible &&
        !document.hidden &&
        !manuallyPaused.current
      ) {
        video.play().catch(() => {
          setVideoPlaying(false);
        });
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting;
        updatePlayback();
      },
      { threshold: 0.15 }
    );

    observer.observe(hero);

    document.addEventListener(
      "visibilitychange",
      updatePlayback
    );

    return () => {
      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        updatePlayback
      );

      video.pause();
    };
  }, [videoEnabled]);

  const toggleVideo = () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      manuallyPaused.current = false;

      video.play().catch(() => {
        setVideoPlaying(false);
      });
    } else {
      manuallyPaused.current = true;
      video.pause();
    }
  };

  const filteredPortals = portals.filter((portal) =>
    `${portal.name} ${portal.category} ${portal.programs.join(" ")}`
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  return (
    <div className="simutu-landing">

      {/* NAVBAR */}

      <header className="lp-navbar">
        <div className="lp-container lp-nav-inner">

          <a href="#beranda" className="lp-brand">
            <UniversityLogo />

            <div>
              <div className="lp-brand-title">
                SIMUTU UIS
                <span className="lp-version">SPMI</span>
              </div>

              <small>
                Universitas Ibnu Sina Batam
              </small>
            </div>
          </a>

          <nav
            aria-label="Menu utama"
            className={`lp-nav-links ${
              menuOpen ? "open" : ""
            }`}
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="lp-nav-actions">
            <a
              href="mailto:lpmi@uis.ac.id"
              className="lp-help"
            >
              <Phone size={16} />
              Hubungi LPMI
            </a>

            <a
              href="/login"
              className="lp-btn lp-btn-primary"
            >
              Login
              <ArrowRight size={17} />
            </a>

            <button
              type="button"
              className="lp-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Buka atau tutup menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}
            </button>
          </div>

        </div>
      </header>

      <main>

        {/* HERO VIDEO */}

        <section
          id="beranda"
          className="lp-hero"
          ref={heroRef}
        >
          {videoEnabled && !videoError && (
            <div className="lp-hero-video-wrapper">
              <video
                ref={videoRef}
                className="lp-hero-video"
                src="/videos/profil-uis.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                onPlay={() => setVideoPlaying(true)}
                onPause={() => setVideoPlaying(false)}
                onError={() => setVideoError(true)}
              />
            </div>
          )}

          <div className="lp-hero-overlay" />

          <div className="lp-container lp-hero-content">

            <div className="lp-hero-badge">
              <ShieldCheck size={17} />
              Sistem Penjaminan Mutu Internal UIS
            </div>

            <div className="lp-hero-eyebrow">
              BUDAYA MUTU • INTEGRITAS • KEUNGGULAN
            </div>

            <h1>
              Sistem Informasi
              <br />
              Penjaminan Mutu
              <span>Universitas Ibnu Sina</span>
            </h1>

            <div className="lp-hero-line" />

            <p className="lp-hero-description">
              Mengintegrasikan siklus PPEPP untuk
              mewujudkan budaya mutu berkelanjutan,
              berkarakter, dan berdaya saing global
              di Universitas Ibnu Sina Batam.
            </p>

            <div className="lp-hero-actions">
              <a
                href="#portal-akses"
                className="lp-btn lp-btn-bright"
              >
                Pilih Portal Akses Anda
                <ArrowDown size={18} />
              </a>

              <a
                href="#tentang"
                className="lp-btn lp-btn-outline"
              >
                <BookOpen size={18} />
                Lihat Informasi Mutu
              </a>
            </div>

            <div className="lp-hero-caption">
              Lembaga Penjaminan Mutu Internal
              Universitas Ibnu Sina
            </div>

          </div>

          {videoEnabled && !videoError && (
            <button
              type="button"
              className="lp-video-control"
              onClick={toggleVideo}
              aria-label={
                videoPlaying
                  ? "Jeda video profil"
                  : "Putar video profil"
              }
            >
              {videoPlaying ? (
                <Pause size={16} />
              ) : (
                <Play size={16} />
              )}

              {videoPlaying
                ? "Jeda Video"
                : "Putar Video"}
            </button>
          )}

          <div className="lp-video-label">
            UNIVERSITAS IBNU SINA • BATAM
          </div>

        </section>

        {/* STATISTIK */}

        <div className="lp-statistics-section">
          <div className="lp-container">
            <div className="lp-stats">

              <div className="lp-stat">
                <div className="lp-stat-icon">
                  <RefreshCw size={25} />
                </div>
                <div>
                  <strong>5 Tahap</strong>
                  <span>Siklus PPEPP</span>
                </div>
              </div>

              <div className="lp-stat">
                <div className="lp-stat-icon gold">
                  <GraduationCap size={27} />
                </div>
                <div>
                  <strong>3 Fakultas</strong>
                  <span>Unit Akademik</span>
                </div>
              </div>

              <div className="lp-stat">
                <div className="lp-stat-icon">
                  <Building2 size={25} />
                </div>
                <div>
                  <strong>9 Portal</strong>
                  <span>Akses Unit Organisasi</span>
                </div>
              </div>

              <div className="lp-stat">
                <div className="lp-stat-icon gold">
                  <Users size={25} />
                </div>
                <div>
                  <strong>Publik</strong>
                  <span>Informasi Mutu</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* TENTANG SPMI */}

        <section
          id="tentang"
          className="lp-section lp-about"
        >
          <div className="lp-container">

            <div className="lp-section-heading">
              <span className="lp-label">
                Tentang SIMUTU UIS
              </span>

              <h2>
                Fondasi Transformasi Budaya Mutu
                <span> Universitas Ibnu Sina</span>
              </h2>

              <p>
                Sistem Informasi Penjaminan Mutu
                merupakan platform digital untuk
                mendukung pengelolaan Sistem
                Penjaminan Mutu Internal secara
                terintegrasi, transparan, terukur,
                dan berkelanjutan.
              </p>
            </div>

            <div className="lp-feature-grid">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <article
                    className="lp-feature-card"
                    key={feature.title}
                  >
                    <div className="lp-feature-top">
                      <div className="lp-icon-box">
                        <Icon size={27} />
                      </div>

                      <span className="lp-feature-number">
                        0{index + 1}
                      </span>
                    </div>

                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>

                    <div className="lp-feature-line" />
                  </article>
                );
              })}
            </div>

          </div>
        </section>

        {/* SIKLUS PPEPP */}

        <section
          id="ppepp"
          className="lp-section lp-ppepp"
        >
          <div className="lp-container">

            <div className="lp-section-heading">
              <span className="lp-label">
                Siklus Penjaminan Mutu
              </span>

              <h2>
                Lima Tahapan
                <span> Siklus PPEPP</span>
              </h2>

              <p>
                Proses penjaminan mutu yang
                dilaksanakan secara sistematis
                dan berkelanjutan di seluruh
                unit organisasi universitas.
              </p>
            </div>

            <div className="lp-stage-grid">
              {stages.map((stage, index) => {
                const Icon = stage.icon;

                return (
                  <article
                    key={stage.number}
                    className="lp-stage-card"
                  >
                    <div className="lp-stage-top">
                      <span className="lp-stage-number">
                        {stage.number}
                      </span>

                      <div className="lp-stage-icon">
                        <Icon size={25} />
                      </div>
                    </div>

                    {index === 2 && (
                      <span className="lp-stage-status">
                        Simulasi Siklus Berjalan
                      </span>
                    )}

                    <h3>{stage.title}</h3>
                    <p>{stage.description}</p>

                    <div className="lp-stage-output">
                      <small>OUTPUT</small>
                      <strong>{stage.output}</strong>
                    </div>

                    <button
                      type="button"
                      className="lp-stage-button"
                      onClick={() =>
                        setSelectedStage(stage)
                      }
                    >
                      Lihat Detail Kegiatan
                      <ArrowRight size={15} />
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="lp-public-banner">
              <div className="lp-public-icon">
                <ShieldCheck size={30} />
              </div>

              <div>
                <h3>Informasi Mutu untuk Publik</h3>
                <p>
                  Masyarakat dapat mengetahui
                  tahapan penjaminan mutu dan
                  informasi kegiatan SPMI tanpa
                  harus masuk ke sistem.
                </p>
              </div>

              <a
                href="#agenda"
                className="lp-btn lp-btn-outline"
              >
                Lihat Agenda Mutu
                <ArrowRight size={17} />
              </a>
            </div>

          </div>
        </section>

        {/* AGENDA MUTU */}

        <section
          id="agenda"
          className="lp-section lp-agenda"
        >
          <div className="lp-container">

            <div className="lp-section-heading">
              <span className="lp-label">
                Kalender Penjaminan Mutu
              </span>

              <h2>
                Agenda & Kegiatan
                <span> Mutu Universitas</span>
              </h2>

              <p>
                Informasi agenda pelaksanaan
                penjaminan mutu internal
                Universitas Ibnu Sina.
              </p>

              <small className="lp-demo-note">
                Data agenda sementara untuk
                pengembangan sistem.
              </small>
            </div>

            <div className="lp-agenda-grid">
              {agendas.map((agenda) => (
                <article
                  className="lp-agenda-card"
                  key={agenda.title}
                >
                  <div className="lp-agenda-top">
                    <div className="lp-date-box">
                      <strong>{agenda.day}</strong>
                      <span>{agenda.month}</span>
                      <small>{agenda.year}</small>
                    </div>

                    <div>
                      <span className="lp-category green">
                        {agenda.category}
                      </span>

                      <h3>{agenda.title}</h3>
                    </div>
                  </div>

                  <p>{agenda.description}</p>

                  <div className="lp-agenda-meta">
                    <Clock size={16} />
                    {agenda.time}
                  </div>

                  <div className="lp-agenda-meta">
                    <MapPin size={16} />
                    {agenda.location}
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* PORTAL AKSES */}

        <section
          id="portal-akses"
          className="lp-section lp-portal"
        >
          <div className="lp-container">

            <div className="lp-section-heading">
              <span className="lp-label">
                Akses Sistem
              </span>

              <h2>
                Pilih Portal
                <span> Unit Organisasi Anda</span>
              </h2>

              <p>
                Masuk ke SIMUTU UIS sesuai
                unit organisasi dan kewenangan
                masing-masing pengguna.
              </p>
            </div>

            <div className="lp-search-box">
              <Search size={22} />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Cari unit organisasi atau program studi..."
                aria-label="Cari portal akses"
              />

              {search && (
                <button
                  type="button"
                  className="lp-clear-search"
                  onClick={() => setSearch("")}
                  aria-label="Hapus pencarian"
                >
                  <X size={18} />
                </button>
              )}

              <span className="lp-search-count">
                {filteredPortals.length} Portal
              </span>
            </div>

            <div className="lp-portal-grid">
              {filteredPortals.map((portal) => {
                const Icon = portal.icon;

                return (
                  <article
                    className="lp-portal-card"
                    key={portal.id}
                  >
                    <div className="lp-portal-top">
                      <div
                        className={`lp-icon-box ${portal.color}`}
                      >
                        <Icon size={26} />
                      </div>

                      <span
                        className={`lp-category ${portal.color}`}
                      >
                        {portal.category}
                      </span>
                    </div>

                    <h3>{portal.name}</h3>
                    <p>{portal.description}</p>

                    {portal.programs.length > 0 && (
                      <details className="lp-programs">
                        <summary>
                          {portal.programs.length}
                          {" "}Program Studi
                        </summary>

                        <ul>
                          {portal.programs.map(
                            (program) => (
                              <li key={program}>
                                <CheckCircle2 size={14} />
                                {program}
                              </li>
                            )
                          )}
                        </ul>
                      </details>
                    )}

                    <a
                      href={`/login?unit=${portal.id}`}
                      className="lp-btn lp-btn-primary lp-portal-button"
                    >
                      Masuk ke Portal
                      <ArrowRight size={18} />
                    </a>
                  </article>
                );
              })}
            </div>

            {filteredPortals.length === 0 && (
              <div className="lp-empty">
                <Search size={38} />

                <h3>Portal tidak ditemukan</h3>
                <p>Coba gunakan kata kunci lain.</p>

                <button
                  type="button"
                  className="lp-btn lp-btn-primary"
                  onClick={() => setSearch("")}
                >
                  Tampilkan Semua Portal
                </button>
              </div>
            )}

            <div className="lp-security">
              <div className="lp-icon-box">
                <LockKeyhole size={24} />
              </div>

              <div className="lp-security-text">
                <h4>
                  Autentikasi Aman & Terpusat
                </h4>

                <p>
                  Integrasi autentikasi dan hak
                  akses pengguna dengan backend
                  masih dalam tahap pengembangan.
                </p>
              </div>

              <a
                href="mailto:lpmi@uis.ac.id"
                className="lp-btn lp-btn-light"
              >
                <Phone size={16} />
                Bantuan Akses
              </a>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}

      <footer
        id="footer-links"
        className="lp-footer"
      >
        <div className="lp-container">
          <div className="lp-footer-grid">

            <div className="lp-footer-about">
              <div className="lp-brand">
                <UniversityLogo />

                <div>
                  <strong>SIMUTU UIS</strong>
                  <small>
                    Universitas Ibnu Sina Batam
                  </small>
                </div>
              </div>

              <p>
                Lembaga Penjaminan Mutu Internal
                berkomitmen mengembangkan budaya
                mutu secara berkelanjutan untuk
                mewujudkan Universitas Ibnu Sina
                yang unggul dan berdaya saing.
              </p>
            </div>

            <div className="lp-footer-column">
              <h4>Navigasi</h4>

              {navigation.map((item) => (
                <a
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="lp-footer-column">
              <h4>Informasi Mutu</h4>

              <a href="#tentang">
                Sistem Penjaminan Mutu
              </a>

              <a href="#ppepp">
                Siklus PPEPP
              </a>

              <a href="#agenda">
                Audit Mutu Internal
              </a>

              <a href="#portal-akses">
                Portal Unit Organisasi
              </a>
            </div>

            <div className="lp-footer-column">
              <h4>Hubungi Kami</h4>

              <div className="lp-footer-contact">
                <MapPin size={19} />

                <span>
                  Kota Batam, Kepulauan Riau.
                </span>
              </div>

              <a
                href="mailto:lpmi@uis.ac.id"
                className="lp-footer-contact"
              >
                <Mail size={18} />
                lpmi@uis.ac.id
              </a>

              <a
                href="/login"
                className="lp-btn lp-btn-bright"
              >
                Login SIMUTU
                <ArrowRight size={16} />
              </a>
            </div>

          </div>

          <div className="lp-footer-bottom">
            <span>
              © {new Date().getFullYear()} SIMUTU UIS.
              Universitas Ibnu Sina.
            </span>

            <span>
              Sistem Informasi Penjaminan Mutu
            </span>
          </div>

        </div>
      </footer>

      {/* MODAL DETAIL PPEPP */}

      {selectedStage && (
        <PPEPPDetailModal
          key={selectedStage.number}
          stage={selectedStage}
          onClose={() => setSelectedStage(null)}
        />
      )}

    </div>
  );
}