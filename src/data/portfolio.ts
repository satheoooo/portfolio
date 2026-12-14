export const profile = {
  name: 'Satrio Lehandika Putra',
  email: 'satriolehandika@gmail.com',
  linkedin: 'https://linkedin.com/in/satrio-lehandika-putra-727a70313',
  behance: 'https://www.behance.net/satriolehandika',
  github: 'https://github.com/satheoooo',
  cv: '/SATRIO_LEHANDIKA_PUTRA_CV_2026_NEW.pdf',
}

export const companies = ['TOG Indonesia', 'Satu Cakrawala', 'Seeds Finance', 'Dibimbing', 'Cakrawala University', 'Wellen Print', 'AirAsia']

export interface WorkItem {
  slug?: string
  type: string
  client: string
  title: string
  metric: readonly string[]
  description: string
  footer: string
  preview: 'image' | 'dashboard' | 'assistant' | 'code' | 'posters'
  image?: string
  url?: string
  figmaUrl?: string
}

export const works: readonly WorkItem[] = [
  {
    slug: 'lensahire',
    type: 'UI/UX & Design System',
    client: 'PT TOG Indonesia',
    title: 'LensaHire — Integrated Outsourcing & Job Portal',
    metric: ['3 User Roles · Web & Mobile', 'Design System & Admin Center', '80% Screening Time Target'],
    description: 'End-to-end recruitment & outsourcing ecosystem replacing fragmented manual screening with a unified Company Portal, Admin Control Center, and magenta-based design system.',
    footer: 'METHODS / Research · Design System · Prototyping',
    preview: 'image',
    image: '/projects/lensahire-cover.png',
    url: 'https://lensahire.com/',
    figmaUrl: 'https://www.figma.com/files/team/1635933123338041625/recents-and-sharing/recently-viewed?fuid=1518672842592571905',
  },
  {
    slug: 'satu-cakrawala',
    type: 'Product Management',
    client: 'Satu Cakrawala',
    title: 'Satu Cakrawala — Campus AI Platform',
    metric: ['12-Person Team · 8 Weeks', '4 Microservices Shipped', '100 Active Users'],
    description: 'Product Manager for a campus AI platform: PRD, sprint planning, and delivery of four Cloudflare Workers services (auth, tasks, room booking, student success) plus a WhatsApp assistant, in an eight-week window.',
    footer: 'METHODS / PRD · Agile · Sprint Planning',
    preview: 'image',
    image: '/projects/satu-cakrawala-cover.png',
  },
  {
    slug: 'kunci-karya',
    type: 'Product Design & Engineering',
    client: 'Independent Product',
    title: 'KunciKarya — Payment-Locked Delivery Portal',
    metric: ['13 Screens · Solo Build', 'QRIS + Virtual Account', 'HD Unlocks on Settlement'],
    description: 'A delivery portal for Indonesian creative freelancers: one private link, a watermarked preview with no client account, and HD files that unlock only when the payment gateway confirms settlement.',
    footer: 'STACK / React · Laravel Rust · Neon Postgres · Cloudflare R2 · Midtrans',
    preview: 'image',
    image: '/projects/kk-portal.png',
    url: 'https://kunci-karya.vercel.app/',
    figmaUrl: 'https://www.figma.com/design/6k0LiR5pNJDu29frdynJE7',
  },
  {
    type: 'Front-End Development',
    client: 'Cakrawala University',
    title: 'Academic & Org Digital Solutions',
    metric: ['4 Tech Projects', 'React + TypeScript + Tailwind'],
    description: 'Web applications shaped from user requirements through AI-assisted prototyping and modern front-end architecture.',
    footer: 'TECH STACK / React · TypeScript · Tailwind',
    preview: 'code',
  },
  {
    type: 'Visual Design',
    client: 'Dibimbing & Campus Branding',
    title: 'High-Velocity Visual Archive',
    metric: ['200+ Social Assets', 'Up to 50% Efficiency Boost'],
    description: 'Social campaigns, YouTube thumbnails, and merchandise mockups delivered through a faster visual production workflow.',
    footer: 'CHANNELS / Instagram · YouTube',
    preview: 'posters',
  },
]

export const experience = [
  ['UI/UX Designer Intern', 'PT TOG Indonesia', 'MAR – NOV 2026', '20+ wireframes and high-fidelity mockups, user research, IA, and a 15+ component design system.', 'blue'],
  ['Project Manager', 'Satu Cakrawala', 'JUN – AUG 2026', 'Led a 12-person team shipping a 4-service campus AI platform and a WhatsApp assistant to 100 first-wave users.', 'purple'],
  ['Graphic Design Intern', 'Dibimbing', 'NOV 2025 – FEB 2026', '150+ social assets and 10+ YouTube thumbnails, improving team efficiency by 12%.', 'yellow'],
  ['Graphic Design Intern', 'Cakrawala University', 'NOV 2025 – FEB 2026', '50+ social assets and merchandise mockups, improving team efficiency by 50%.', 'yellow'],
  ['Desktop Publisher / Print Layout', 'PT Wellen Brother', 'FEB – MAY 2025', '100+ production-ready layouts and a 20% improvement in team efficiency.', 'gray'],
  ['ICT Department Intern', 'PT Indonesia AirAsia', 'APR – JUL 2023', '30+ workstation reimaging and deployment tasks plus cross-department ICT support.', 'green'],
] as const

export const skillCards = [
  ['Product & delivery', 'User research · Product discovery\nRoadmaps · Stakeholder management\nRequirement gathering · Agile fundamentals', 'purple'],
  ['UI/UX & systems', 'User flows · Wireframing\nPrototyping · Information architecture\nUsability testing · Figma · FigJam', 'blue'],
  ['Front-end', 'React · TypeScript · Tailwind CSS\nHTML · CSS · JavaScript · Git & GitHub\nAI-assisted design & prototyping', 'green'],
] as const
