// ── Types ────────────────────────────────────────────────────
export interface Customer {
  id: number;
  nama: string;
  email: string;
  telepon: string;
  alamat: string;
  tanggalDaftar: string;
}

export interface LapanganData {
  id: number;
  nama: string;
  jenis: string;
  hargaPerJam: number;
  status: "Tersedia" | "Maintenance" | "Terpakai";
  fasilitas: string;
}

export interface Booking {
  id: number;
  namaCustomer: string;
  lapangan: string;
  tanggalBooking: string;
  jamMulai: string;
  jamSelesai: string;
  totalHarga: number;
  jumlahDP: number;
  sisaPembayaran: number;
  statusBooking: "Menunggu" | "Dikonfirmasi" | "Ditolak";
  statusPelunasan: "Lunas" | "Belum Lunas";
  sudahDibayar: number;
  metodePembayaran: string;
}

export interface Laporan {
  id: number;
  bulan: string;
  totalBooking: number;
  totalPendapatan: number;
  totalCustomer: number;
  lapanganTerlaris: string;
}

// ── Dummy Data ───────────────────────────────────────────────

export const customers: Customer[] = [
  {
    id: 1,
    nama: "Alffisyah Rina Hidayat",
    email: "alffisyah@email.com",
    telepon: "081234567890",
    alamat: "Jl. Merdeka No. 12, Surabaya",
    tanggalDaftar: "01 Jan 2025",
  },
  {
    id: 2,
    nama: "Firmansyah Rahman Putra",
    email: "firmansyah@email.com",
    telepon: "081298765432",
    alamat: "Jl. Pahlawan No. 45, Malang",
    tanggalDaftar: "15 Feb 2025",
  },
  {
    id: 3,
    nama: "Aditia Bagus Wirawan",
    email: "aditia.bagus@email.com",
    telepon: "081356789012",
    alamat: "Jl. Diponegoro No. 78, Surabaya",
    tanggalDaftar: "20 Mar 2025",
  },
  {
    id: 4,
    nama: "Moh. Syahronii",
    email: "moh.syahronii@email.com",
    telepon: "081467890123",
    alamat: "Jl. Sudirman No. 33, Gresik",
    tanggalDaftar: "10 Apr 2025",
  },
  {
    id: 5,
    nama: "Rizky Pratama Putra",
    email: "rizky.pratama@email.com",
    telepon: "081578901234",
    alamat: "Jl. Ahmad Yani No. 56, Sidoarjo",
    tanggalDaftar: "05 May 2025",
  },
  {
    id: 6,
    nama: "Dewi Sartika Ayu",
    email: "dewi.sartika@email.com",
    telepon: "081689012345",
    alamat: "Jl. Kartini No. 21, Surabaya",
    tanggalDaftar: "12 May 2025",
  },
  {
    id: 7,
    nama: "Budi Santoso",
    email: "budi.santoso@email.com",
    telepon: "081790123456",
    alamat: "Jl. Basuki Rahmat No. 99, Surabaya",
    tanggalDaftar: "18 May 2025",
  },
  {
    id: 8,
    nama: "Ahmad Fauzi Rahman",
    email: "ahmad.fauzi@email.com",
    telepon: "081801234567",
    alamat: "Jl. Raya Darmo No. 14, Surabaya",
    tanggalDaftar: "25 May 2025",
  },
];

export const lapanganList: LapanganData[] = [
  {
    id: 1,
    nama: "Lapangan 1",
    jenis: "Vinyl",
    hargaPerJam: 60000,
    status: "Tersedia",
    fasilitas: "Lampu LED, Jaring Baru, Tribun",
  },
  {
    id: 2,
    nama: "Lapangan 2",
    jenis: "Rumput Sintetis",
    hargaPerJam: 80000,
    status: "Tersedia",
    fasilitas: "Lampu LED, Jaring Baru, Tribun, Ruang Ganti",
  },
  {
    id: 3,
    nama: "Lapangan 3",
    jenis: "Vinyl",
    hargaPerJam: 100000,
    status: "Maintenance",
    fasilitas: "Lampu LED, AC, Tribun VIP, Ruang Ganti",
  },
  {
    id: 4,
    nama: "Lapangan 4",
    jenis: "Rumput Sintetis Premium",
    hargaPerJam: 120000,
    status: "Tersedia",
    fasilitas: "Lampu LED, AC, Tribun VIP, Ruang Ganti, Loker",
  },
  {
    id: 5,
    nama: "Lapangan 5",
    jenis: "Parquette",
    hargaPerJam: 150000,
    status: "Terpakai",
    fasilitas: "Full AC, Tribun VIP, Ruang Ganti, Loker, Sound System",
  },
];

