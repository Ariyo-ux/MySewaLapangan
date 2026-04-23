"use client";

import { useState } from "react";
import { bookings } from "@/lib/dummy-data";

export default function ValidasiPage() {
  const [data, setData] = useState(bookings);
  const [sel, setSel] = useState<(typeof bookings)[0] | null>(null);

  const menunggu = data.filter((b) => b.statusBooking === "Menunggu");
  const dikonfirmasi = data.filter((b) => b.statusBooking === "Dikonfirmasi");
  const ditolak = data.filter((b) => b.statusBooking === "Ditolak");

  const handleKonfirmasi = (id: number) =>
    setData((p) => p.map((b) => (b.id === id ? { ...b, statusBooking: "Dikonfirmasi" as const } : b)));

  const handleTolak = (id: number) =>
    setData((p) => p.map((b) => (b.id === id ? { ...b, statusBooking: "Ditolak" as const } : b)));

  return (
    <div>
      <h1 className="page-title">Validasi Booking</h1>

      <div className="stat-cards">
        <div className="stat-card"><div className="card-icon blue">⏳</div><div className="card-info"><h3>{menunggu.length}</h3><p>Menunggu Validasi</p></div></div>
        <div className="stat-card"><div className="card-icon green">✅</div><div className="card-info"><h3>{dikonfirmasi.length}</h3><p>Dikonfirmasi</p></div></div>
        <div className="stat-card"><div className="card-icon red">❌</div><div className="card-info"><h3>{ditolak.length}</h3><p>Ditolak</p></div></div>
      </div>

      {menunggu.length > 0 && (
        <div className="table-container">
          <div className="table-header-bar"><h2>🔔 Booking Menunggu Validasi</h2></div>
          <div className="table-wrapper">
            <table>
              <thead><tr><th>No</th><th>Nama Customer</th><th>Lapangan</th><th>Tanggal</th><th>Jam</th><th>Total</th><th>DP</th><th>Metode</th><th>Aksi</th></tr></thead>
              <tbody>
                {menunggu.map((b, i) => (
                  <tr key={b.id}>
                    <td>{i + 1}</td><td style={{ fontWeight: 600 }}>{b.namaCustomer}</td><td>{b.lapangan}</td><td>{b.tanggalBooking}</td>
                    <td>{b.jamMulai}-{b.jamSelesai}</td><td>Rp {b.totalHarga.toLocaleString("id-ID")}</td><td>Rp {b.jumlahDP.toLocaleString("id-ID")}</td><td>{b.metodePembayaran}</td>
                    <td><div style={{ display: "flex", gap: 6 }}><button className="btn btn-success" onClick={() => handleKonfirmasi(b.id)}>✓</button><button className="btn btn-danger" onClick={() => handleTolak(b.id)}>✗</button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="table-container">
        <div className="table-header-bar"><h2>Semua Booking</h2></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>No</th><th>Nama Customer</th><th>Lapangan</th><th>Tanggal</th><th>Jam</th><th>Total Harga</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              {data.map((b, i) => (
                <tr key={b.id}>
                  <td>{i + 1}</td><td style={{ fontWeight: 600 }}>{b.namaCustomer}</td><td>{b.lapangan}</td><td>{b.tanggalBooking}</td>
                  <td>{b.jamMulai}-{b.jamSelesai}</td><td>Rp {b.totalHarga.toLocaleString("id-ID")}</td>
                  <td><span className={`badge badge-${b.statusBooking.toLowerCase()}`}>{b.statusBooking}</span></td>
                  <td><button className="btn btn-detail" onClick={() => setSel(b)}>👁 Detail</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {sel && (
        <div className="modal-overlay" onClick={() => setSel(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Detail Booking</h2>
            <div className="detail-row"><span className="label">Customer</span><span className="value">{sel.namaCustomer}</span></div>
            <div className="detail-row"><span className="label">Lapangan</span><span className="value">{sel.lapangan}</span></div>
            <div className="detail-row"><span className="label">Tanggal</span><span className="value">{sel.tanggalBooking}</span></div>
            <div className="detail-row"><span className="label">Jam</span><span className="value">{sel.jamMulai}-{sel.jamSelesai}</span></div>
            <div className="detail-row"><span className="label">Total</span><span className="value">Rp {sel.totalHarga.toLocaleString("id-ID")}</span></div>
            <div className="detail-row"><span className="label">DP</span><span className="value">Rp {sel.jumlahDP.toLocaleString("id-ID")}</span></div>
            <div className="detail-row"><span className="label">Status</span><span className="value"><span className={`badge badge-${sel.statusBooking.toLowerCase()}`}>{sel.statusBooking}</span></span></div>
            <button className="modal-close-btn" onClick={() => setSel(null)}>Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
}
