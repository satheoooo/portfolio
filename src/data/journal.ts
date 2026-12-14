export type StatBlock = { label: string; value: string; text: string; bar?: number }
export type RoleBlock = { badge: string; title: string; text: string }
export type SpecBlock = { label: string; value: string }
export type SwatchBlock = { step: string; hex: string }
export type FigureBlock = { src: string; alt: string; caption?: string }

export type Block =
  | { kind: 'stats'; items: StatBlock[] }
  | { kind: 'roles'; items: RoleBlock[] }
  | { kind: 'palette'; items: SwatchBlock[] }
  | { kind: 'specs'; items: SpecBlock[] }
  | { kind: 'steps'; items: string[] }
  | { kind: 'figures'; items: FigureBlock[]; layout?: 'phones' }
  | { kind: 'impact'; items: StatBlock[] }

export type Chapter = { num: string; title: string; lede: string; blocks?: Block[] }

export type Journal = {
  title: string
  subtitle: string
  meta: string
  role?: string
  cover?: FigureBlock
  chapters: Chapter[]
}

export const journals: Record<string, Journal> = {
  lensahire: {
    title: 'LensaHire: Integrated Outsourcing & Job Portal.',
    subtitle:
      'Satu ekosistem rekrutmen, tiga pengalaman yang terhubung — menyatukan alur Admin Control Center, Company Portal, dan Applicant Hub dalam satu sistem desain yang konsisten.',
    meta: '3 user roles · Web + Mobile · Design system & live product',
    cover: {
      src: '/projects/lensahire-cover.png',
      alt: 'Cover deck LensaHire: Integrated Outsourcing & Job Portal',
      caption: 'Cover deck proyek — tiga peran, satu ekosistem rekrutmen.',
    },
    chapters: [
      {
        num: '01 / THE CHALLENGE',
        title: 'Ketika proses manual menjadi hambatan.',
        lede: 'Data pelamar yang tersebar di banyak kanal dan proses screening yang panjang memperlambat perjalanan perusahaan menuju kandidat yang tepat. PT TOG Indonesia membutuhkan satu pusat kendali terpadu.',
        blocks: [
          {
            kind: 'stats',
            items: [
              { label: 'REKRUTMEN MANUAL', value: '75%', bar: 75, text: 'Keterlambatan proses rekrutmen akibat alur manual yang belum terintegrasi.' },
              { label: 'SCREENING KANDIDAT', value: '60%', bar: 60, text: 'Lamanya waktu screening awal sebelum kandidat masuk tahap interview.' },
              { label: 'OPPORTUNITY', value: '1', text: 'Satu pusat kendali yang menghubungkan tim internal, mitra perusahaan, dan pelamar.' },
            ],
          },
          {
            kind: 'figures',
            items: [
              {
                src: '/projects/lensahire-live-jobs.png',
                alt: 'Daftar lowongan yang direkomendasikan di LensaHire',
                caption: 'Halaman lowongan — kartu pekerjaan dengan lokasi, tipe kerja, dan waktu unggah.',
              },
            ],
          },
        ],
      },
      {
        num: '02 / SOLUTION ARCHITECTURE',
        title: 'Tiga peran. Satu alur rekrutmen.',
        lede: 'Alih-alih memisahkan aplikasi, arsitektur informasi dirancang agar data mengalir mulus antara tim operasional internal, mitra perusahaan, dan pencari kerja.',
        blocks: [
          {
            kind: 'roles',
            items: [
              { badge: 'ROLE 01 · INTERNAL', title: 'Admin Control', text: 'Untuk tim PT TOG Indonesia mengelola mitra, verifikasi perusahaan, lowongan, dan data pelamar.' },
              { badge: 'ROLE 02 · B2B', title: 'Company Portal', text: 'Untuk mitra perusahaan mempublikasikan lowongan, memantau statistik pelamar, dan review kandidat.' },
              { badge: 'ROLE 03 · TALENT', title: 'Applicant Hub', text: 'Untuk pelamar menemukan 10.000+ lowongan terpercaya dan melamar cepat dari desktop maupun mobile.' },
            ],
          },
        ],
      },
      {
        num: '03 / VISUAL FOUNDATION',
        title: 'Konsistensi dari fondasi hingga interaksi.',
        lede: 'Identitas visual dibangun dengan palet Magenta yang tegas, tipografi Poppins yang bersih di desktop maupun mobile, ritme spacing 4/8px, serta state komponen yang terstandarisasi.',
        blocks: [
          {
            kind: 'palette',
            items: [
              { step: '50', hex: '#FAE6EE' },
              { step: '100', hex: '#F3C2D7' },
              { step: '200', hex: '#E991B8' },
              { step: '500', hex: '#CC0059' },
              { step: '600', hex: '#AD004C' },
              { step: '700', hex: '#91003F' },
            ],
          },
          {
            kind: 'specs',
            items: [
              { label: 'TYPOGRAPHY', value: 'Poppins · Regular / SemiBold / Bold' },
              { label: 'GRID SYSTEM', value: '12 Columns · 32px Gutter · 4/8px Rhythm' },
              { label: 'STATES', value: 'Default · Hover · Disabled · Input Validation' },
            ],
          },
        ],
      },
      {
        num: '04 / KEY PRODUCT FLOWS',
        title: 'Data kompleks disederhanakan & onboarding tanpa friksi.',
        lede: 'Admin Control Center menyatukan pencarian terpusat dan navigasi berbasis peran, sementara alur perusahaan diringkas menjadi tiga langkah jelas.',
        blocks: [
          { kind: 'steps', items: ['Masuk Sesuai Peran', 'Lengkapi Profil Mitra', 'Posting & Kelola Lowongan'] },
          {
            kind: 'figures',
            items: [
              {
                src: '/projects/lensahire-live-company.png',
                alt: 'Halaman masuk sebagai perusahaan di LensaHire',
                caption: 'Masuk sebagai perusahaan — pintu masuk Company Portal.',
              },
              {
                src: '/projects/lensahire-live-login.png',
                alt: 'Halaman masuk pelamar di LensaHire',
                caption: 'Masuk untuk pelamar — email, kata sandi, dan Google SSO.',
              },
            ],
          },
        ],
      },
      {
        num: '05 / PROJECTED IMPACT & METRICS',
        title: 'Dirancang untuk dampak yang lebih besar.',
        lede: 'Target efisiensi, ketepatan rekomendasi, dan skala pengelolaan data pelamar yang menjadi acuan perancangan ekosistem LensaHire untuk PT TOG Indonesia.',
        blocks: [
          {
            kind: 'impact',
            items: [
              { label: 'Waktu Screening Dihemat', value: '80%', bar: 80, text: 'Target penghematan waktu proses manual sehingga tim rekrutmen fokus pada keputusan kandidat.' },
              { label: 'Akurasi Rekomendasi Kandidat', value: '95%', bar: 95, text: 'Target ketepatan pencocokan kandidat berbasis kriteria terstruktur.' },
              { label: 'Data Pelamar Aktif', value: '5.000+', text: 'Skala pengelolaan data pelamar aktif dalam satu pusat kendali terpadu.' },
            ],
          },
        ],
      },
    ],
  },
  'satu-cakrawala': {
    title: 'Kampus AI: satu platform untuk seluruh siklus mahasiswa.',
    subtitle:
      'Sebagai Project Manager saya memimpin 12 orang membangun ekosistem kampus berbasis AI di atas Cloudflare Workers — empat layanan mandiri (auth, tugas, booking ruang, student success) yang berbagi satu identitas, satu scope akses, dan satu bahasa desain — dalam delapan minggu dan satu PRD yang tidak pernah berubah arah.',
    meta: '12 person team · 8 weeks · 4 microservices · 100 active users',
    role: 'Project Manager',
    cover: {
      src: '/projects/satu-cakrawala-cover.png',
      alt: 'Cover proyek Satu Cakrawala: peta empat layanan Cloudflare Workers di balik satu gateway, dengan kanal WhatsApp AI di sisi mahasiswa.',
      caption: 'Arsitektur rilis pertama — satu gateway, empat Worker mandiri, satu kanal percakapan untuk mahasiswa.',
    },
    chapters: [
      {
        num: '01 / THE BRIEF',
        title: 'Delapan minggu, dua belas orang, satu PRD.',
        lede: 'Satu Cakrawala datang dengan masalah operasional yang khas kampus: jadwal kuliah, peminjaman ruang, progres akademik, dan tugas mahasiswa hidup di kanal berbeda. Sebagai Project Manager saya menulis PRD sebagai satu-satunya sumber kebenaran — ruang lingkup, persona, non-goals, dan definisi selesai — lalu memecahnya menjadi backlog yang bisa dieksekusi tim lintas fungsi berisi 12 orang: 5 engineer, 3 desainer, 2 QA, 1 data, dan 1 product owner akademik.',
        blocks: [
          {
            kind: 'stats',
            items: [
              { label: 'TIM LINTAS FUNGSI', value: '12', text: 'Lima engineer, tiga desainer, dua QA, satu data, satu product owner akademik — semuanya remote dan paruh waktu.' },
              { label: 'TIMEFRAME', value: '8', bar: 100, text: 'Minggu dari kickoff sampai rilis terbatas ke 100 pengguna pertama, termasuk dua minggu hardening.' },
              { label: 'PENGGUNA AKTIF', value: '100', text: 'Mahasiswa dan staf yang memakai platform di gelombang pertama, dengan onboarding bertahap per fakultas.' },
            ],
          },
        ],
      },
      {
        num: '02 / PRODUCT REQUIREMENTS',
        title: 'PRD menentukan apa yang tidak dikerjakan.',
        lede: 'Kesalahan umum proyek kampus adalah mencoba membangun semuanya. PRD saya membatasi rilis pertama ke empat job story yang paling sering muncul di wawancara: login sekali untuk semua layanan, kelola tugas harian, pesan ruang tanpa bentrok jadwal, dan lacak milestone akademik. Fitur di luar empat itu masuk ke backlog "Next" dan eksplisit bukan bagian dari definisi selesai.',
        blocks: [
          {
            kind: 'roles',
            items: [
              { badge: 'EPIC 01 · IDENTITY', title: 'Satu akun, semua layanan', text: 'Registrasi, login, sesi 7 hari, dan scope per layanan sehingga satu akun mahasiswa hanya membuka fitur yang menjadi haknya.' },
              { badge: 'EPIC 02 · DAILY WORK', title: 'Tugas & daftar kerja', text: 'List dan task CRUD dengan kepemilikan per pengguna — kebutuhan paling sering disebut di wawancara mahasiswa.' },
              { badge: 'EPIC 03 · FACILITIES', title: 'Booking ruang tanpa bentrok', text: 'Deteksi konflik jadwal di sisi server, bukan di UI, sehingga dua pemesanan bersamaan tidak bisa lolos.' },
              { badge: 'EPIC 04 · PROGRESS', title: 'Milestone akademik', text: 'Staf membuat milestone, mahasiswa memperbarui progresnya — satu sumber data untuk pembimbing akademik.' },
            ],
          },
          {
            kind: 'specs',
            items: [
              { label: 'NON-GOALS', value: 'Nilai akademik, pembayaran, integrasi SIAKAD' },
              { label: 'DEFINITION OF DONE', value: 'Test lulus, contract API tetap, scope ditegakkan' },
              { label: 'ACCEPTANCE', value: 'Empat job story bisa diselesaikan tanpa bantuan admin' },
            ],
          },
        ],
      },
      {
        num: '03 / ARCHITECTURE DECISION',
        title: 'Microservices karena timnya, bukan karena trennya.',
        lede: 'Keputusan arsitektur pertama saya ambil di minggu satu: empat Worker terpisah dengan database D1 masing-masing, frontend sebagai API gateway. Alasannya bukan skalabilitas — jumlah pengguna masih 100 — tetapi kepemilikan. Dengan batas layanan yang jelas, dua belas orang bisa bekerja paralel tanpa saling menunggu migrasi database, dan setiap tim bisa men-deploy sendiri tanpa menyentuh kode tim lain.',
        blocks: [
          {
            kind: 'specs',
            items: [
              { label: 'RUNTIME', value: 'Cloudflare Workers · Hono · satu D1 per layanan' },
              { label: 'FRONTEND', value: 'React 19 · Tanstack Router & Query · Tailwind v4' },
              { label: 'KONTRAK API', value: 'Envelope { success, data, error, code } di semua endpoint' },
            ],
          },
          {
            kind: 'steps',
            items: [
              'Integration lebih dulu — layanan lain bergantung pada validasi token',
              'Domain layanan menyusul paralel setelah kontrak auth dibekukan',
              'Frontend gateway terakhir, saat semua kontrak stabil',
            ],
          },
        ],
      },
      {
        num: '04 / AGILE DELIVERY',
        title: 'Empat sprint, satu demo setiap dua minggu.',
        lede: 'Proyek berjalan dalam empat sprint dua mingguan dengan ritual yang saya jaga ketat: refinement di hari kedua, demo di hari terakhir, dan retro yang selalu menghasilkan maksimal dua perbaikan proses. Board hanya punya lima kolom dan WIP limit tiga per orang. Setiap sprint punya satu tujuan yang bisa didemokan, bukan daftar tugas.',
        blocks: [
          {
            kind: 'impact',
            items: [
              { label: 'Sprint 1–2 · Fondasi', value: 'S1', text: 'Auth, sesi, scope, dan design system dasar. Demo: login sekali lalu berpindah antar layanan tanpa login ulang.' },
              { label: 'Sprint 3 · Fitur', value: 'S3', text: 'Tugas, booking ruang dengan deteksi konflik, dan milestone. Demo: alur mahasiswa penuh dari login sampai progres akademik tersimpan.' },
              { label: 'Sprint 4 · Hardening', value: 'S4', text: 'Uji beban ringan, audit scope, perbaikan aksesibilitas, dan rilis ke 100 pengguna pertama.' },
            ],
          },
        ],
      },
      {
        num: '05 / WHAT SHIPPED',
        title: 'Yang benar-benar berjalan di akhir minggu kedelapan.',
        lede: 'Empat layanan aktif dengan database terpisah, satu gateway frontend, dan 100 pengguna pertama yang onboarding tanpa pendampingan manual. Semua endpoint mengembalikan envelope yang sama, semua layanan memvalidasi token lewat satu integration service, dan seluruh scope akses dikelola admin dari satu halaman. Kanal yang paling sering dipakai mahasiswa ternyata bukan dashboard — tetapi WhatsApp.',
        blocks: [
          {
            kind: 'figures',
            layout: 'phones',
            items: [
              {
                src: '/projects/satu-cakrawala-wa-task.jpg',
                alt: 'Percakapan WhatsApp dengan asisten AI kampus: mahasiswa menanyakan tugas hari ini lalu meminta pengingat 15 menit.',
                caption: 'Uji 01 — membuat pengingat dari kalimat sehari-hari, tanpa form.',
              },
              {
                src: '/projects/satu-cakrawala-wa-akademik.jpg',
                alt: 'Asisten AI menjawab pertanyaan struktur blok A dan blok B beserta jadwal UTS dan UAS, dengan sitasi dokumen panduan akademik.',
                caption: 'Uji 02 — setiap jawaban akademik disertai sitasi dokumen sumber.',
              },
              {
                src: '/projects/satu-cakrawala-wa-sejarah.jpg',
                alt: 'Asisten AI menceritakan sejarah kampus dan menyebutkan lokasi kampus berdasarkan dokumen panduan akademik.',
                caption: 'Uji 03 — pertanyaan bebas dijawab dari knowledge base yang sama.',
              },
            ],
          },
          {
            kind: 'stats',
            items: [
              { label: 'LAYANAN AKTIF', value: '4', text: 'Integration, todo, room management, dan student success — masing-masing punya pipeline deploy sendiri.' },
              { label: 'PENGGUNA GELOMBANG PERTAMA', value: '100', text: 'Mahasiswa dan staf kampus, onboarding bertahap per fakultas selama satu minggu.' },
              { label: 'WAKTU PENGIRIMAN', value: '8 mgg', bar: 100, text: 'Minggu dari kickoff sampai rilis, tanpa perpanjangan timeline dan tanpa pemotongan scope yang dijanjikan.' },
            ],
          },
        ],
      },
    ],
  },
}
