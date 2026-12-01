
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  ChevronRight,
  ChevronDown,
  CircleHelp,
  Bell,
  UserRound,
  LogOut,
} from "lucide-react";

interface HeaderProps {
  title: string;
}

function Header({ title }: HeaderProps) {
  const navigate = useNavigate();

  const [openProfile, setOpenProfile] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <div className="admin-breadcrumb">
          <span>SIMUTU</span>
          <ChevronRight size={15} />
          <strong>{title}</strong>
        </div>

        <div className="admin-global-search">
          <Search size={16} />

          <input
            type="search"
            placeholder="Cari standar, dokumen AMI, indikator..."
            aria-label="Pencarian global"
          />
        </div>
      </div>

      <div className="admin-header-right">
        <button
          type="button"
          className="admin-icon-button"
          title="Bantuan"
          aria-label="Bantuan"
          onClick={() =>
            alert("Silakan hubungi Administrator LPMI UIS.")
          }
        >
          <CircleHelp size={20} />
        </button>

        <div className="admin-dropdown-wrapper">
          <button
            type="button"
            className="admin-icon-button admin-notification"
            aria-label="Notifikasi"
            aria-expanded={openNotification}
            onClick={() => {
              setOpenNotification(!openNotification);
              setOpenProfile(false);
            }}
          >
            <Bell size={20} />
            <span className="admin-notification-dot" />
          </button>

          {openNotification && (
            <div className="admin-dropdown admin-notification-panel">
              <strong>Notifikasi</strong>
              <p>Belum ada notifikasi baru.</p>
            </div>
          )}
        </div>

        <div className="admin-header-divider" />

        <div className="admin-dropdown-wrapper">
          <button
            type="button"
            className="admin-profile-button"
            aria-expanded={openProfile}
            onClick={() => {
              setOpenProfile(!openProfile);
              setOpenNotification(false);
            }}
          >
            <div className="admin-header-avatar">
              <UserRound size={18} />
            </div>

            <div className="admin-profile-text">
              <strong>Administrator UIS</strong>
              <span>Super Admin</span>
            </div>

            <ChevronDown size={16} />
          </button>

          {openProfile && (
            <div className="admin-dropdown">
              <button
                type="button"
                onClick={() => navigate("/login", { replace: true })}
              >
                <LogOut size={16} />
                Keluar
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
