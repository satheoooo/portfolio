# PLAN.md

## Tujuan
Portofolio pribadi (Theoo) untuk **menampilkan project dan pengalaman kerja**, gaya liquid glass Apple dipadu kanvas FigJam. Target: halaman ringan, terbaca, dan siap deploy gratis.

## Stack
| Lapis | Pilihan | Alasan |
|---|---|---|
| Build | Vite 7 | Cepat, output statis |
| UI | React 19 + TypeScript | Komponen kecil, tipe ketat |
| Styling | Tailwind v4 (`@theme` token) | Token brand di CSS |
| Deploy | Cloudflare Pages / Vercel | Gratis, HTTPS otomatis |

## Struktur
```
src/
  App.tsx            rakit halaman + backdrop canvas
  index.css          token @theme, .glass, .sticky, .canvas-grid
  components/
    Nav.tsx          pill nav glass
    Hero.tsx         pitch + metrik
    ProjectGrid.tsx  sticky note pastel per proyek
    Experience.tsx   riwayat kerja + workshop
    Reveal.tsx       motion masuk section
    Contact.tsx      email + WhatsApp
  lib/projects.ts    data proyek (dipakai Experience senada)
```

## Status
- [x] Setup Vite + React + TS + Tailwind v4
- [x] Brand guideline KunciKarya diekstrak dari Figma API (warna, font, radius)
- [x] Glass system + fallback aksesibilitas
- [x] Section: Nav, Hero, Karya, Pengalaman, Tentang, Kontak, Footer
- [x] Motion reveal + `prefers-reduced-motion`
- [x] Sticky note FigJam + dot grid kanvas
- [x] Font stack SF Pro
- [x] `tsc` 0 error, `vite build` sukses
- [ ] Isi CV asli (pengalaman, skill, pendidikan, kontak)
- [ ] Ganti placeholder `hello@example.com` & nomor WA
- [ ] Board FigJam workshop (kalau mau detailnya dipakai)
- [ ] Deploy (Cloudflare Pages / Vercel)
- [ ] Custom domain

## Verifikasi (bukan klaim)
```
npx tsc -p tsconfig.json      # 0 error
npm run build                # dist/ dibuat, CSS ~21 kB, JS ~72 kB gzip
```
Visual: screenshot browser + cek `getComputedStyle` di DOM.

## Langkah berikut
1. Kirim CV → isi data nyata.
2. Pilih target deploy → push `dist/`.
3. Hubungkan domain.
