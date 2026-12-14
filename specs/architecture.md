# Architecture — Portfolio Theoo

## Struktur nyata (setelah pembersihan)
```
src/
  main.tsx                 entry React
  App.tsx                  rute hash: landing vs studi kasus
  index.css                token @theme + seluruh CSS section
  components/              blok UI, satu file satu tanggung jawab
    FloatingNav.tsx        nav pill mengapung
    HeroFrame.tsx          hero + frame FigJam
    CompanyMarquee.tsx     logo perusahaan berjalan
    SelectedWorks.tsx      grid karya + pembuka studi kasus
    DesignSystemLab.tsx    demo palet & spesimen
    ExperienceGrid.tsx     riwayat kerja + pendidikan
    SkillsNotes.tsx        kartu keahlian + catatan
    ContactFrame.tsx       kanal kontak
    DotGrid.tsx            kanvas titik (latar)
    CursorGlow.tsx         sorot kursor (latar)
    Primitives.tsx         SectionHeading, GlassPanel
  pages/
    CaseStudyPage.tsx      renderer studi kasus
  data/
    portfolio.ts           profil, works, experience, skillCards
    journal.ts             isi studi kasus per slug
public/                    gambar, logo, CV PDF
```

## Keputusan
| Topik | Pilihan | Alasan |
|---|---|---|
| Router | hash manual di `App.tsx` | 2 "halaman"; react-router = dependensi tanpa manfaat |
| Styling | Tailwind v4 + CSS section di `index.css` | Token di `@theme`, sisanya CSS biasa |
| Animasi | GSAP + ScrollTrigger | Sudah terbukti; dipakai 4 komponen |
| Data | file TS statis | Tanpa server; tipe ketat; edit = deploy |
| Gambar | `public/` + `<img>` | Tanpa optimisasi build; portofolio kecil |

## Aturan
1. Konten baru → `src/data/`, bukan di dalam komponen.
2. Komponen baru harus diimpor minimal satu tempat pada commit yang sama.
3. Satu file CSS besar diterima sampai > ~1200 baris per section; pecah hanya bila
   satu section melewati itu.
4. Dua definisi `profile` dilarang — satu sumber: `src/data/portfolio.ts`.

## Dihapus (Des 2026)
`components/{Nav,Hero,ProjectGrid,Experience,Reveal,Contact,Glass,FrameLabel,Skills,Lanyard}.tsx`
dan `lib/{cv,projects}.ts`. Semuanya yatim (0 importer) atau duplikat dari
`FloatingNav`/`HeroFrame`/`SelectedWorks`/`ExperienceGrid`/`SkillsNotes`/`ContactFrame`.
`tsc -b` tetap 0 error setelahnya.
