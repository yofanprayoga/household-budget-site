// Data awal Keluarga Prasetyo — November 2026.
// Semua angka adalah catatan nyata bulan berjalan; pengguna dapat menambah,
// mengubah, dan menghapusnya lewat formulir di tiap halaman, dan perubahan
// itu tersimpan di peramban (localStorage) lalu mengubah semua ringkasan.

export const HOUSEHOLD = {
  name: 'Keluarga Prasetyo',
  members: 4,
  month: 'November 2026',
  monthKey: '2026-11',
  currency: 'IDR',
};

export const INCOME_SOURCES = [
  { id: 'gaji', name: 'Gaji bulanan (Ayah)', note: 'Diterima tiap tanggal 1', amount: 12000000 },
  { id: 'usaha', name: 'Usaha katering (Ibu)', note: 'Pesanan minggu pertama', amount: 3500000 },
  { id: 'freelance', name: 'Freelance desain (Ayah)', note: 'Dua proyek selesai', amount: 2000000 },
  { id: 'bunga', name: 'Bunga tabungan', note: 'Bunga deposito bulanan', amount: 250000 },
];

export const CATEGORIES = [
  { id: 'belanja', name: 'Belanja Harian', budget: 3500000, color: '#1d5c46' },
  { id: 'makan', name: 'Makan di Luar', budget: 1200000, color: '#d9a441' },
  { id: 'transport', name: 'Transportasi', budget: 1500000, color: '#2f6f8f' },
  { id: 'tagihan', name: 'Tagihan & Utilitas', budget: 2100000, color: '#6a4c93' },
  { id: 'pendidikan', name: 'Pendidikan Anak', budget: 1800000, color: '#c96f4a' },
  { id: 'kesehatan', name: 'Kesehatan', budget: 800000, color: '#4a9e7f' },
  { id: 'hiburan', name: 'Hiburan & Langganan', budget: 600000, color: '#8a6d3b' },
  { id: 'pakaian', name: 'Pakaian & Perawatan', budget: 700000, color: '#7a7a8f' },
  { id: 'lainnya', name: 'Lainnya', budget: 500000, color: '#9aa5a0' },
];

export const GOALS = [
  { id: 'darurat', name: 'Dana Darurat', note: 'Enam bulan biaya hidup, untuk keadaan tak terduga.', target: 30000000, saved: 21450000 },
  { id: 'rumah', name: 'DP Rumah', note: 'Uang muka rumah pertama keluarga.', target: 150000000, saved: 48750000 },
  { id: 'liburan', name: 'Liburan Keluarga', note: 'Liburan akhir tahun ke Yogyakarta.', target: 12000000, saved: 7800000 },
  { id: 'pendidikan', name: 'Pendidikan Anak', note: 'Tabungan kuliah si sulung.', target: 50000000, saved: 12300000 },
];

// Bulan-bulan sebelumnya, untuk grafik tren di dashboard.
export const MONTHLY_HISTORY = [
  { month: 'Jul 2026', income: 17200000, spent: 10900000 },
  { month: 'Agu 2026', income: 17500000, spent: 11400000 },
  { month: 'Sep 2026', income: 17500000, spent: 12100000 },
  { month: 'Okt 2026', income: 17500000, spent: 12140000 },
  { month: 'Nov 2026', income: 17750000, spent: 11689500 },
];

