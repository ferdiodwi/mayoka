# Foto Copy Mayoka

Landing page berbahasa Indonesia untuk Foto Copy Mayoka di Grujugan, Bondowoso. Halaman menggunakan Next.js App Router, TypeScript, Tailwind Preflight, GSAP, dan Lucide React.

## Menjalankan proyek

```sh
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Untuk produksi, jalankan `npm run build`, lalu `npm start`.

Di lingkungan build yang membatasi port internal untuk worker, gunakan `NEXT_IN_PROCESS=1 npm run build -- --webpack`. Halaman tetap memerlukan server HTTP untuk dijalankan.

## Memperbarui informasi toko

- Edit `src/landing/content/site.ts` untuk mengubah informasi toko, layanan, pertanyaan, dan daftar gambar. Perbarui jawaban FAQ juga jika jam buka atau layanan berubah.
- Biarkan `site.whatsapp` kosong untuk panduan kunjungan toko. Isi dengan nomor resmi dalam format internasional tanpa tanda plus, spasi, atau tanda hubung untuk mengaktifkan tautan WhatsApp.
- Peta memakai pencarian nama dan alamat. Jika tersedia pin resmi, ganti `mapsLink` dengan tautan berbagi dan `mapEmbed` dengan URL dari atribut `src` pada kode sematan Google Maps.
- Ganti ilustrasi sementara di `public/assets/` dengan foto yang boleh dipublikasikan. Perbarui teks alternatif di `photos` dan keterangan ilustrasi di `src/landing/index.tsx` sesuai foto yang digunakan.
- Wordmark sementara ada di `src/landing/components/common.tsx`. Ikon tab ada di `src/app/icon.svg` dan `src/app/favicon.ico`.
- Font lokal beserta lisensinya ada di `public/fonts/`.

## Sebelum publikasi

Cocokkan pin Maps, alamat, jam buka, daftar layanan dan kategori ATK dengan pemilik. Uji menu, dialog, galeri, dan tautan Maps di ponsel serta desktop.
