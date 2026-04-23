// ── Member: pelanggan dengan saldo ───────────────────────────
export class Member {
    nama: string;
    private saldo: number;

    constructor(nama: string, saldo: number) {
        this.nama = nama;
        this.saldo = saldo;
    }

    getSaldo(): number {
        return this.saldo;
    }

    /** Cek apakah saldo cukup untuk membayar sejumlah harga */
    isSaldoCukup(jumlah: number): boolean {
        return this.saldo >= jumlah;
    }

    /** Potong saldo. Return false jika saldo tidak cukup. */
    potongSaldo(jumlah: number): boolean {
        if (this.saldo >= jumlah) {
            this.saldo -= jumlah;
            return true;
        }
        return false;
    }

    /** Tambah saldo (top-up) */
    tambahSaldo(jumlah: number): void {
        this.saldo += jumlah;
    }
}

// ── Lapangan: satu lapangan futsal dengan jadwal ─────────────
// Key jadwal = "tanggal|jamMulai-jamSelesai", contoh: "2025-06-05|08:00-09:00"
export class Lapangan {
    namaLapangan: string;
    hargaPerJam: number;
    private jadwalTerisi: Set<string>;

    constructor(namaLapangan: string, hargaPerJam: number) {
        this.namaLapangan = namaLapangan;
        this.hargaPerJam = hargaPerJam;
        this.jadwalTerisi = new Set();
    }

    /** Buat key unik dari tanggal + slot waktu */
    private makeKey(tanggal: string, slot: string): string {
        return `${tanggal}|${slot}`;
    }

    /** Cek apakah slot waktu pada tanggal tertentu masih tersedia */
    isJadwalTersedia(tanggal: string, slot: string): boolean {
        return !this.jadwalTerisi.has(this.makeKey(tanggal, slot));
    }

    /** Tandai slot sebagai terisi */
    tambahJadwal(tanggal: string, slot: string): void {
        this.jadwalTerisi.add(this.makeKey(tanggal, slot));
    }

    /** Ambil semua jadwal yang sudah terisi */
    getJadwalTerisi(): string[] {
        return Array.from(this.jadwalTerisi);
    }

    /** Ambil jadwal terisi untuk tanggal tertentu */
    getJadwalByTanggal(tanggal: string): string[] {
        return Array.from(this.jadwalTerisi)
            .filter((key) => key.startsWith(`${tanggal}|`))
            .map((key) => key.split("|")[1]);
    }
}

// ── BookingResult ────────────────────────────────────────────
export interface BookingResult {
    success: boolean;
    message: string;
    sisaSaldo?: number;
    detail?: {
        member: string;
        lapangan: string;
        tanggal: string;
        slot: string;
        harga: number;
    };
}

// ── Resepsionis: logika bisnis booking ───────────────────────
export class Resepsionis {
    /**
     * Proses booking lapangan.
     *
     * Aturan bisnis:
     * 1. Jadwal tidak boleh bentrok — jika slot sudah diambil, tolak.
     * 2. Saldo member harus mencukupi harga sewa — jika tidak cukup, tolak.
     *
     * Jika kedua syarat terpenuhi:
     * - Saldo member dipotong
     * - Jadwal lapangan ditandai terisi
     */
    bookingLapangan(
        member: Member,
        lapangan: Lapangan,
        tanggal: string,
        slot: string
    ): BookingResult {
        const harga = lapangan.hargaPerJam;

        // ── Rule 1: Cek bentrok jadwal ───────────────────
        if (!lapangan.isJadwalTersedia(tanggal, slot)) {
            return {
                success: false,
                message: `❌ Jadwal bentrok! Slot ${slot} pada ${tanggal} di ${lapangan.namaLapangan} sudah terisi.`,
            };
        }

        // ── Rule 2: Cek saldo mencukupi ──────────────────
        if (!member.isSaldoCukup(harga)) {
            return {
                success: false,
                message: `❌ Saldo tidak cukup! Saldo ${member.nama}: Rp ${member.getSaldo().toLocaleString("id-ID")}, Harga sewa: Rp ${harga.toLocaleString("id-ID")}.`,
            };
        }

        // ── Semua valid → proses booking ─────────────────
        member.potongSaldo(harga);
        lapangan.tambahJadwal(tanggal, slot);

        return {
            success: true,
            message: `✅ Booking berhasil! ${member.nama} → ${lapangan.namaLapangan} pada ${tanggal} slot ${slot}.`,
            sisaSaldo: member.getSaldo(),
            detail: {
                member: member.nama,
                lapangan: lapangan.namaLapangan,
                tanggal,
                slot,
                harga,
            },
        };
    }
}