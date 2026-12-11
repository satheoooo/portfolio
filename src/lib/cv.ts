export const profile = {
  name: 'Satrio Lehandika Putra',
  short: 'Theoo',
  roles: ['UI/UX Designer', 'Project Manager', 'Front-end Developer'],
  location: 'Tangerang, Banten',
  email: 'satriolehandika@gmail.com',
  phone: '+62 812 1003 4369',
  phoneHref: 'tel:+6281210034369',
  linkedin: 'https://linkedin.com/in/satrio-lehandika-putra-727a70313',
  behance: 'https://www.behance.net/satriolehandika',
  github: 'https://github.com/satheoooo',
  cv: '/SATRIO_LEHANDIKA_PUTRA_CV_2026_NEW.pdf',
  about:
    'Mahasiswa Information Systems and Technology di Cakrawala University dengan pengalaman langsung di persimpangan Product Design (UI/UX), Product Management, dan front-end development. Sudah mengirim produk digital nyata sebagai UI/UX Designer Intern di PT TOG Indonesia dan Project Manager di Satu Cakrawala.',
}

export const education = {
  school: 'Cakrawala University',
  city: 'Jakarta',
  degree: 'Bachelor of Information System and Technology',
  period: '2025 – Sekarang',
  points: [
    'Fokus: Product Management, UI/UX Design, Information Systems, Software Development.',
    'Menganalisis kebutuhan user, merancang produk digital, dan membangun solusi berbasis teknologi lewat 4 proyek akademik dan organisasi.',
    'Aktif di kegiatan organisasi dan pengembangan produk lintas fungsi bersama tim 10+ orang.',
  ],
}

export type Role = {
  company: string
  title: string
  period: string
  points: string[]
  current?: boolean
}

export const experience: Role[] = [
  {
    company: 'PT TOG Indonesia',
    title: 'UI/UX Designer Intern',
    period: 'Mar 2026 – Nov 2026',
    points: [
      'Merancang 20+ wireframe dan mockup high-fidelity untuk pengembangan produk digital.',
      'Melakukan user research dan usability review untuk menemukan kebutuhan dan pain point.',
      'Berkolaborasi dengan Product Manager dan Developer sepanjang siklus fitur.',
      'Membangun dan merawat design system yang dipakai di 15+ komponen UI.',
      'Menyusun user flow dan information architecture untuk memperbaiki pengalaman.',
    ],
  },
  {
    company: 'Satu Cakrawala',
    title: 'Project Manager',
    period: 'Jun 2026 – Agu 2026',
    points: [
      'Memimpin pengembangan produk digital bersama tim lintas fungsi 10+ orang.',
      'Mengelola 3 fitur kunci: Scheduling, Student Success, dan AI Assistant berbasis WhatsApp.',
      'Menyusun roadmap produk, timeline, backlog, dan prioritas fitur.',
      'Requirement gathering dan validasi dengan 5+ stakeholder lintas divisi kampus.',
      'Memfasilitasi 10+ sesi koordinasi untuk menyelaraskan user, tim engineering, dan stakeholder.',
    ],
  },
  {
    company: 'KunciKarya',
    title: 'Product & Front-end (proyek sendiri)',
    period: '2026 – Sekarang',
    current: true,
    points: [
      'Micro-SaaS serah terima file HD dengan gembok pembayaran QRIS/VA.',
      'Desain sistem visual di Figma, lalu implementasi UI dengan React + TypeScript + Tailwind.',
      'Backend Laravel Rust dengan PostgreSQL untuk portal klien dan webhook pembayaran.',
    ],
  },
  {
    company: 'Dibimbing',
    title: 'Desain Grafis Intern',
    period: 'Nov 2025 – Feb 2026',
    points: [
      'Membuat 150+ aset Instagram feed dan story: carousel, infografis, dan iklan.',
      'Memproduksi 10+ desain thumbnail khusus konten YouTube.',
      'Meningkatkan efisiensi alur kerja tim desain sebesar 12%.',
    ],
  },
  {
    company: 'Cakrawala University',
    title: 'Desain Grafis Intern',
    period: 'Nov 2025 – Feb 2026',
    points: [
      'Merancang 50+ aset Instagram feed dan story (carousel dan infografis).',
      'Membuat mockup merchandise untuk kebutuhan departemen marketing.',
      'Meningkatkan efisiensi kerja tim desain sebesar 50%.',
    ],
  },
  {
    company: 'PT Wellen Brother',
    title: 'Desktop Publisher / Print Layouting',
    period: 'Feb 2025 – Mei 2025',
    points: [
      'Menyiapkan 100+ file layout desain pelanggan untuk mesin cetak produksi.',
      'Meningkatkan efisiensi kerja tim desain sebesar 20%.',
      'Berkolaborasi dengan tim admin untuk meningkatkan kepuasan pelanggan.',
    ],
  },
  {
    company: 'PT Indonesia AirAsia',
    title: 'Intern Staff ICT Department',
    period: 'Apr 2023 – Jul 2023',
    points: [
      'Menjalankan 30+ tugas reimaging dan deployment workstation baru maupun perbaikan.',
      'Bekerja dengan staf ICT menyelesaikan masalah teknis lintas departemen.',
    ],
  },
]

export type SkillGroup = { label: string; items: string[] }

export const skills: SkillGroup[] = [
  {
    label: 'Product & Project Management',
    items: ['Product Discovery', 'User Research', 'Requirement Gathering', 'Product Roadmap', 'Stakeholder Management', 'Agile Fundamentals'],
  },
  {
    label: 'UI/UX Design',
    items: ['User Flow', 'Wireframing', 'Prototyping', 'Information Architecture', 'Usability Testing'],
  },
  {
    label: 'Technical',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Basic Python', 'Git & GitHub', 'AI-Assisted Design'],
  },
  {
    label: 'Tools',
    items: ['Figma', 'FigJam', 'Notion', 'Maze', 'Trello', 'Antigravity', 'Microsoft Office', 'Hermes Agent'],
  },
  {
    label: 'Soft Skills',
    items: ['Leadership', 'Communication', 'Teamwork', 'Problem Solving', 'Critical Thinking', 'Time Management'],
  },
  {
    label: 'Bahasa',
    items: ['Indonesia (Native)', 'Inggris (Professional Working Proficiency)'],
  },
]
