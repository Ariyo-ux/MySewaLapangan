"use client";

import { useState } from "react";
import { lapanganList } from "@/lib/dummy-data";

export default function LapanganPage() {
  const [selectedLapangan, setSelectedLapangan] = useState<
    (typeof lapanganList)[0] | null
  >(null);

  return (
    <div>
      <h1 className="page-title">Data Lapangan</h1>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="card-icon green">⚽</div>
          <div className="card-info">
            <h3>{lapanganList.length}</h3>
            <p>Total Lapangan</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon blue">✅</div>
          <div className="card-info">
            <h3>{lapanganList.filter((l) => l.status === "Tersedia").length}</h3>
            <p>Tersedia</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon orange">🔧</div>
          <div className="card-info">
            <h3>
              {lapanganList.filter((l) => l.status === "Maintenance").length}
            </h3>
            <p>Maintenance</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon red">🔴</div>
          <div className="card-info">
            <h3>{lapanganList.filter((l) => l.status === "Terpakai").length}</h3>
            <p>Terpakai</p>
          </div>
        </div>
      </div>

      <div className="table-container">
        <div className="table-header-bar">
          <h2>Daftar Lapangan</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Lapangan</th>
                <th>Jenis</th>
                <th>Harga/Jam</th>
                <th>Fasilitas</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {lapanganList.map((l, i) => (
                <tr key={l.id}>
                  <td>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{l.nama}</td>
                  <td>{l.jenis}</td>
                  <td>Rp {l.hargaPerJam.toLocaleString("id-ID")}</td>
                  <td style={{ maxWidth: 220, fontSize: 12 }}>{l.fasilitas}</td>
                  <td>
                    <span
                      className={`badge badge-${l.status.toLowerCase()}`}
                    >
                      {l.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-detail"
                      onClick={() => setSelectedLapangan(l)}
                    >
                      👁 Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedLapangan && (
        <div className="modal-overlay" onClick={() => setSelectedLapangan(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Detail Lapangan</h2>
            <div className="detail-row">
              <span className="label">Nama</span>
              <span className="value">{selectedLapangan.nama}</span>
            </div>
            <div className="detail-row">
              <span className="label">Jenis</span>
              <span className="value">{selectedLapangan.jenis}</span>
            </div>
            <div className="detail-row">
              <span className="label">Harga/Jam</span>
              <span className="value">
                Rp {selectedLapangan.hargaPerJam.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="detail-row">
              <span className="label">Status</span>
              <span className="value">
                <span
                  className={`badge badge-${selectedLapangan.status.toLowerCase()}`}
                >
                  {selectedLapangan.status}
                </span>
              </span>
            </div>
            <div className="detail-row">
              <span className="label">Fasilitas</span>
              <span className="value">{selectedLapangan.fasilitas}</span>
            </div>
            <button
              className="modal-close-btn"
              onClick={() => setSelectedLapangan(null)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
