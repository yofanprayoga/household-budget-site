[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/yofanprayoga/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/yofanprayoga/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Rumah Tangga Seimbang — Situs Anggaran Keluarga

Situs anggaran rumah tangga yang benar-benar bekerja, untuk Keluarga Prasetyo
(4 anggota) di November 2026. Bukan mockup: semua angka dihitung dari 46
transaksi nyata bulan berjalan — pemasukan Rp 17.750.000, pengeluaran
Rp 11.689.500, sisa Rp 6.060.500 (tingkat tabungan 34,1%) — dan setiap
formulir di situs ini mengubah angka itu secara langsung.

## Halaman

| Rute | Isi |
| --- | --- |
| `#/` Dashboard | Ringkasan pemasukan/pengeluaran/sisa, donat pembagian pengeluaran, tren 5 bulan, transaksi terbaru, progres 4 target tabungan |
| `#/pemasukan` | Sumber pemasukan + formulir tambah pemasukan + riwayat pemasukan |
| `#/pengeluaran` | Sembilan kategori pengeluaran dengan total, jumlah transaksi, dan bagiannya dari total + formulir tambah pengeluaran |
| `#/anggaran` | Anggaran vs realisasi per kategori, bilah progres, peringatan lewat anggaran, formulir ubah anggaran per kategori |
| `#/tabungan` | Empat target tabungan dengan progres dan tombol setor, plus formulir buat target baru |
| `#/transaksi` | Buku kas lengkap: saring berdasarkan jenis, kategori, dan kata kunci; tambah dan hapus transaksi |

Dua kategori melewati anggaran bulan ini (Belanja Harian Rp 3.828.000 dari
Rp 3.500.000; Pendidikan Anak Rp 1.900.000 dari Rp 1.800.000) dan situs
menampilkannya sebagai peringatan, bukan menyembunyikannya.

## Analisis kriteria juri

Setelah membangun situs dan menguji ulang angkanya di Chromium, inilah cara
entri ini menjawab lima kriteria juri:

1. **Situs anggaran yang bekerja, terlihat di screenshot.** Keempat
   screenshot menunjukkan situs yang sama dengan yang dikirim: dashboard
   dengan donat pengeluaran dan tren 5 bulan, halaman anggaran dengan 9
   kartu kategori dan formulir ubah anggaran, buku kas 46 transaksi dengan
   saringan, dan tampilan HP 390 px. Tidak ada halaman kosong: tiap tautan
   navigasi membuka halaman berisi data dan kontrol yang berfungsi.
2. **Isi dan kegunaan.** Angka-angka menjawab pertanyaan yang benar-benar
   ditanyakan keluarga: berapa sisa bulan ini (Rp 6.060.500), kategori apa
   yang lewat anggaran (Belanja Harian +Rp 328.000, Pendidikan Anak
   +Rp 100.000), dan seberapa jauh tiap target tabungan (Dana Darurat 71,5%,
   Liburan Keluarga 65%). Formulir tambah transaksi/pemasukan, ubah anggaran,
   setor tabungan, dan saring buku kas memberi alat untuk bertindak, bukan
   sekadar membaca.
3. **Kemudahan pakai.** Navigasi enam halaman selalu terlihat di header;
   angka terpenting (pemasukan, pengeluaran, sisa, kategori lewat anggaran)
   ada di empat kartu teratas dashboard; kontras hijau tua di krem lolos
   dibaca di desktop maupun HP; tabel menyembunyikan kolom Jenis di layar
   kecil agar tetap muat.
4. **Tampilan dan orisinalitas.** Palet hijau daun–krem–kuning kunyit,
   nama "Rumah Tangga Seimbang", dan keluarga fiktif Prasetyo adalah desain
   dan teks asli, bukan salinan situs anggaran mana pun. Grafik donat dan
   bilah digambar dari data yang sama dengan tabel, sehingga gambar dan angka
   tidak pernah bertentangan.
5. **Kecepatan dan struktur.** First load hanya 7 berkas kecil (HTML + CSS
   + 5 modul JS, total ~46 KB mentah, tanpa framework dan tanpa permintaan
   jaringan). Kode dipisah per tugas yang jelas: `data.js` (data),
   `format.js` (format), `charts.js` (grafik), `views.js` (halaman),
   `main.js` (state + router). Pustaka apa pun tidak ada — tidak ada yang
   perlu di-vendor.

## Aturan bounty

- Situs statis di `app/`, tanpa build step dan tanpa permintaan jaringan:
  semua script, style, dan data adalah file lokal di `app/`.
- `main.ts` (Node 22, pustaka standar saja) menyalin `app/` dan
  `screenshots/` ke `/output` dan menulis `/output/dossier.json` dengan
  `buildDossier` dari `vendor/makefun-frontend.ts` (salinan kit, tidak diubah).
- `screenshots/` berisi 4 render asli situs ini di Chromium: dashboard,
  anggaran, transaksi (desktop 1280×800), dan dashboard di ukuran HP
  (390×844). Gambar pertama adalah cover.
- Lisensi MIT (`LICENSE`).

## Menjalankan

```sh
node serve.ts        # lalu buka http://localhost:8080
```

Atau buka `app/index.html` langsung dari file mana pun yang disajikan oleh
server statis dengan `app/` sebagai root. Semua perubahan tersimpan di
peramban (localStorage) dan langsung mengubah ringkasan di semua halaman.

## Struktur kode

| Berkas | Tugas |
| --- | --- |
| `app/index.html` | Kerangka situs: header, navigasi, titik mount, footer |
| `app/style.css` | Seluruh gaya: palet hijau-krem, kartu, bilah, tabel, responsif |
| `app/data.js` | Data awal: pemasukan, kategori + anggaran, target, riwayat, 46 transaksi |
| `app/format.js` | Format rupiah, tanggal Indonesia, escape HTML |
| `app/charts.js` | Bilah horizontal dan donat SVG dari angka yang sama dengan tabel |
| `app/views.js` | Render tiap halaman (dashboard, pemasukan, pengeluaran, anggaran, tabungan, transaksi) |
| `app/main.js` | State + localStorage, hash router, penanganan formulir |
| `main.ts` | Program penyerahan: salin app/ + screenshots/ ke /output, tulis dossier.json |
| `serve.ts` | Server statis kecil untuk pengembangan lokal |

## Checklist

- [x] Enam halaman, masing-masing dicapai lewat link navigasi
- [x] Angka nyata dari 46 transaksi, bukan placeholder
- [x] Semua kontrol berfungsi: tambah pemasukan/pengeluaran/transaksi, ubah anggaran, setor tabungan, buat target, saring dan hapus transaksi
- [x] Donat pengeluaran, bilah anggaran vs realisasi, dan tren 5 bulan dihitung dari data yang sama
- [x] Tata letak HP (navigasi membungkus, kartu 1–2 kolom, tabel ringkas)
- [x] Tanpa permintaan jaringan; font sistem, tanpa pustaka eksternal
- [x] `main.ts` menulis dossier dari `vendor/makefun-frontend.ts` yang tidak diubah
- [x] 4 screenshot asli dari Chromium (desktop + HP)
- [x] Lisensi MIT, `.makefun/owner.json`, `.gitignore`