export const TRANSACTIONS = [
  // Pemasukan
  { id: 't01', date: '2026-11-01', desc: 'Gaji bulanan (Ayah)', category: null, type: 'in', amount: 12000000 },
  { id: 't02', date: '2026-11-10', desc: 'Usaha katering (Ibu)', category: null, type: 'in', amount: 3500000 },
  { id: 't03', date: '2026-11-18', desc: 'Freelance desain (Ayah)', category: null, type: 'in', amount: 2000000 },
  { id: 't04', date: '2026-11-25', desc: 'Bunga tabungan', category: null, type: 'in', amount: 250000 },
  // Belanja Harian — Rp 3.828.000 (anggaran Rp 3.500.000: LEWAT)
  { id: 't05', date: '2026-11-01', desc: 'Pasar Minggu — sayur & lauk', category: 'belanja', type: 'out', amount: 385000 },
  { id: 't06', date: '2026-11-04', desc: 'Supermarket — kebutuhan mingguan', category: 'belanja', type: 'out', amount: 612500 },
  { id: 't07', date: '2026-11-08', desc: 'Pasar Minggu — sayur & lauk', category: 'belanja', type: 'out', amount: 421000 },
  { id: 't08', date: '2026-11-11', desc: 'Supermarket — kebutuhan mingguan', category: 'belanja', type: 'out', amount: 588000 },
  { id: 't09', date: '2026-11-15', desc: 'Pasar Minggu — sayur & lauk', category: 'belanja', type: 'out', amount: 402500 },
  { id: 't10', date: '2026-11-18', desc: 'Supermarket — kebutuhan mingguan', category: 'belanja', type: 'out', amount: 545000 },
  { id: 't11', date: '2026-11-22', desc: 'Pasar Minggu — sayur & lauk', category: 'belanja', type: 'out', amount: 398000 },
  { id: 't12', date: '2026-11-25', desc: 'Supermarket — kebutuhan mingguan', category: 'belanja', type: 'out', amount: 476000 },
  // Makan di Luar — Rp 1.108.500
  { id: 't13', date: '2026-11-02', desc: 'Warung makan siang', category: 'makan', type: 'out', amount: 85000 },
  { id: 't14', date: '2026-11-07', desc: 'Restoran keluarga — makan malam', category: 'makan', type: 'out', amount: 342000 },
  { id: 't15', date: '2026-11-13', desc: 'Kopi & sarapan', category: 'makan', type: 'out', amount: 96500 },
  { id: 't16', date: '2026-11-16', desc: 'Makan malam bersama', category: 'makan', type: 'out', amount: 178000 },
  { id: 't17', date: '2026-11-21', desc: 'Restoran keluarga — akhir pekan', category: 'makan', type: 'out', amount: 315000 },
  { id: 't18', date: '2026-11-26', desc: 'Warung makan siang', category: 'makan', type: 'out', amount: 92000 },
  // Transportasi — Rp 1.239.500
  { id: 't19', date: '2026-11-01', desc: 'Bensin motor', category: 'transport', type: 'out', amount: 120000 },
  { id: 't20', date: '2026-11-03', desc: 'Tol & parkir', category: 'transport', type: 'out', amount: 85000 },
  { id: 't21', date: '2026-11-09', desc: 'Bensin mobil', category: 'transport', type: 'out', amount: 350000 },
  { id: 't22', date: '2026-11-12', desc: 'Ojek online', category: 'transport', type: 'out', amount: 64000 },
  { id: 't23', date: '2026-11-17', desc: 'Bensin motor', category: 'transport', type: 'out', amount: 120000 },
  { id: 't24', date: '2026-11-20', desc: 'Tol & parkir', category: 'transport', type: 'out', amount: 92500 },
  { id: 't25', date: '2026-11-24', desc: 'Bensin mobil', category: 'transport', type: 'out', amount: 350000 },
  { id: 't26', date: '2026-11-27', desc: 'Ojek online', category: 'transport', type: 'out', amount: 58000 },
  // Tagihan & Utilitas — Rp 1.790.000
  { id: 't27', date: '2026-11-05', desc: 'Listrik PLN', category: 'tagihan', type: 'out', amount: 685000 },
  { id: 't28', date: '2026-11-05', desc: 'Air PDAM', category: 'tagihan', type: 'out', amount: 210000 },
  { id: 't29', date: '2026-11-06', desc: 'Internet & TV kabel', category: 'tagihan', type: 'out', amount: 450000 },
  { id: 't30', date: '2026-11-10', desc: 'Iuran RT & keamanan', category: 'tagihan', type: 'out', amount: 150000 },
  { id: 't31', date: '2026-11-15', desc: 'Pulsa & paket data', category: 'tagihan', type: 'out', amount: 200000 },
  { id: 't32', date: '2026-11-20', desc: 'Gas LPG', category: 'tagihan', type: 'out', amount: 95000 },
  // Pendidikan Anak — Rp 1.900.000 (anggaran Rp 1.800.000: LEWAT)
  { id: 't33', date: '2026-11-02', desc: 'SPP sekolah si sulung', category: 'pendidikan', type: 'out', amount: 1250000 },
  { id: 't34', date: '2026-11-08', desc: 'Buku & alat tulis', category: 'pendidikan', type: 'out', amount: 185000 },
  { id: 't35', date: '2026-11-14', desc: 'Les renang anak', category: 'pendidikan', type: 'out', amount: 300000 },
  { id: 't36', date: '2026-11-19', desc: 'Seragam olahraga', category: 'pendidikan', type: 'out', amount: 165000 },
  // Kesehatan — Rp 515.500
  { id: 't37', date: '2026-11-06', desc: 'Apotek & vitamin', category: 'kesehatan', type: 'out', amount: 142000 },
  { id: 't38', date: '2026-11-16', desc: 'Dokter gigi si bungsu', category: 'kesehatan', type: 'out', amount: 275000 },
  { id: 't39', date: '2026-11-23', desc: 'Apotek — obat batuk', category: 'kesehatan', type: 'out', amount: 98500 },
  // Hiburan & Langganan — Rp 458.000
  { id: 't40', date: '2026-11-01', desc: 'Langganan streaming film', category: 'hiburan', type: 'out', amount: 149000 },
  { id: 't41', date: '2026-11-09', desc: 'Bioskop keluarga', category: 'hiburan', type: 'out', amount: 210000 },
  { id: 't42', date: '2026-11-18', desc: 'Langganan musik', category: 'hiburan', type: 'out', amount: 99000 },
  // Pakaian & Perawatan — Rp 425.000
  { id: 't43', date: '2026-11-12', desc: 'Pakaian anak', category: 'pakaian', type: 'out', amount: 240000 },
  { id: 't44', date: '2026-11-21', desc: 'Salon & perawatan', category: 'pakaian', type: 'out', amount: 185000 },
  // Lainnya — Rp 425.000
  { id: 't45', date: '2026-11-07', desc: 'Hadiah ulang tahun tetangga', category: 'lainnya', type: 'out', amount: 250000 },
  { id: 't46', date: '2026-11-25', desc: 'Perbaikan kipas angin', category: 'lainnya', type: 'out', amount: 175000 },
];
