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
  mockupUrl?: string
  url?: string
  figmaUrl?: string
}

export const brandGallerySlug = 'dibimbing'

export const works: readonly WorkItem[] = [
  {
    slug: 'lensahire',
    type: 'UI/UX & Design System',
    client: 'PT TOG Indonesia',
    title: 'LensaHire',
    metric: ['3 user roles', 'Web & mobile', 'Goal of 80% less screening time'],
    description: 'Recruiters had to piece together applications from several channels. I designed a shared hiring workflow so teams could review candidates in one place.',
    footer: 'User research · Prototyping · Design system',
    preview: 'image',
    image: '/projects/lensahire-cover.png',
    url: 'https://lensahire.com/',
    figmaUrl: 'https://www.figma.com/design/J9rEHj8WSqmpnBRsLOrHXT/Lens-a-hire?node-id=0-1&t=Yv9nzyCbSXviEr98-1',
  },
  {
    slug: 'satu-cakrawala',
    type: 'Product Management',
    client: 'Satu Cakrawala',
    title: 'Satu Cakrawala',
    metric: ['Team of 12', '8 weeks', '100 active users'],
    description: 'I led the team that brought campus services into one student account. Students could book rooms online and ask a WhatsApp assistant about assignments and academic policies.',
    footer: 'Product requirements · Sprint planning',
    preview: 'image',
    image: '/projects/satu-cakrawala-cover.png',
  },
  {
    slug: 'kunci-karya',
    type: 'Frontend Development',
    client: 'University Project',
    title: 'KunciKarya',
    metric: ['SaaS prototype', 'React', 'TypeScript'],
    description: 'I built a client portal prototype for creative professionals in Indonesia. They can share a watermarked preview and release the original files after the client pays.',
    footer: 'Frontend prototype · Simulated payments',
    preview: 'image',
    image: '/projects/kuncikarya-cover.webp',
    mockupUrl: 'https://kunci-karya.vercel.app/',
    figmaUrl: 'https://www.figma.com/design/6k0LiR5pNJDu29frdynJE7',
  },
  {
    slug: brandGallerySlug,
    type: 'Brand Design & Social Media',
    client: 'Dibimbing',
    title: 'Brand Design & Social Media',
    metric: ['47 feed designs', '3 formats'],
    description: 'A selection of class announcements, editorial covers and podcast thumbnails designed for Dibimbing.',
    footer: 'Feeds · Stories · Thumbnails',
    preview: 'image',
    image: '/logos/dibimbing.webp',
  },
]

export const experience = [
  ['UI/UX Designer Intern', 'PT TOG Indonesia', 'MAR – NOV 2026', '100+ pages of wireframes and high-fidelity mockups, user research, IA, and a 15+ component design system.', 'blue'],
  ['Project Manager', 'Satu Cakrawala', 'JUN – AUG 2026', 'Led a 12-person team shipping a 4-service campus AI platform and a WhatsApp assistant to 100 first-wave users.', 'purple'],
  ['UI/UX Designer Intern', 'Seeds Finance', 'APR – MAY 2026', 'Designed 30+ mobile screens in Figma using Auto Layout and reusable components for visual consistency.', 'blue'],
  ['Graphic Design Intern', 'Dibimbing', 'NOV 2025 – FEB 2026', '150+ social assets and 10+ YouTube thumbnails, improving team efficiency by 12%.', 'yellow'],
  ['Graphic Design Intern', 'Cakrawala University', 'NOV 2025 – FEB 2026', '50+ social assets and merchandise mockups, improving team efficiency by 50%.', 'yellow'],
  ['Desktop Publisher / Print Layout', 'PT Wellen Brother', 'FEB – MAY 2025', '100+ production-ready layouts and a 20% improvement in team efficiency.', 'gray'],
  ['ICT Department Intern', 'PT Indonesia AirAsia', 'APR – JUL 2023', '30+ workstation reimaging and deployment tasks plus cross-department ICT support.', 'green'],
] as const

export interface SkillBook {
  title: string
  color: 'purple' | 'blue' | 'green'
  description: string
  skills: string[]
  softSkills?: string[]
  tools: string[]
}

export const skillBooks: SkillBook[] = [
  {
    title: 'Product & Delivery',
    color: 'purple',
    description: 'I turn research into a plan the team can follow. At Satu Cakrawala, I broke down four campus services into a backlog for a team of 12.',
    skills: ['User research', 'Product discovery', 'Roadmaps', 'Requirement gathering', 'Agile fundamentals'],
    softSkills: ['Stakeholder management'],
    tools: ['Trello', 'Jira', 'Google Workspace'],
  },
  {
    title: 'UI/UX & Systems',
    color: 'blue',
    description: 'I map how people move through a product, then test the flow with prototypes. At Seeds Finance, I used reusable components to keep 30+ mobile screens consistent.',
    skills: ['User flows', 'Wireframing', 'Prototyping', 'Information architecture', 'Usability testing'],
    tools: ['Figma', 'FigJam', 'Notion', 'Framer', 'Maze'],
  },
  {
    title: 'Front-end',
    color: 'green',
    description: 'I build interactive prototypes to test how a design works in the browser. For KunciKarya, I built a client portal that takes a photo from preview to download.',
    skills: [
      'Responsive layouts',
      'Reusable React components',
      'UI state management',
      'Animations & microinteractions',
      'AI-assisted design & prototyping',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'],
  },
]
