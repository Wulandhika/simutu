import { useEffect, useRef, useState } from "react";
import {
  X,
  Globe,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  BarChart3,
  ClipboardList,
  Info,
  ShieldCheck,
} from "lucide-react";

import "./PPEPPDetailModal.css";

interface PPEPPStage {
  number: string;
  letter: string;
  title: string;
  description: string;
  output: string;
  activities: string[];
}

interface Props {
  stage: PPEPPStage;
  onClose: () => void;
}

type Tab = "kegiatan" | "capaian" | "dokumen";

export default function PPEPPDetailModal({
  stage,
  onClose,
}: Props) {
  const [activeTab, setActiveTab] =
    useState<Tab>("kegiatan");

  const dialogRef = useRef<HTMLDialogElement>(null);

  const activities = stage.activities.map(
    (activity, index) => ({
      id: index + 1,
      title: activity,
      unit: "Unit simulasi",
      status:
        index === 0
          ? "Selesai"
          : index === 1
          ? "Dalam Proses"
          : "Terjadwal",
    })
  );

  const total = activities.length;

  const completed = activities.filter(
    (item) => item.status === "Selesai"
  ).length;

  const inProgress = activities.filter(
    (item) => item.status === "Dalam Proses"
  ).length;

  const scheduled = activities.filter(
    (item) => item.status === "Terjadwal"
  ).length;

  const percentage =
    total > 0
      ? Math.round((completed / total) * 100)
      : 0;

  useEffect(() => {
    const dialog = dialogRef.current;

    const previousOverflow =
      document.body.style.overflow;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      dialog?.close();

      document.body.style.overflow =
        previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="ppepp-modal"
      aria-labelledby="ppepp-detail-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="ppepp-modal-content">

        {/* HEADER */}

        <header className="ppepp-modal-header">

          <div className="ppepp-header-top">
            <span className="ppepp-public-label">
              <Globe size={15} />
              INFORMASI PUBLIK SIMUTU UIS
            </span>

            <button
              type="button"
              className="ppepp-close"
              onClick={onClose}
              aria-label="Tutup detail PPEPP"
              autoFocus
            >
              <X size={23} />
            </button>
          </div>

          <div className="ppepp-header-main">
            <div className="ppepp-header-number">
              {stage.number}
            </div>

            <div>
              <span className="ppepp-stage-label">
                {stage.letter} — Siklus PPEPP
              </span>

              <h2 id="ppepp-detail-title">
                {stage.title}
              </h2>

              <p>
                Sistem Penjaminan Mutu Internal UIS
              </p>
            </div>
          </div>

          <div className="ppepp-period">
            <CalendarDays size={16} />
            Periode Contoh 2026/2027

            {stage.number === "03" && (
              <span className="ppepp-active-label">
                Simulasi Siklus Berjalan
              </span>
            )}
          </div>

        </header>

        {/* BODY MODAL */}

        <div className="ppepp-modal-body">

          <div className="ppepp-notice">
            <Info size={18} />

            <span>
              Informasi ini merupakan simulasi data
              pengembangan SIMUTU UIS.
            </span>
          </div>

          <div className="ppepp-summary">
            <h3>Ringkasan Tahapan</h3>
            <p>{stage.description}</p>
          </div>

          {/* STATISTIK */}

          <div className="ppepp-stat-grid">

            <div className="ppepp-stat-card">
              <div className="ppepp-stat-icon neutral">
                <ClipboardList size={21} />
              </div>

              <span>Total Kegiatan</span>
              <strong>{total}</strong>
            </div>

            <div className="ppepp-stat-card">
              <div className="ppepp-stat-icon green">
                <CheckCircle2 size={21} />
              </div>

              <span>Selesai</span>

              <strong className="green-text">
                {completed}
              </strong>
            </div>

            <div className="ppepp-stat-card">
              <div className="ppepp-stat-icon orange">
                <Clock size={21} />
              </div>

              <span>Dalam Proses</span>

              <strong className="orange-text">
                {inProgress}
              </strong>
            </div>

            <div className="ppepp-stat-card">
              <div className="ppepp-stat-icon blue">
                <CalendarDays size={21} />
              </div>

              <span>Terjadwal</span>

              <strong className="blue-text">
                {scheduled}
              </strong>
            </div>

          </div>

          {/* PROGRESS BAR */}

          <div className="ppepp-progress-card">
            <div className="ppepp-progress-heading">
              <div>
                <h3>
                  Progres Penyelesaian Kegiatan
                </h3>

                <p>
                  {completed} dari {total} kegiatan
                  telah selesai
                </p>
              </div>

              <strong>{percentage}%</strong>
            </div>

            <div
              className="ppepp-progress-track"
              role="progressbar"
              aria-label="Progres kegiatan"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percentage}
            >
              <div
                className="ppepp-progress-fill"
                style={{
                  width: `${percentage}%`,
                }}
              />
            </div>
          </div>

          {/* TAB NAVIGASI */}

          <div
            className="ppepp-tabs"
            role="group"
            aria-label="Informasi tahapan PPEPP"
          >

            <button
              type="button"
              className={
                activeTab === "kegiatan"
                  ? "active"
                  : ""
              }
              aria-pressed={
                activeTab === "kegiatan"
              }
              onClick={() =>
                setActiveTab("kegiatan")
              }
            >
              <ClipboardList size={17} />
              Daftar Kegiatan
            </button>

            <button
              type="button"
              className={
                activeTab === "capaian"
                  ? "active"
                  : ""
              }
              aria-pressed={
                activeTab === "capaian"
              }
              onClick={() =>
                setActiveTab("capaian")
              }
            >
              <BarChart3 size={17} />
              Capaian Unit
            </button>

            <button
              type="button"
              className={
                activeTab === "dokumen"
                  ? "active"
                  : ""
              }
              aria-pressed={
                activeTab === "dokumen"
              }
              onClick={() =>
                setActiveTab("dokumen")
              }
            >
              <FileText size={17} />
              Dokumen Publik
            </button>

          </div>

          {/* TAB DAFTAR KEGIATAN */}

          {activeTab === "kegiatan" && (
            <div className="ppepp-tab-content">

              <h3>
                Daftar Kegiatan {stage.title}
              </h3>

              <p className="ppepp-tab-description">
                Informasi kegiatan dan status
                pelaksanaan tahapan PPEPP.
              </p>

              <div className="ppepp-activity-list">

                {activities.map((activity) => {
                  const statusColor =
                    activity.status === "Selesai"
                      ? "green"
                      : activity.status === "Dalam Proses"
                      ? "orange"
                      : "blue";

                  return (
                    <article
                      className="ppepp-activity-card"
                      key={activity.id}
                    >
                      <div
                        className={`ppepp-activity-icon ${statusColor}`}
                      >
                        {activity.status ===
                        "Selesai" ? (
                          <CheckCircle2 size={22} />
                        ) : activity.status ===
                          "Dalam Proses" ? (
                          <Clock size={22} />
                        ) : (
                          <CalendarDays size={22} />
                        )}
                      </div>

                      <div className="ppepp-activity-info">
                        <h4>{activity.title}</h4>
                        <p>{activity.unit}</p>
                      </div>

                      <span
                        className={`ppepp-status ${statusColor}`}
                      >
                        {activity.status}
                      </span>
                    </article>
                  );
                })}

              </div>
            </div>
          )}

          {/* TAB CAPAIAN UNIT */}

          {activeTab === "capaian" && (
            <div className="ppepp-tab-content">

              <h3>Progres Kegiatan per Unit</h3>

              <p className="ppepp-tab-description">
                Ringkasan simulasi ketercapaian
                kegiatan penjaminan mutu.
              </p>

              <div className="ppepp-unit-card">
                <div className="ppepp-unit-heading">
                  <div>
                    <h4>Unit Simulasi</h4>

                    <p>
                      {completed} dari {total} kegiatan
                      selesai
                    </p>
                  </div>

                  <strong>{percentage}%</strong>
                </div>

                <div
                  className="ppepp-progress-track"
                  role="progressbar"
                  aria-label="Capaian unit"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percentage}
                >
                  <div
                    className="ppepp-progress-fill"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>
              </div>

              <div className="ppepp-empty-note">
                Data capaian unit organisasi yang
                sebenarnya akan ditampilkan setelah
                sistem terintegrasi dengan database.
              </div>

            </div>
          )}

          {/* TAB DOKUMEN PUBLIK */}

          {activeTab === "dokumen" && (
            <div className="ppepp-tab-content">

              <h3>Dokumen Informasi Publik</h3>

              <p className="ppepp-tab-description">
                Dokumen pendukung tahapan
                {` ${stage.title}`} dalam siklus PPEPP.
              </p>

              <div className="ppepp-document-card">

                <div className="ppepp-document-icon">
                  <FileText size={27} />
                </div>

                <div>
                  <h4>{stage.output}</h4>

                  <p>
                    Belum tersedia untuk publik
                  </p>
                </div>

              </div>

              <div className="ppepp-empty-note">
                Dokumen dapat ditampilkan setelah
                diunggah dan dipublikasikan oleh
                pengelola penjaminan mutu.
              </div>

            </div>
          )}

          {/* OUTPUT KEGIATAN */}

          <div className="ppepp-output">

            <div className="ppepp-output-icon">
              <ShieldCheck size={27} />
            </div>

            <div>
              <span>OUTPUT KEGIATAN</span>
              <strong>{stage.output}</strong>
            </div>

          </div>

        </div>

        {/* FOOTER MODAL */}

        <footer className="ppepp-modal-footer">

          <div className="ppepp-footer-info">
            <ShieldCheck size={18} />

            <span>
              Lembaga Penjaminan Mutu Internal UIS
            </span>
          </div>

          <button
            type="button"
            className="ppepp-close-button"
            onClick={onClose}
          >
            Tutup Detail
          </button>

        </footer>

      </div>
    </dialog>
  );
}