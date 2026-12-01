import { useState } from "react";
import type { FormEvent } from "react";

import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  LogIn,
  KeyRound,
  Headset,
  GraduationCap,
  ArrowLeft,
  CircleAlert,
  ShieldCheck,
  Building2,
  Info,
  Globe,
} from "lucide-react";

import { getPortalById } from "../data/portalData";

import "./LoginPage.css";

const ppeppStages = [
  "Penetapan",
  "Pelaksanaan",
  "Evaluasi",
  "Pengendalian",
  "Peningkatan",
];

export default function LoginPage() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const unitId = searchParams.get("unit");

  const selectedPortal = getPortalById(unitId);

  const requestedProgram = searchParams.get("prodi");

  const selectedProgram =
    requestedProgram &&
    selectedPortal?.programs?.includes(requestedProgram)
      ? requestedProgram
      : null;

  const invalidPortal = Boolean(
    unitId && !selectedPortal
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [rememberMe, setRememberMe] =
    useState(false);

  const [error, setError] = useState("");

  const [information, setInformation] =
    useState("");

  /* =========================================
     LOGIN
  ========================================= */

  const handleLogin = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setInformation("");

    if (invalidPortal) {
      setError(
        "Portal tidak ditemukan. Silakan pilih portal yang tersedia."
      );
      return;
    }

    const normalizedEmail =
      email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError(
        "Email dan kata sandi wajib diisi."
      );
      return;
    }

    if (
      !/^[^\s@]+@uis\.ac\.id$/.test(normalizedEmail)
    ) {
      setError(
        "Silakan gunakan email institusi dengan domain @uis.ac.id."
      );
      return;
    }

    /*
      SIMULASI LOGIN FRONTEND

      Bagian ini hanya untuk pengembangan lokal.
      Belum melakukan autentikasi pengguna.

      Jangan gunakan sebagai autentikasi produksi.
      Backend harus memvalidasi email, password,
      role dan unit organisasi pengguna.
    */

    if (import.meta.env.DEV) {
      navigate("/dashboard", {
        replace: true,
      });

      return;
    }

    setInformation(
      "Layanan autentikasi backend belum terhubung."
    );
  };

  /* =========================================
     LUPA PASSWORD
  ========================================= */

  const handleForgotPassword = () => {
    setError("");

    setInformation(
      "Silakan hubungi Admin LPMI atau helpdesk ICT UIS untuk bantuan pengaturan ulang kata sandi."
    );
  };

  /* =========================================
     LOGIN SSO
  ========================================= */

  const handleSSOLogin = () => {
    setError("");

    setInformation(
      "Layanan SSO UIS belum terintegrasi dengan sistem."
    );
  };

  return (
    <main className="simutu-login">
      {/* PANEL KIRI */}

      <aside className="login-left">
        <div className="login-decoration-top" />

        <div className="login-decoration-bottom" />

        <header className="login-brand">
          <Link
            to="/"
            className="login-brand-logo"
            aria-label="Kembali ke beranda SIMUTU UIS"
          >
            UIS
          </Link>

          <div className="login-brand-information">
            <div className="login-brand-heading">
              <h2>SIMUTU UIS</h2>

              <span className="login-version">
                SPMI
              </span>
            </div>

            <p>
              Sistem Informasi Penjaminan Mutu Internal
            </p>
          </div>
        </header>

        <div className="login-left-content">
          <div className="login-institution-badge">
            <span className="login-gold-dot" />

            <span>
              Sistem Penjaminan Mutu Internal
            </span>
          </div>

          <h1>
            Mewujudkan Budaya Mutu Berkelanjutan,
            Berkarakter dan Berdaya Saing Global
          </h1>

          <p className="login-left-description">
            Platform tata kelola mutu akademik
            dan non-akademik Universitas Ibnu Sina
            Batam untuk mendukung peningkatan mutu
            institusi secara berkelanjutan.
          </p>

          <div className="login-ppepp">
            <h3>SIKLUS PPEPP SPMI UIS</h3>

            <div className="login-ppepp-list">
              {ppeppStages.map((stage, index) => (
                <div
                  className="login-ppepp-item"
                  key={stage}
                >
                  <span className="login-ppepp-number">
                    {index + 1}
                  </span>

                  <span>{stage}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="login-public-info">
            <Globe size={22} />

            <div>
              <h4>Informasi Mutu untuk Publik</h4>

              <p>
                Pengunjung umum dapat melihat
                informasi siklus PPEPP tanpa
                memiliki akun.
              </p>

              <Link to="/#ppepp">
                Lihat informasi mutu
              </Link>
            </div>
          </div>
        </div>

        <footer className="login-left-footer">
          <p>
            © {new Date().getFullYear()} LPMI
            Universitas Ibnu Sina Batam.
          </p>

          <div className="login-accreditation">
            <GraduationCap size={20} />

            <span>
              Sistem Penjaminan Mutu Internal
            </span>
          </div>
        </footer>
      </aside>

      {/* PANEL KANAN */}

      <section className="login-right">
        <Link to="/" className="login-back">
          <ArrowLeft size={17} />
          Kembali ke Beranda
        </Link>

        <div className="login-form-container">
          <div className="login-form-header">
            <div className="login-portal-badge">
              <span className="login-green-dot" />

              <span>
                Portal Internal SIMUTU UIS
              </span>
            </div>

            <h2>
              Selamat Datang di SIMUTU UIS
            </h2>

            <p>
              Silakan masuk menggunakan akun
              institusi yang telah terdaftar.
            </p>
          </div>

          {/* PORTAL TERPILIH */}

          {selectedPortal && (
            <div className="login-selected-portal">
              <div className="login-selected-icon">
                <Building2 size={25} />
              </div>

              <div className="login-selected-info">
                <span>PORTAL YANG DIPILIH</span>

                <h3>{selectedPortal.name}</h3>

                {selectedProgram && (
                  <p>{selectedProgram}</p>
                )}

                <small>
                  {selectedPortal.category}
                </small>
              </div>

              <Link
                to="/#portal-akses"
                className="login-change-portal"
              >
                Ubah
              </Link>
            </div>
          )}

          {!selectedPortal && !invalidPortal && (
            <div className="login-general-portal">
              <ShieldCheck size={21} />

              <div>
                <strong>Login Pengguna Internal</strong>

                <p>
                  Hak akses akan ditentukan berdasarkan
                  akun yang terdaftar setelah backend
                  terintegrasi.
                </p>
              </div>
            </div>
          )}

          {invalidPortal && (
            <div
              className="login-alert login-alert-error"
              role="alert"
            >
              <CircleAlert size={18} />

              <span>
                Portal tidak ditemukan.{" "}
                <Link to="/#portal-akses">
                  Pilih portal kembali.
                </Link>
              </span>
            </div>
          )}

          {/* PEMBERITAHUAN MODE DEVELOPMENT */}

          {import.meta.env.DEV && (
            <div className="login-development-notice">
              <Info size={17} />

              <span>
                Mode pengembangan: login masih berupa
                simulasi frontend.
              </span>
            </div>
          )}

          {/* ERROR */}

          {error && (
            <div
              className="login-alert login-alert-error"
              role="alert"
            >
              <CircleAlert size={18} />

              <span>{error}</span>
            </div>
          )}

          {/* INFORMATION */}

          {information && (
            <div
              className="login-alert login-alert-info"
              role="status"
            >
              <Info size={18} />

              <span>{information}</span>
            </div>
          )}

          {/* FORM LOGIN */}

          <form
            className="login-form"
            onSubmit={handleLogin}
          >
            <div className="login-form-group">
              <label htmlFor="login-email">
                EMAIL INSTITUSI (@UIS.AC.ID)
              </label>

              <div className="login-input-wrapper">
                <Mail
                  size={19}
                  className="login-input-icon"
                />

                <input
                  id="login-email"
                  name="email"
                  type="email"
                  placeholder="nama@uis.ac.id"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                    setInformation("");
                  }}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div className="login-form-group">
              <label htmlFor="login-password">
                KATA SANDI
              </label>

              <div className="login-input-wrapper">
                <LockKeyhole
                  size={19}
                  className="login-input-icon"
                />

                <input
                  id="login-password"
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                    setInformation("");
                  }}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? "Sembunyikan kata sandi"
                      : "Tampilkan kata sandi"
                  }
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* OPTIONS */}

            <div className="login-options">
              <label
                className="login-remember"
                title="Fitur tersedia setelah autentikasi backend terhubung"
              >
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(event.target.checked)
                  }
                  disabled
                />

                <span>Ingat Saya</span>
              </label>

              <button
                type="button"
                className="login-forgot-password"
                onClick={handleForgotPassword}
              >
                Lupa Password?
              </button>
            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              className="login-submit-button"
              disabled={invalidPortal}
            >
              <span>Masuk ke Sistem</span>

              <LogIn size={20} />
            </button>
          </form>

          {/* SSO */}

          <div className="login-divider">
            <span />

            <p>atau masuk dengan akun SSO</p>

            <span />
          </div>

          <button
            type="button"
            className="login-sso-button"
            onClick={handleSSOLogin}
          >
            <KeyRound size={19} />

            <span>
              Login dengan SSO UIS Batam
            </span>
          </button>

          {/* FOOTER */}

          <footer className="login-form-footer">
            <p>
              Belum punya akun? Hubungi Admin LPMI
              untuk pendaftaran.
            </p>

            <div className="login-helpdesk">
              <Headset size={16} />

              <span>Butuh bantuan teknis?</span>

              <a href="mailto:helpdesk-ict@uis.ac.id">
                helpdesk-ict@uis.ac.id
              </a>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}