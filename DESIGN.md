# DESIGN.md

## Arah
**FigJam canvas × Apple discipline.** Kanvas FigJam memberi rasa *workspace* (dot grid, sticky note pastel, label frame, tipografi mono). Apple memberi rasa *produk jadi* (SF Pro, tracking rapat, glass material, restraint, motion halus).

Aturan campur: **Apple memegang tipografi dan material. FigJam memegang kanvas dan warna.**

## Prinsip
1. Glass hanya untuk *container*, teks tidak pernah menempel langsung di blur.
2. Warna FigJam hanya muncul sebagai sticky note pastel di atas kanvas gelap terkontrol.
3. Satu accent (lime `#c8f135`) untuk aksi utama. Selain itu netral.
4. Motion kecil dan hormat `prefers-reduced-motion`.
5. Keterbacaan menang atas efek. Glass selalu punya fallback.

## Token warna
| Peran | Nilai | Pakai |
|---|---|---|
| Void (background) | `#08080a` | Kanvas halaman |
| Ink | `#f5f5f7` | Teks utama |
| Muted | `#c7c7cc` | Teks sekunder |
| Accent | `#c8f135` | CTA, highlight |
| Glass fill | `rgb(255 255 255 / .09)` → `.03` | Permukaan glass |
| Glass border | `rgb(255 255 255 / .12)` | Hairline edge |
| Sticky kuning | `#fef3c7` | Kartu proyek 1 |
| Sticky biru | `#dbeafe` | Kartu proyek 2 |
| Sticky pink | `#fce7f3` | Kartu proyek 3 |

**Jangan** pakai `--color-base` sebagai nama token: bertabrakan dengan utility `text-base` Tailwind dan membuat teks jadi hitam di atas hitam. Pakai `--color-void`.

## Tipografi
- Sans: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Inter, system-ui, sans-serif`
- Mono (label FigJam): `ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace`
- Tracking negatif untuk semua teks besar (`-0.02em` s/d `-0.035em`).
- Label memakai mono uppercase `10–11px`, tracking positif `0.12–0.16em`.
- Maksimal weight 700. Body normal 400.

## Radius & elevasi
- Glass card: `24px`. Pill: `999px`.
- Sticky note: `6px 6px 14px 6px` (sudut lipatan kanan bawah).
- Elevasi hanya lewat border hairline + shadow lembut. Tidak ada shadow bertumpuk.
- Rotasi sticky `±1deg` memakai `transform: rotate()`, **bukan** properti `rotate`.

## Material glass
```
background: linear-gradient(145deg, rgb(255 255 255 /.09), rgb(255 255 255 /.03) 45%, rgb(255 255 255 /.05));
backdrop-filter: blur(20px) saturate(160%);
border: 1px solid rgb(255 255 255 /.12);
box-shadow: inset 0 1px 0 rgb(255 255 255 /.14), inset 0 -1px 0 rgb(0 0 0 /.35), 0 24px 60px -20px rgb(0 0 0 /.7);
```
Fallback wajib: `@supports not (backdrop-filter)`, `prefers-reduced-transparency`, `prefers-contrast: more`.

## Motion
- Reveal: fade + rise 24px, `700ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, sekali pakai via `IntersectionObserver`.
- Sticky hover: luruskan rotasi + naik 4px.
- Semua dimatikan saat `prefers-reduced-motion: reduce`. Scroll jadi `auto`.

## Aksesibilitas
- Kontras teks body minimal AA (muted `#c7c7cc` di atas `#08080a` ≈ 9:1).
- `focus-visible` outline accent.
- Alt/aria untuk elemen dekoratif (`aria-hidden`).

## Do / Don't
- ✅ Glass untuk panel, sticky untuk konten karya, mono untuk label.
- ✅ Satu accent, satu bayangan, satu radius keluarga per peran.
- ❌ Gradient ramai atau tekstur latar selain dot grid.
- ❌ Sticky pastel untuk teks panjang.
- ❌ Animasi auto-loop yang mengganggu.
