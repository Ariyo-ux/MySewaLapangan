import { Member, Lapangan, Resepsionis } from "./models";

// ── Daftar Lapangan (5 lapangan, masing-masing harga berbeda) ──
export const daftarLapangan: Record<string, Lapangan> = {
    "Lapangan 1": new Lapangan("Lapangan 1", 60000),
    "Lapangan 2": new Lapangan("Lapangan 2", 80000),
    "Lapangan 3": new Lapangan("Lapangan 3", 100000),
    "Lapangan 4": new Lapangan("Lapangan 4", 120000),
    "Lapangan 5": new Lapangan("Lapangan 5", 150000),
};

// ── Daftar Member dengan saldo awal ────────────────────────────
export const members: Record<string, Member> = {
    "Alffisyah Rina Hidayat": new Member("Alffisyah Rina Hidayat", 200000),
    "Firmansyah Rahman Putra": new Member("Firmansyah Rahman Putra", 300000),
    "Aditia Bagus Wirawan":   new Member("Aditia Bagus Wirawan", 150000),
    "Moh. Syahronii":         new Member("Moh. Syahronii", 100000),
    "Rizky Pratama Putra":    new Member("Rizky Pratama Putra", 250000),
    "Dewi Sartika Ayu":       new Member("Dewi Sartika Ayu", 180000),
    "Budi Santoso":           new Member("Budi Santoso", 120000),
    "Ahmad Fauzi Rahman":     new Member("Ahmad Fauzi Rahman", 90000),
};

// ── Resepsionis (singleton) ────────────────────────────────────
export const resepsionis = new Resepsionis();

// ── Slot waktu yang tersedia ───────────────────────────────────
export const TIME_SLOTS = [
    "08:00-09:00",
    "09:00-10:00",
    "10:00-11:00",
    "11:00-12:00",
    "13:00-14:00",
    "14:00-15:00",
    "15:00-16:00",
    "16:00-17:00",
    "17:00-18:00",
    "19:00-20:00",
    "20:00-21:00",
    "21:00-22:00",
];

// ── Backward-compat: single "lapangan" export untuk API lama ──
export const lapangan = daftarLapangan["Lapangan 1"];
export const hargaSewa = 60000;