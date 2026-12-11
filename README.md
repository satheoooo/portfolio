# Portfolio · Satrio Lehandika Putra

Portfolio satu halaman React 19 + TypeScript, dibangun dengan Vite 7 dan Tailwind CSS v4. Implementasi mengikuti frame Figma `Satrio Lehandika Putra · Portfolio 2026` (node `2:2`): floating navigation, hero editor-frame, company marquee, four case studies, design-system lab, experience, skills, contact.

## Jalankan lokal

Butuh Node.js 20.19+ atau 22.12+.

```sh
npm install
npm run dev
```

Vite menampilkan URL lokal, biasanya `http://localhost:5173`.

## Build dan preview production

```sh
npm run build
npm run preview
```

Build menghasilkan situs statis di `dist/`. `npm run build` menjalankan pemeriksaan TypeScript (`tsc -b`) sebelum Vite membangun aset.

## Struktur source

```text
src/
  App.tsx                      komposisi halaman dan GSAP scroll reveals
  index.css                    token visual, layout responsif, reduced motion
  data/portfolio.ts            konten portofolio, pengalaman, skills, URL sosial
  components/
    FloatingNav.tsx             navigasi jangkar
    HeroFrame.tsx               hero, foto profil, tombol CV
    CompanyMarquee.tsx          daftar organisasi dengan kontrol pause
    SelectedWorks.tsx           empat kartu studi kasus dan filter kategori
    DesignSystemLab.tsx         eksplorasi state, warna, kurva motion
    ExperienceGrid.tsx          pengalaman dan pendidikan
    SkillsNotes.tsx              kelompok kemampuan dan catatan
    ContactFrame.tsx             email, LinkedIn, Behance, GitHub
    CursorGlow.tsx               efek pointer yang sudah ada
public/
  Foto Satrio Lehandika Putra.svg
  Logo Satrio · Vektor.svg
  SATRIO_LEHANDIKA_PUTRA_CV_2026_NEW.pdf
```

## Konten & aset

Perbarui tautan profil dan isi studi kasus di `src/data/portfolio.ts`. Foto/logo adalah SVG lokal di `public/`; CV lokal tersedia untuk unduhan. Case-study visuals dibuat sebagai preview antarmuka dalam CSS, bukan tangkapan layar produk.

## Aksesibilitas

- Navigasi berbasis tautan jangkar dan filter menggunakan tombol keyboard-native.
- Marquee memiliki tombol pause/play serta berhenti saat `prefers-reduced-motion: reduce`.
- Animasi GSAP hero/reveal dilewati untuk reduced motion.
- Uji responsif di lebar desktop, tablet, dan ponsel sebelum deployment.

## Catatan implementasi

Ukuran Figma 1440px menjadi acuan komposisi desktop; CSS mengubah tata letak pada breakpoint 900px dan 560px. Konten tetap mengalir, tinggi halaman tidak dikunci. Logo organisasi pada Figma direpresentasikan dengan wordmark teks karena aset logo organisasi tidak tersedia di direktori `public/`.
