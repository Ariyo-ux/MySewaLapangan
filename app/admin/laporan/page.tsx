"use client";

import { laporanBulanan, bookings } from "@/lib/dummy-data";

export default function LaporanPage() {
  const totalPendapatan = laporanBulanan.reduce((s, l) => s + l.totalPendapatan, 0);
  const totalBookingAll = laporanBulanan.reduce((s, l) => s + l.totalBooking, 0);
  const totalCustomerAll = laporanBulanan.reduce((s, l) => s + l.totalCustomer, 0);
  const maxP = Math.max(...laporanBulanan.map((l) => l.totalPendapatan));

  const metode: Record<string, { count: number; total: number }> = {};
  bookings.forEach((b) => {
    if (!metode[b.metodePembayaran]) metode[b.metodePembayaran] = { count: 0, total: 0 };
    metode[b.metodePembayaran].count++;
    metode[b.metodePembayaran].total += b.sudahDibayar;
  });

  return (
    <div>
      <h1 className="page-title">Laporan</h1>

      <div className="stat-cards">
        <div className="stat-card"><div className="card-icon green">💰</div><div className="card-info"><h3>Rp {totalPendapatan.toLocaleString("id-ID")}</h3><p>Total Pendapatan (6 Bulan)</p></div></div>
        <div className="stat-card"><div className="card-icon blue">📅</div><div className="card-info"><h3>{totalBookingAll}</h3><p>Total Booking (6 Bulan)</p></div></div>
        <div className="stat-card"><div className="card-icon purple">👥</div><div className="card-info"><h3>{totalCustomerAll}</h3><p>Total Customer (6 Bulan)</p></div></div>
      </div>

      <div className="chart-container">
        <h2>Grafik Pendapatan Bulanan</h2>
        <div className="chart-bar-container">
          {laporanBulanan.map((lap) => (
            <div key={lap.id} className="chart-bar-item">
              <span className="chart-bar-value">Rp {(lap.totalPendapatan / 1000000).toFixed(1)}jt</span>
              <div className="chart-bar green" style={{ height: `${(lap.totalPendapatan / maxP) * 100}%` }} />
              <span className="chart-bar-label">{lap.bulan.split(" ")[0].substring(0, 3)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="table-container">
        <div className="table-header-bar"><h2>Laporan Bulanan</h2></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>No</th><th>Bulan</th><th>Total Booking</th><th>Total Customer</th><th>Total Pendapatan</th><th>Lapangan Terlaris</th></tr></thead>
            <tbody>
              {laporanBulanan.map((l, i) => (
                <tr key={l.id}>
                  <td>{i + 1}</td><td style={{ fontWeight: 600 }}>{l.bulan}</td><td>{l.totalBooking}</td><td>{l.totalCustomer}</td>
                  <td style={{ fontWeight: 600, color: "#2e7d32" }}>Rp {l.totalPendapatan.toLocaleString("id-ID")}</td>
                  <td><span className="badge badge-dikonfirmasi">{l.lapanganTerlaris}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="table-container">
        <div className="table-header-bar"><h2>Ringkasan Metode Pembayaran</h2></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>No</th><th>Metode Pembayaran</th><th>Jumlah Transaksi</th><th>Total Dibayar</th></tr></thead>
            <tbody>
              {Object.entries(metode).map(([m, d], i) => (
                <tr key={m}><td>{i + 1}</td><td style={{ fontWeight: 600 }}>{m}</td><td>{d.count} transaksi</td><td style={{ fontWeight: 600, color: "#2e7d32" }}>Rp {d.total.toLocaleString("id-ID")}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
