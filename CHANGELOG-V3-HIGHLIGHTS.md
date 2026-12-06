# PerpusPAC V3 — Highlights & Home Redesign

## Perubahan
- Beranda: Header > sapaan > **PerpusPAC Highlights** > TOP BACA > RILIS TERBARU. Judul "Lagi ramai dibaca" dan "Buku Baru" dihapus.
- Kartu renungan & literasi panjang disembunyikan dari beranda (kode & data lama tetap ada), dipindah ke halaman khusus.
- Carousel 4 slide (auto 6 dtk, swipe, dots, tombol jeda, berhenti saat disentuh / tab tidak aktif).
- 4 halaman penuh: Renungan, Literasi, Rekomendasi, PerpusPAC Update (+ arsip). Tombol Kembali & Back Android memakai history.
- Admin: tab baru **Konten & Highlights** (CRUD, draft/terjadwal/terbit/arsip, preview terang/gelap, editor teks, pilih buku dari katalog).
- File baru: pac-hl-shared.js, highlights.js, highlights.css, admin-highlights.js, firestore-highlights.rules (di folder docs).
- File diubah: index.html (3 baris: link CSS, 2 script, 2 judul dihapus), admin.html (tab + cabang go() + 3 include).
- Tidak diubah: Firebase config, Faithfull AI (endpoint tetap), maskot, bottom nav (5 menu), backend.

## Database (koleksi baru, koleksi lama tidak disentuh)
highlights, devotionals, literacy_articles, book_recommendations, app_updates.
Field umum: title, status (draft|scheduled|published|archived), publishAt (Timestamp), createdAt, updatedAt, by.
Waktu ditampilkan/diinput dalam WIB (Asia/Jakarta).

## Langkah pasang
1. Backup index.html & admin.html lama.
2. Upload ZIP update ke root repo (timpa index.html, admin.html).
3. Firebase Console > Firestore > Rules: tambahkan isi docs/firestore-highlights.rules ke dalam blok documents, lalu Publish.
4. Buka admin > Konten & Highlights, isi konten. Tanpa data, situs memakai konten bawaan (seed).
5. Jika memakai service worker (sw.js), naikkan versi cache agar file baru terambil.

## Batasan yang perlu diketahui
- Jadwal tayang ditegakkan di aplikasi (klien). Dokumen berstatus scheduled/published bisa terbaca lewat API sebelum waktunya; gating ketat server butuh Cloud Functions (paket berbayar), tidak diaktifkan.
- Foto referensi (tangan berdoa, karakter kartun) berhak cipta dan tidak dipakai; banner bawaan memakai ilustrasi SVG orisinal. Unggah foto/ilustrasi milik atau berizin lewat galeri di admin.
- Ayat seed (Mazmur 46:2, 119:105, Yes 41:10, Mat 11:28, TB) agar dicek ulang oleh pengelola sebelum dipakai.
- Gambar dari galeri HP disimpan sebagai WebP (dikecilkan otomatis, maks sekitar 450 KB) langsung di dokumen Firestore, tanpa Firebase Storage berbayar. Gambar editor artikel maks sekitar 150 KB.
- Menyembunyikan slide: edit highlight slot itu, centang "Sembunyikan slide ini".