export const bookings: Booking[] = [
  {
    id: 1,
    namaCustomer: "Alffisyah Rina Hidayat",
    lapangan: "Lapangan 5",
    tanggalBooking: "05 Jun 2025",
    jamMulai: "08:00",
    jamSelesai: "10:00",
    totalHarga: 120000,
    jumlahDP: 0,
    sisaPembayaran: 0,
    statusBooking: "Dikonfirmasi",
    statusPelunasan: "Lunas",
    sudahDibayar: 120000,
    metodePembayaran: "Transfer BCA",
  },
  {
    id: 2,
    namaCustomer: "Firmansyah Rahman Putra",
    lapangan: "Lapangan 5",
    tanggalBooking: "05 Jun 2025",
    jamMulai: "10:00",
    jamSelesai: "12:00",
    totalHarga: 180000,
    jumlahDP: 0,
    sisaPembayaran: 0,
    statusBooking: "Dikonfirmasi",
    statusPelunasan: "Lunas",
    sudahDibayar: 180000,
    metodePembayaran: "Cash",
  },
  {
    id: 3,
    namaCustomer: "Aditia Bagus Wirawan",
    lapangan: "Lapangan 3",
    tanggalBooking: "05 Jun 2025",
    jamMulai: "13:00",
    jamSelesai: "15:00",
    totalHarga: 100000,
    jumlahDP: 50000,
    sisaPembayaran: 50000,
    statusBooking: "Dikonfirmasi",
    statusPelunasan: "Belum Lunas",
    sudahDibayar: 50000,
    metodePembayaran: "Transfer Mandiri",
  },
  {
    id: 4,
    namaCustomer: "Moh. Syahronii",
    lapangan: "Lapangan 1",
    tanggalBooking: "05 Jun 2025",
    jamMulai: "15:00",
    jamSelesai: "17:00",
    totalHarga: 60000,
    jumlahDP: 30000,
    sisaPembayaran: 30000,
    statusBooking: "Dikonfirmasi",
    statusPelunasan: "Belum Lunas",
    sudahDibayar: 30000,
    metodePembayaran: "QRIS",
  },
  {
    id: 5,
    namaCustomer: "Rizky Pratama Putra",
    lapangan: "Lapangan 2",
    tanggalBooking: "06 Jun 2025",
    jamMulai: "08:00",
    jamSelesai: "10:00",
    totalHarga: 160000,
    jumlahDP: 80000,
    sisaPembayaran: 80000,
    statusBooking: "Menunggu",
    statusPelunasan: "Belum Lunas",
    sudahDibayar: 80000,
    metodePembayaran: "Transfer BCA",
  },
  {
    id: 6,
    namaCustomer: "Dewi Sartika Ayu",
    lapangan: "Lapangan 4",
    tanggalBooking: "06 Jun 2025",
    jamMulai: "10:00",
    jamSelesai: "12:00",
    totalHarga: 240000,
    jumlahDP: 120000,
    sisaPembayaran: 120000,
    statusBooking: "Menunggu",
    statusPelunasan: "Belum Lunas",
    sudahDibayar: 120000,
    metodePembayaran: "GoPay",
  },
  {
    id: 7,
    namaCustomer: "Budi Santoso",
    lapangan: "Lapangan 1",
    tanggalBooking: "07 Jun 2025",
    jamMulai: "19:00",
    jamSelesai: "21:00",
    totalHarga: 60000,
    jumlahDP: 0,
    sisaPembayaran: 0,
    statusBooking: "Dikonfirmasi",
    statusPelunasan: "Lunas",
    sudahDibayar: 60000,
    metodePembayaran: "Cash",
  },
  {
    id: 8,
    namaCustomer: "Ahmad Fauzi Rahman",
    lapangan: "Lapangan 2",
    tanggalBooking: "07 Jun 2025",
    jamMulai: "19:00",
    jamSelesai: "21:00",
    totalHarga: 160000,
    jumlahDP: 80000,
    sisaPembayaran: 80000,
    statusBooking: "Ditolak",
    statusPelunasan: "Belum Lunas",
    sudahDibayar: 80000,
    metodePembayaran: "Transfer BNI",
  },
];

export const laporanBulanan: Laporan[] = [
  {
    id: 1,
    bulan: "Januari 2025",
    totalBooking: 45,
    totalPendapatan: 4500000,
    totalCustomer: 20,
    lapanganTerlaris: "Lapangan 2",
  },
  {
    id: 2,
    bulan: "Februari 2025",
    totalBooking: 52,
    totalPendapatan: 5800000,
    totalCustomer: 25,
    lapanganTerlaris: "Lapangan 5",
  },
  {
    id: 3,
    bulan: "Maret 2025",
    totalBooking: 60,
    totalPendapatan: 6200000,
    totalCustomer: 30,
    lapanganTerlaris: "Lapangan 5",
  },
  {
    id: 4,
    bulan: "April 2025",
    totalBooking: 48,
    totalPendapatan: 5100000,
    totalCustomer: 22,
    lapanganTerlaris: "Lapangan 2",
  },
  {
    id: 5,
    bulan: "Mei 2025",
    totalBooking: 70,
    totalPendapatan: 7800000,
    totalCustomer: 35,
    lapanganTerlaris: "Lapangan 4",
  },
  {
    id: 6,
    bulan: "Juni 2025",
    totalBooking: 38,
    totalPendapatan: 4200000,
    totalCustomer: 18,
    lapanganTerlaris: "Lapangan 1",
  },
];

// ── Dashboard stats ──────────────────────────────────────────
export function getDashboardStats() {
  const totalBooking = bookings.length;
  const totalCustomer = customers.length;
  const totalLapangan = lapanganList.length;
  const totalPendapatan = bookings
    .filter((b) => b.statusPelunasan === "Lunas")
    .reduce((sum, b) => sum + b.sudahDibayar, 0);
  const bookingMenunggu = bookings.filter(
    (b) => b.statusBooking === "Menunggu"
  ).length;
  const bookingDikonfirmasi = bookings.filter(
    (b) => b.statusBooking === "Dikonfirmasi"
  ).length;
  const belumLunas = bookings.filter(
    (b) => b.statusPelunasan === "Belum Lunas"
  ).length;

  return {
    totalBooking,
    totalCustomer,
    totalLapangan,
    totalPendapatan,
    bookingMenunggu,
    bookingDikonfirmasi,
    belumLunas,
  };
}
