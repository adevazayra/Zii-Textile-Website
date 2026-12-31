# Zii Textile — High-Fidelity Prototype (versi revisi)

Prototype interaktif untuk demo final project. Semua data adalah contoh dan disimpan di browser (localStorage). Tidak ada server, database, OCR, AI, atau bank sungguhan — semua proses AI/OCR adalah simulasi berbasis aturan.

## Cara membuka
Buka `zii-textile-standalone.html` di browser (Chrome/Edge/Firefox).

Akun demo:
- Owner: owner@ziitextile.id / owner123
- Manager: manager@ziitextile.id / manager123

Ikon roda gigi di kanan atas = pengaturan demo (simulasi gagal simpan / OCR gagal / AI gagal, dan Reset data demo).

## Struktur
- `src/types.ts` — 23 tabel sesuai ERD & Data Dictionary revisi (nama atribut apa adanya)
- `src/data/seed.ts` — data contoh yang saling terhubung
- `src/actions.ts` — aturan bisnis per use case (UC-01 s.d. UC-14)
- `src/lib/ai.ts` — simulasi Fraud Detection, rekomendasi restock, OCR + Product Matching, analisis pengeluaran, insight
- `src/pages/*` — 15 halaman sesuai sitemap
- `tests/e2e.py` — 142 skenario uji end-to-end (Playwright)

## Build ulang
Butuh esbuild + tailwindcss v4 (lihat path di `build.mjs`): `node build.mjs` → `dist/`.

## Revisi UI (10 Des 2026)
- Halaman login: kartu penjelasan role diganti ilustrasi kain tanpa teks; kalimat "data contoh" dihapus.
- Kalimat di bawah judul halaman: satu kalimat pendek tanpa nama teknologi.
- Penjelasan umum (FYI) dihapus; catatan sebelum aksi tampil tebal + merah (komponen `Note`).
- Sidebar hanya menampilkan jumlah toko aktif; label "Simulasi AI" menjadi "AI".
- Alur, aturan bisnis, data, dan hak akses tidak berubah.

## Revisi 4: Stock Opname tanpa AI (31 Des 2026)
- UC-09 menjadi "Melakukan Stock Opname dan Evaluasi Selisih Stok". Metode: Historical Analysis dan Rule-Based Detection, tanpa AI.
- Toleransi, kategori, dan catatan AI dihapus. Setiap selisih wajib diisi penyebab dan keterangan, lalu diajukan ke Owner.
- Stok dikoreksi sebesar selisihnya setelah Owner memilih Setujui Koreksi. Pilihan lainnya Minta Pemeriksaan Ulang.
- Hitung ulang kain yang selisihnya masih terbuka memperbarui data yang sama, tidak membuat data baru.
- Tanda "Selisih sedang ditinjau" di Tambah Pesanan dan Input Hitung Fisik.
- Stock_Check: hapus toleransi, catatanAI; tambah penyebabSelisih, keteranganManager, decidedBy, catatanReview, tanggalReview.
- Laporan Stok: total selisih opname dihitung tanpa tanda plus-minus.
- Toko Cabang Ciledug menjadi Toko Cabang Cipadu.
- `settings.selisihSebelumnya` hanya kontrol prototype untuk teks alert, bukan kolom ERD.
