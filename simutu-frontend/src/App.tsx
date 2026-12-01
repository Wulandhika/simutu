import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// HALAMAN PUBLIK
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

// HALAMAN ADMINISTRATOR
import DashboardPage from "./pages/DashboardPage";
import UnitOrganisasiPage from "./pages/UnitOrganisasiPage";
import DetailUnitPage from "./pages/DetailUnitPage";

// LAYOUT ADMINISTRATOR
import AdminLayout from "./components/AdminLayout";

// HALAMAN SEMENTARA
function TemporaryPage({ title }: { title: string }) {
  return (
    <AdminLayout title={title}>
      <div className="temporary-page">
        <h1>{title}</h1>

        <p>
          Halaman ini sedang dalam tahap pengembangan.
        </p>
      </div>
    </AdminLayout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HALAMAN PUBLIK */}
        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        {/* BERANDA ADMINISTRATOR */}
        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />

        {/* UNIT ORGANISASI */}
        <Route
          path="/unit-organisasi"
          element={<UnitOrganisasiPage />}
        />

        {/* DETAIL UNIT ORGANISASI */}
        <Route
          path="/unit-organisasi/:id"
          element={<DetailUnitPage />}
        />

        {/* STANDAR & INDIKATOR */}
        <Route
          path="/standar-indikator"
          element={
            <TemporaryPage title="Standar & Indikator" />
          }
        />

        {/* SIKLUS PPEPP */}
        <Route
          path="/siklus-ppepp"
          element={
            <TemporaryPage title="Siklus PPEPP" />
          }
        />

        {/* AGENDA MUTU */}
        <Route
          path="/agenda-mutu"
          element={
            <TemporaryPage title="Agenda Mutu" />
          }
        />

        {/* AUDIT MUTU INTERNAL */}
        <Route
          path="/audit-mutu-internal"
          element={
            <TemporaryPage title="Audit Mutu Internal" />
          }
        />

        {/* LAPORAN */}
        <Route
          path="/laporan"
          element={
            <TemporaryPage title="Laporan" />
          }
        />

        {/* MANAJEMEN PENGGUNA */}
        <Route
          path="/manajemen-pengguna"
          element={
            <TemporaryPage title="Manajemen Pengguna" />
          }
        />

        {/* ROLE & HAK AKSES */}
        <Route
          path="/role-hak-akses"
          element={
            <TemporaryPage title="Role & Hak Akses" />
          }
        />

        {/* PENGATURAN */}
        <Route
          path="/pengaturan"
          element={
            <TemporaryPage title="Pengaturan" />
          }
        />

        {/* REDIRECT */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;