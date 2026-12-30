# Portofolio Masari Pras Tyo

Website portofolio IT Business Analyst, dalam bahasa Indonesia dan Inggris. Dibuat dengan [Astro](https://astro.build).

## Menjalankan di komputer

```sh
npm install
npm run dev
```

## Menambah proyek

Tambahkan satu baris di `src/data/projects.ts`. Peta, daftar, dan jumlah proyek ikut berubah. Kelompoknya (`kind`):

- `tos`: implementasi Nusantara TOS, ditulis sebagai tos('Nama terminal', 'tahun-bulan go-live', 'Lokasi peta')
- `support`: aplikasi pendukung operasional
- `cr`: change request

Penjelasan tiap kelompok ada di `src/content/projects/id/` dan `src/content/projects/en/`.

`steps` adalah langkah yang Anda kerjakan: 1 kebutuhan muncul, 2 gali kebutuhan, 3 BRD dan FSD, 4 alur dan wireframe, 5 pengembangan, 6 SIT dan UAT, 7 cek kesiapan, 8 go-live.

Repo ini publik. Jangan masukkan dokumen internal, screenshot sistem, atau data pelanggan.

## Mengubah isi lain

- Teks halaman utama, karier, dan kontak: `src/data/site.ts`
- Diagram alur kerja: `src/data/flow.ts`
- Warna dan tampilan: `src/styles/global.css`

## Publikasi

Setiap push ke `main` dipublikasikan ke GitHub Pages lewat `.github/workflows/deploy.yml`. Di Settings > Pages, Source harus diatur ke "GitHub Actions".
