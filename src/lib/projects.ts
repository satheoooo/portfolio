export type Project = {
  id: string
  title: string
  kind: string
  year: string
  outcome: string
  stack: string[]
  accent: string
}

export const projects: Project[] = [
  {
    id: 'kunci-karya',
    title: 'KunciKarya',
    kind: 'Micro-SaaS · Client portal',
    year: '2026',
    outcome: 'Serah terima file HD dengan gembok pembayaran QRIS/VA.',
    stack: ['Laravel Rust', 'React', 'PostgreSQL'],
    accent: '#c8f135',
  },
  {
    id: 'konten-clips',
    title: 'Konten.com Clips',
    kind: 'Short-form video',
    year: '2026',
    outcome: 'Ratusan klip vertikal untuk TikTok, Reels, dan Shorts.',
    stack: ['Premiere', 'CapCut'],
    accent: '#7dd3fc',
  },
  {
    id: 'portfolio',
    title: 'Portofolio Liquid Glass',
    kind: 'Web · Design engineering',
    year: '2026',
    outcome: 'Halaman ini: glass minimalis tanpa mengorbankan keterbacaan.',
    stack: ['React', 'TypeScript', 'Tailwind v4'],
    accent: '#f0abfc',
  },
]
