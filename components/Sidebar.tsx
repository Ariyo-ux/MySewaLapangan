"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/admin", label: "DASHBOARD", icon: "📊" },
  { href: "/admin/customer", label: "DATA CUSTOMER", icon: "👥" },
  { href: "/admin/lapangan", label: "DATA LAPANGAN", icon: "⊕" },
  { href: "/admin/validasi", label: "VALIDASI BOOKING", icon: "≡" },
  { href: "/admin/pelunasan", label: "Pelunasan", icon: "💳" },
  { href: "/admin/laporan", label: "LAPORAN", icon: "📋" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${open ? "open" : ""}`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-header">
          <span className="back-arrow" onClick={() => setOpen(false)}>
            ‹
          </span>
          <span className="logo-text">FutZone</span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={isActive ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/"
            className="logout-link"
            onClick={() => setOpen(false)}
          >
            <span className="nav-icon">🚪</span>
            LOGOUT
          </Link>
        </nav>
      </aside>

      {/* Mobile menu button injected via portal-like approach */}
      <MobileMenuButton onClick={() => setOpen(true)} />
    </>
  );
}

function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="mobile-menu-btn"
      onClick={onClick}
      aria-label="Toggle menu"
    >
      ☰
    </button>
  );
}
