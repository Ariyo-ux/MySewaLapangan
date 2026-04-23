import Sidebar from "@/components/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="main-content">
        <header className="top-header">
          <div className="admin-name">
            <div className="admin-avatar">👤</div>
            ADMIN FUTZONE
          </div>
        </header>
        <div className="page-content">{children}</div>
        <footer className="admin-footer">
          © 2025 FutZone - Sistem Booking Lapangan Futsal
        </footer>
      </div>
    </div>
  );
}
