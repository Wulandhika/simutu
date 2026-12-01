
import type { ReactNode } from "react";

import Sidebar from "./Sidebar";
import Header from "./Header";

import "./AdminLayout.css";

interface AdminLayoutProps {
  children: ReactNode;
  title: string;
}

function AdminLayout({ children, title }: AdminLayoutProps) {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main-wrapper">
        <Header title={title} />

        <main className="admin-main-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
