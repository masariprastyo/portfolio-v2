# Portofolio Masari Pras Tyo

Website portofolio IT Business Analyst, dalam bahasa Indonesia dan Inggris. Dibuat dengan [Astro](https://astro.build).

## Menjalankan di komputer

```sh
npm install
npm run dev
```

## Menambah proyek

Buat dua file dengan nama yang sama:

- `src/content/projects/id/nama-proyek.md`
- `src/content/projects/en/nama-proyek.md`

```md
---
title: Nama proyek
summary: Satu kalimat tentang proyek ini.
order: 5
role: IT Business Analyst
period: 2025 – sekarang
systems: ["Nama sistem"]
steps: [2, 3, 6]
---

## Konteks

## Yang saya kerjakan

## Hasil
```

`steps` adalah langkah yang Anda kerjakan: 1 kebutuhan muncul, 2 gali kebutuhan, 3 BRD dan FSD, 4 alur dan wireframe, 5 pengembangan, 6 SIT dan UAT, 7 cek kesiapan, 8 go-live.

Repo ini publik. Jangan masukkan dokumen internal, screenshot sistem, atau data pelanggan.

## Mengubah isi lain

- Teks halaman utama, karier, dan kontak: `src/data/site.ts`
- Peta terminal dan daftar semua proyek: `src/data/projects.ts`
- Diagram alur kerja: `src/data/flow.ts`
- Warna dan tampilan: `src/styles/global.css`

## Publikasi

Setiap push ke `main` dipublikasikan ke GitHub Pages lewat `.github/workflows/deploy.yml`. Di Settings > Pages, Source harus diatur ke "GitHub Actions".
