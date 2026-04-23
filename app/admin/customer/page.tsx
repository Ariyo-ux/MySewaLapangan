"use client";

import { useState } from "react";
import { customers } from "@/lib/dummy-data";

export default function CustomerPage() {
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<
    (typeof customers)[0] | null
  >(null);

  const filtered = customers.filter(
    (c) =>
      c.nama.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="page-title">Data Customer</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="🔍 Cari customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="table-container">
        <div className="table-header-bar">
          <h2>Daftar Customer ({filtered.length})</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Telepon</th>
                <th>Alamat</th>
                <th>Tgl Daftar</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id}>
                  <td>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{c.nama}</td>
                  <td>{c.email}</td>
                  <td>{c.telepon}</td>
                  <td>{c.alamat}</td>
                  <td>{c.tanggalDaftar}</td>
                  <td>
                    <button
                      className="btn btn-detail"
                      onClick={() => setSelectedCustomer(c)}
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

      {selectedCustomer && (
        <div className="modal-overlay" onClick={() => setSelectedCustomer(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Detail Customer</h2>
            <div className="detail-row">
              <span className="label">Nama</span>
              <span className="value">{selectedCustomer.nama}</span>
            </div>
            <div className="detail-row">
              <span className="label">Email</span>
              <span className="value">{selectedCustomer.email}</span>
            </div>
            <div className="detail-row">
              <span className="label">Telepon</span>
              <span className="value">{selectedCustomer.telepon}</span>
            </div>
            <div className="detail-row">
              <span className="label">Alamat</span>
              <span className="value">{selectedCustomer.alamat}</span>
            </div>
            <div className="detail-row">
              <span className="label">Tgl Daftar</span>
              <span className="value">{selectedCustomer.tanggalDaftar}</span>
            </div>
            <button
              className="modal-close-btn"
              onClick={() => setSelectedCustomer(null)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
