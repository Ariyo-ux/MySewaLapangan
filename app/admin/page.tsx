"use client";

import { getDashboardStats, bookings, laporanBulanan } from "@/lib/dummy-data";

export default function DashboardPage() {
  const stats = getDashboardStats();
  const recentBookings = bookings.slice(0, 5);
  const maxPendapatan = Math.max(
    ...laporanBulanan.map((l) => l.totalPendapatan)
  );

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="card-icon green">📅</div>
          <div className="card-info">
            <h3>{stats.totalBooking}</h3>
            <p>Total Booking</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon blue">👥</div>
          <div className="card-info">
            <h3>{stats.totalCustomer}</h3>
            <p>Total Customer</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon orange">⚽</div>
          <div className="card-info">
            <h3>{stats.totalLapangan}</h3>
            <p>Jumlah Lapangan</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon green">💰</div>
          <div className="card-info">
            <h3>Rp {stats.totalPendapatan.toLocaleString("id-ID")}</h3>
            <p>Total Pendapatan</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon cyan">⏳</div>
          <div className="card-info">
            <h3>{stats.bookingMenunggu}</h3>
            <p>Menunggu Validasi</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon red">⚠️</div>
          <div className="card-info">
            <h3>{stats.belumLunas}</h3>
            <p>Belum Lunas</p>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="chart-container">
        <h2>Pendapatan Bulanan</h2>
        <div className="chart-bar-container">
          {laporanBulanan.map((lap) => (
            <div key={lap.id} className="chart-bar-item">
              <span className="chart-bar-value">
                {(lap.totalPendapatan / 1000000).toFixed(1)}jt
              </span>
              <div
                className="chart-bar green"
                style={{
                  height: `${(lap.totalPendapatan / maxPendapatan) * 100}%`,
                }}
              />
              <span className="chart-bar-label">
                {lap.bulan.split(" ")[0].substring(0, 3)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="table-container">
        <div className="table-header-bar">
          <h2>Booking Terbaru</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Customer</th>
                <th>Lapangan</th>
                <th>Tanggal</th>
                <th>Jam</th>
                <th>Total Harga</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b, i) => (
                <tr key={b.id}>
                  <td>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{b.namaCustomer}</td>
                  <td>{b.lapangan}</td>
                  <td>{b.tanggalBooking}</td>
                  <td>
                    {b.jamMulai} - {b.jamSelesai}
                  </td>
                  <td>Rp {b.totalHarga.toLocaleString("id-ID")}</td>
                  <td>
                    <span
                      className={`badge badge-${b.statusBooking.toLowerCase()}`}
                    >
                      {b.statusBooking}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
