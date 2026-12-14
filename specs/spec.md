# Spec — Portfolio Theoo

Sumber kebenaran untuk **apa** yang dibangun. Desain visual: `../DESIGN.md`. Riwayat: `../PLAN.md`.

## 1. Tujuan
Satu halaman publik yang membuat recruiter / hiring manager bisa menilai Satrio
(UI/UX, Product Management, Front-end) dalam < 60 detik, lalu membuka studi kasus
untuk bukti mendalam.

## 2. Audiens
| Prioritas | Siapa | Yang dicari |
|---|---|---|
| 1 | Recruiter / HR | Peran, tahun, perusahaan, CV PDF |
| 2 | Hiring manager produk/desain | Bukti proses: riset, design system, metrik |
| 3 | Klien freelance | Kontak langsung + contoh hasil |

## 3. Kebutuhan (fungsional)
- R1 — Hero memperkenalkan peran, lokasi, dan satu CTA (CV + kontak).
- R2 — Marquee menampilkan perusahaan yang pernah digarap.
- R3 — Selected Works: kartu per proyek; proyek dengan `slug` membuka studi kasus.
- R4 — Studi kasus: judul, metrik, narasi per bab, gambar, tautan Live/Figma.
- R5 — Experience: riwayat kerja + pendidikan, urut terbaru.
- R6 — Skills: tiga kartu kompetensi + catatan cara kerja.
- R7 — Contact: email, LinkedIn, Behance, GitHub, CV.
- R8 — Data diambil dari `src/data/*` saja; komponen tidak menyimpan konten.

## 4. Non-goals (jangan dikerjakan tanpa alasan baru)
- CMS / backend / database.
- Blog, autentikasi, i18n toggle (copy English di studi kasus bersifat tetap).
- Pemisahan halaman jadi banyak route nyata — cukup hash `#case-study/<slug>`.
- Animasi yang mengorbankan `prefers-reduced-motion`.

## 5. Kriteria terima
1. `npx tsc -b` → 0 error.
2. `npm run build` → sukses, `dist/` terisi.
3. Setiap tautan nav (`#karya`, `#pengalaman`, `#keahlian`, kontak) mencapai section.
4. Studi kasus dapat dibuka **dan** ditutup tanpa halaman putih.
5. Tidak ada file sumber yang tidak diimpor (dead code = 0).
6. Halaman terbaca pada 360 px, 768 px, 1440 px.

## 6. Status
Lihat checkbox di `../PLAN.md`. Spec ini hanya berubah kalau kebutuhan berubah.
