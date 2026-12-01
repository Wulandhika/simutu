
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Building2,
  ListChecks,
  RefreshCw,
  CalendarCheck,
  ClipboardCheck,
  FileText,
  Users,
  ShieldCheck,
  Settings,
  UserRound,
  LogOut,
} from "lucide-react";

const mainMenus = [
  { name: "Beranda", path: "/dashboard", icon: LayoutDashboard },
  { name: "Unit Organisasi", path: "/unit-organisasi", icon: Building2 },
  { name: "Standar & Indikator", path: "/standar-indikator", icon: ListChecks },
  { name: "Siklus PPEPP", path: "/siklus-ppepp", icon: RefreshCw },
  { name: "Agenda Mutu", path: "/agenda-mutu", icon: CalendarCheck },
  { name: "Audit Mutu Internal", path: "/audit-mutu-internal", icon: ClipboardCheck },
  { name: "Laporan", path: "/laporan", icon: FileText },
];

const adminMenus = [
  { name: "Manajemen Pengguna", path: "/manajemen-pengguna", icon: Users },
  { name: "Role & Hak Akses", path: "/role-hak-akses", icon: ShieldCheck },
  { name: "Pengaturan", path: "/pengaturan", icon: Settings },
];

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-top">
        <div className="admin-brand">
          <div className="admin-brand-logo">UIS</div>

          <div className="admin-brand-text">
            <strong>SIMUTU UIS</strong>
            <span>Universitas Ibnu Sina Batam</span>
          </div>
        </div>

        <div className="admin-navigation">
          <p className="admin-menu-label">MENU UTAMA</p>

          <nav>
            {mainMenus.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/dashboard"}
                className={({ isActive }) =>
                  `admin-menu-item ${isActive ? "active" : ""}`
                }
              >
                <Icon size={18} />
                <span>{name}</span>
              </NavLink>
            ))}
          </nav>

          <p className="admin-menu-label admin-menu-section">
            ADMINISTRASI
          </p>

          <nav>
            {adminMenus.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `admin-menu-item ${isActive ? "active" : ""}`
                }
              >
                <Icon size={18} />
                <span>{name}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      <div className="admin-sidebar-footer">
        <div className="admin-avatar">
          <UserRound size={19} />
        </div>

        <div className="admin-user-info">
          <strong>Administrator UIS</strong>
          <span>Super Admin</span>
        </div>

        <button
          type="button"
          className="admin-logout"
          onClick={handleLogout}
          title="Keluar"
          aria-label="Keluar"
        >
          <LogOut size={19} />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
