"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">⚽</div>
        <h1>FutZone</h1>
        <p className="subtitle">Sistem Booking Lapangan Futsal</p>

        <div className="form-group">
          <label>Username</label>
          <input type="text" defaultValue="admin" />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" defaultValue="admin123" />
        </div>

        <button className="login-btn" onClick={() => router.push("/admin")}>
          LOGIN
        </button>

        <p className="footer-text">© 2025 FutZone. All rights reserved.</p>
      </div>
    </div>
  );
}