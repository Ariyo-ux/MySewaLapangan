"use client";

import { useState } from "react";
import { bookings } from "@/lib/dummy-data";

export default function PelunasanPage() {
  const [sel, setSel] = useState<(typeof bookings)[0] | null>(null);
  const confirmed = bookings.filter((b) => b.statusBooking === "Dikonfirmasi");

  return (
    <div>
      <h1 className="page-title">Daftar Pelunasan Terkonfirmasi</h1>

      <div className="table-container">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Customer</th>
                <th>Lapangan</th>
                <th>Tanggal Booking</th>
                <th>Total Harga</th>
                <th>Jumlah DP</th>
                <th>Sisa Pembayaran</th>
                <th>Status Pelunasan</th>
                <th>Aksi</th>
                <th>sudah dibayar</th>
              </tr>
            </thead>
            <tbody>
              {confirmed.map((b, i) => (
                <tr key={b.id}>
                  <td>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{b.namaCustomer}</td>
                  <td>{b.lapangan}</td>
                  <td>{b.tanggalBooking}</td>
                  <td>Rp {b.totalHarga.toLocaleString("id-ID")}</td>
                  <td>Rp {b.jumlahDP.toLocaleString("id-ID")}</td>
                  <td>Rp {b.sisaPembayaran.toLocaleString("id-ID")}</td>
                  <td>
                    <span className={`badge ${b.statusPelunasan === "Lunas" ? "badge-lunas" : "badge-belum"}`}>
                      {b.statusPelunasan}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-detail" onClick={() => setSel(b)}>👁 Detail</button>
                  </td>
                  <td style={{ fontWeight: 600 }}>Rp {b.sudahDibayar.toLocaleString("id-ID")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {sel && (
        <div className="modal-overlay" onClick={() => setSel(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Detail Pelunasan</h2>
            <div className="detail-row"><span className="label">Customer</span><span className="value">{sel.namaCustomer}</span></div>
            <div className="detail-row"><span className="label">Lapangan</span><span className="value">{sel.lapangan}</span></div>
            <div className="detail-row"><span className="label">Tanggal</span><span className="value">{sel.tanggalBooking}</span></div>
            <div className="detail-row"><span className="label">Jam</span><span className="value">{sel.jamMulai} - {sel.jamSelesai}</span></div>
            <div className="detail-row"><span className="label">Total Harga</span><span className="value">Rp {sel.totalHarga.toLocaleString("id-ID")}</span></div>
            <div className="detail-row"><span className="label">DP</span><span className="value">Rp {sel.jumlahDP.toLocaleString("id-ID")}</span></div>
            <div className="detail-row"><span className="label">Sisa</span><span className="value" style={{ color: sel.sisaPembayaran > 0 ? "#e65100" : "#2e7d32" }}>Rp {sel.sisaPembayaran.toLocaleString("id-ID")}</span></div>
            <div className="detail-row"><span className="label">Dibayar</span><span className="value" style={{ color: "#2e7d32" }}>Rp {sel.sudahDibayar.toLocaleString("id-ID")}</span></div>
            <div className="detail-row"><span className="label">Metode</span><span className="value">{sel.metodePembayaran}</span></div>
            <div className="detail-row"><span className="label">Status</span><span className="value"><span className={`badge ${sel.statusPelunasan === "Lunas" ? "badge-lunas" : "badge-belum"}`}>{sel.statusPelunasan}</span></span></div>
            <button className="modal-close-btn" onClick={() => setSel(null)}>Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
}
