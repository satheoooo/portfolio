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
  theme?: { accent: string; accentDeep: string; green: string; greenSoft: string }
  cover?: FigureBlock
  chapters: Chapter[]
}

export const journals: Record<string, Journal> = {
  lensahire: {
    title: 'LensaHire: Integrated Outsourcing & Job Portal.',
    subtitle:
      'One recruitment ecosystem, three connected experiences — unifying the Admin Control Center, Company Portal, and Applicant Hub inside a single design system.',
    meta: '3 user roles · Web + Mobile · Design system & live product',
    cover: {
      src: '/projects/lensahire-cover.png',
      alt: 'LensaHire deck cover: Integrated Outsourcing & Job Portal',
      caption: 'Project deck cover — three roles, one recruitment ecosystem.',
    },
    chapters: [
      {
        num: '01 / THE CHALLENGE',
        title: 'When a manual process becomes the bottleneck.',
        lede: 'Applicant data spread across too many channels and a long screening process slowed every company down on the way to the right candidate. PT TOG Indonesia needed a single integrated control center.',
        blocks: [
          {
            kind: 'stats',
            items: [
              { label: 'MANUAL RECRUITMENT', value: '75%', bar: 75, text: 'Recruitment delays caused by manual flows that were never integrated.' },
              { label: 'CANDIDATE SCREENING', value: '60%', bar: 60, text: 'Time spent on first-pass screening before a candidate reaches interview.' },
              { label: 'OPPORTUNITY', value: '1', text: 'One control center connecting the internal team, partner companies, and applicants.' },
            ],
          },
          {
            kind: 'figures',
            items: [
              {
                src: '/projects/lensahire-live-jobs.png',
                alt: 'Recommended job listings on LensaHire',
                caption: 'Jobs page — cards with location, work type, and posting date.',
              },
            ],
          },
        ],
      },
      {
        num: '02 / SOLUTION ARCHITECTURE',
        title: 'Three roles. One recruitment flow.',
        lede: 'Instead of splitting into separate apps, the information architecture was designed so data flows cleanly between the internal operations team, partner companies, and job seekers.',
        blocks: [
          {
            kind: 'roles',
            items: [
              { badge: 'ROLE 01 · INTERNAL', title: 'Admin Control', text: 'Where PT TOG Indonesia manages partners, company verification, job posts, and applicant data.' },
              { badge: 'ROLE 02 · B2B', title: 'Company Portal', text: 'Where partner companies publish jobs, track applicant stats, and review candidates.' },
              { badge: 'ROLE 03 · TALENT', title: 'Applicant Hub', text: 'Where candidates find 10,000+ verified jobs and apply fast from desktop or mobile.' },
            ],
          },
        ],
      },
      {
        num: '03 / VISUAL FOUNDATION',
        title: 'Consistency from foundation to interaction.',
        lede: 'The visual identity was built on a decisive magenta palette, clean Poppins typography across desktop and mobile, a 4/8px spacing rhythm, and standardised component states.',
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
        title: 'Complex data simplified, onboarding without friction.',
        lede: 'The Admin Control Center consolidates search and role-based navigation, while the company flow is reduced to three clear steps.',
        blocks: [
          { kind: 'steps', items: ['Sign In by Role', 'Complete Partner Profile', 'Post & Manage Jobs'] },
          {
            kind: 'figures',
            items: [
              {
                src: '/projects/lensahire-live-company.png',
                alt: 'Company sign-in page on LensaHire',
                caption: 'Company sign-in — the entry point to the Company Portal.',
              },
              {
                src: '/projects/lensahire-live-login.png',
                alt: 'Applicant sign-in page on LensaHire',
                caption: 'Applicant sign-in — email, password, and Google SSO.',
              },
            ],
          },
        ],
      },
      {
        num: '05 / PROJECTED IMPACT & METRICS',
        title: 'Designed for measurable impact.',
        lede: 'Efficiency targets, recommendation accuracy, and applicant-data scale became the design constraints for the LensaHire ecosystem at PT TOG Indonesia.',
        blocks: [
          {
            kind: 'impact',
            items: [
              { label: 'SCREENING TIME SAVED', value: '80%', bar: 80, text: 'Target reduction in manual processing so recruiters can focus on candidate decisions.' },
              { label: 'MATCH ACCURACY', value: '95%', bar: 95, text: 'Target precision for structured-criteria candidate matching.' },
              { label: 'ACTIVE APPLICANT DATA', value: '5,000+', text: 'Scale of applicant records managed from one integrated control center.' },
            ],
          },
        ],
      },
    ],
  },
  'kunci-karya': {
    title: 'KunciKarya: the file stays locked until the invoice clears.',
    subtitle:
      'A delivery portal for Indonesian creative freelancers. The worker uploads HD files, sets the balance due, and shares one private link. The client reviews a watermarked preview with no account at all, pays by QRIS or virtual account, and the HD files unlock the moment the gateway confirms settlement.',
    meta: 'Solo build · 13 screens · React + Laravel Rust · 9 API groups',
    role: 'Product Designer & Engineer',
    theme: { accent: '#c8f135', accentDeep: '#8fae1f', green: '#141a07', greenSoft: '#1b2309' },
    cover: {
      src: '/projects/kk-portal.png',
      alt: 'KunciKarya client portal: a watermarked preview, a locked file list, and a single pay CTA.',
      caption: 'Client portal — watermarked preview, locked file list, one pay button.',
    },
    chapters: [
      {
        num: '01 / THE PROBLEM',
        title: 'The file leaves before the money arrives.',
        lede: 'Local freelancers deliver through Google Drive or WeTransfer and then chase payment over WhatsApp. Three things break every time: the client already holds the HD file before paying, the follow-up is manual screenshots and bank-mutation checks, and no local tool fixes it because Pixieset and Bonsai bill in USD and support neither QRIS nor virtual accounts. KunciKarya makes the file itself the lever: HD stays locked until settlement is verified by the gateway.',
        blocks: [
          {
            kind: 'stats',
            items: [
              { label: 'HANDOVER TIME', value: '< 2 min', text: 'Target for one project, down from roughly ten minutes of manual link-and-invoice work.', bar: 85 },
              { label: 'MANUAL STEPS', value: '0', text: 'Upload, share, pay, unlock — no screenshot, no mutation check, no manual release.', bar: 100 },
              { label: 'LOCAL PAYMENTS', value: 'QRIS + VA', text: 'Indonesian rails first, which is exactly what the international tools omit.' },
            ],
          },
        ],
      },
      {
        num: '02 / PRD & SCOPE',
        title: 'Two audiences, one link, zero accounts for the client.',
        lede: 'The PRD split the product down the middle: a worker side that owns projects and money, and a client side that owns nothing but a private token. Deciding what release one would not build was the actual work — multi-vendor marketplace, large video files, and in-platform chat all landed in the Next backlog.',
        blocks: [
          {
            kind: 'roles',
            items: [
              { badge: 'PILLAR 01 · UPLOAD', title: 'Worker workspace', text: 'Create a project, upload files, set the balance due, and see revenue, pending balance, and plan tier on one dashboard.' },
              { badge: 'PILLAR 02 · PREVIEW', title: 'Watermarked portal', text: 'One private link, no login. Server-rendered watermark tiled across every preview so the preview can never stand in for the file.' },
              { badge: 'PILLAR 03 · PAYMENT', title: 'QRIS & virtual account', text: 'Midtrans Snap creates the charge; the signed webhook is the only thing allowed to flip a project to paid.' },
              { badge: 'PILLAR 04 · RELEASE', title: 'Automatic unlock', text: 'Settlement writes the status, the portal re-renders with download links, and every signed URL expires in 24 hours.' },
            ],
          },
          {
            kind: 'specs',
            items: [
              { label: 'NON-GOALS', value: 'Marketplace, multi-vendor, video transcoding, in-app chat (v1.2)' },
              { label: 'SOURCE OF TRUTH', value: 'The webhook only — a UI button can never mark a project paid' },
              { label: 'DEFINITION OF DONE', value: 'Upload → portal → pay → unlock runs end to end with no manual step' },
            ],
          },
        ],
      },
      {
        num: '03 / ARCHITECTURE',
        title: 'Rust handlers, presigned uploads, and a signature nobody can fake.',
        lede: 'The backend is a Laravel Rust API on Neon Postgres. Files never transit the app server: the client uploads straight to Cloudflare R2 with a SigV4 presigned URL that is signed in-house rather than pulled from a heavyweight SDK. Watermarks are generated server-side with the image crate, and the download link is a signed R2 URL that dies after 24 hours.',
        blocks: [
          {
            kind: 'specs',
            items: [
              { label: 'BACKEND', value: 'Laravel Rust · session auth · owner-scoped handlers' },
              { label: 'DATA', value: 'Neon Postgres, six migrations, projects · files · invoices · users' },
              { label: 'STORAGE', value: 'Cloudflare R2 · SigV4 presigned upload and download' },
              { label: 'PREVIEW', value: 'Server-side tiled watermark, 640 px thumbnails' },
              { label: 'PAYMENTS', value: 'Midtrans Snap (QRIS + VA) · idempotent signed webhook' },
              { label: 'FRONTEND', value: 'React 19 · TypeScript · Tailwind v4 · React Router' },
            ],
          },
        ],
      },
      {
        num: '04 / DESIGN SYSTEM',
        title: 'One lime accent, two status colours, no shadows at all.',
        lede: 'The whole interface is flat: surfaces and hairlines instead of elevation, so the single lime CTA is the only thing that can attract the eye. Status carries its own palette — amber for locked and unpaid, green for settled and open — and that pairing repeats on the dashboard, the portal, and the invoice. Tokens live in one @theme block; hex values are banned inside components.',
        blocks: [
          {
            kind: 'palette',
            items: [
              { step: 'ACCENT', hex: '#C8F135' },
              { step: 'INK', hex: '#111111' },
              { step: 'MUTED', hex: '#52525B' },
              { step: 'SURFACE', hex: '#F7F7F5' },
              { step: 'LOCKED', hex: '#FEF3C7' },
              { step: 'PAID', hex: '#DCFCE7' },
            ],
          },
          {
            kind: 'specs',
            items: [
              { label: 'TYPE', value: 'Inter · 44/40/26/22 px scale, tracking −0.03em on display sizes' },
              { label: 'RADIUS', value: '16 px cards · 20 px panels · 999 px pills' },
              { label: 'ELEVATION', value: 'None — border plus surface change instead of shadow' },
            ],
          },
        ],
      },
      {
        num: '05 / WHAT SHIPPED',
        title: 'Thirteen screens, wired end to end.',
        lede: 'Worker side: dashboard, create, share, edit, delete, income, invoice. Client side: portal, checkout, success, revision overlay. The frontend currently runs on mock data in localStorage while the Rust API stands at nine endpoint groups, so the screens were designed against real payload shapes rather than invented ones.',
        blocks: [
          {
            kind: 'steps',
            items: ['Upload HD Files', 'Share One Link', 'Pay by QRIS / VA', 'Unlock Automatically'],
          },
          {
            kind: 'figures',
            items: [
              { src: '/projects/kk-dashboard.png', alt: 'Worker dashboard with revenue, pending balance, and a project table split by status.', caption: 'Dashboard — revenue, pending balance, and status-driven row actions.' },
              { src: '/projects/kk-create.png', alt: 'Create-project screen with multi-file upload and a watermark toggle.', caption: 'Create — real file state, multi-file upload, CTA disabled until a file exists.' },
              { src: '/projects/kk-checkout.png', alt: 'Checkout with QRIS and virtual account options and an order summary.', caption: 'Checkout — QRIS or VA, summary, one action.' },
              { src: '/projects/kk-success.png', alt: 'Post-payment screen with unlocked downloads and a generated invoice.', caption: 'Success — unlocked downloads and a numbered invoice.' },
            ],
          },
        ],
      },
    ],
  },
  'satu-cakrawala': {
    title: 'One campus platform, one identity, one PRD.',
    subtitle:
      'As Project Manager I led a 12-person cross-functional team to ship a campus AI platform on Cloudflare Workers — four independent services (auth, tasks, room booking, student success) behind a single gateway, plus a WhatsApp assistant that answers from the academic handbook — in eight weeks, without scope creep.',
    meta: '12-person team · 8 weeks · 4 microservices · 100 active users',
    role: 'Project Manager',
    theme: { accent: '#f1b300', accentDeep: '#c98f00', green: '#0b4049', greenSoft: '#123f47' },
    cover: {
      src: '/projects/satu-cakrawala-cover.png',
      alt: 'Satu Cakrawala cover: four Cloudflare Workers services behind one API gateway, with the WhatsApp AI channel on the student side.',
      caption: 'Release-one architecture — one gateway, four independent Workers, one conversational channel for students.',
    },
    chapters: [
      {
        num: '01 / THE BRIEF',
        title: 'Eight weeks, twelve people, one PRD.',
        lede: 'Satu Cakrawala arrived with a familiar campus problem: class schedules, room bookings, academic progress, and student tasks lived in separate channels with no shared identity. As Project Manager I wrote the PRD as the single source of truth — scope, personas, non-goals, and definition of done — then decomposed it into an executable backlog for a 12-person cross-functional team: 5 engineers, 3 designers, 2 QA, 1 data engineer, and 1 academic product owner.',
        blocks: [
          {
            kind: 'stats',
            items: [
              { label: 'CROSS-FUNCTIONAL TEAM', value: '12', text: 'Distributed and part-time across three time zones, with one academic product owner.' },
              { label: 'DELIVERY WINDOW', value: '8 weeks', text: 'Kickoff to limited release, including a two-week hardening pass before launch.' },
              { label: 'FIRST-WAVE USERS', value: '100', text: 'Students and staff, onboarded faculty by faculty with no manual handholding.' },
            ],
          },
        ],
      },
      {
        num: '02 / PRODUCT REQUIREMENTS',
        title: 'The PRD decided what we would not build.',
        lede: 'The classic campus failure mode is trying to ship everything. My PRD scoped release one to the four job stories that surfaced most often in interviews: sign in once across every service, manage daily tasks, book a room without double-booking, and track academic milestones. Everything else went to the "Next" backlog and was explicitly out of the definition of done.',
        blocks: [
          {
            kind: 'roles',
            items: [
              { badge: 'EPIC 01 · IDENTITY', title: 'One account, every service', text: 'Registration, login, seven-day sessions, and per-service scopes so a student account only opens the features it is entitled to.' },
              { badge: 'EPIC 02 · DAILY WORK', title: 'Tasks & lists', text: 'List and task CRUD scoped to the owner — the single most requested capability in student interviews.' },
              { badge: 'EPIC 03 · FACILITIES', title: 'Conflict-free booking', text: 'Overlap detection enforced server-side, not in the UI, so two simultaneous bookings cannot slip through.' },
              { badge: 'EPIC 04 · PROGRESS', title: 'Academic milestones', text: 'Staff create milestones, students update their own progress — one dataset for academic advisors.' },
            ],
          },
          {
            kind: 'specs',
            items: [
              { label: 'NON-GOALS', value: 'Grades, payments, SIAKAD integration' },
              { label: 'DEFINITION OF DONE', value: 'Tests green, API contracts frozen, scopes enforced' },
              { label: 'ACCEPTANCE', value: 'Four job stories completable without admin help' },
            ],
          },
        ],
      },
      {
        num: '03 / ARCHITECTURE DECISION',
        title: 'Microservices for ownership, not for the trend.',
        lede: "The first architectural call happened in week one: four separate Workers, each with its own D1 database, with the frontend acting as the API gateway. The driver was not scale — 100 users — but ownership. With hard service boundaries, twelve people worked in parallel without waiting on each other's migrations, and each squad deployed on its own without touching another team's code.",
        blocks: [
          {
            kind: 'specs',
            items: [
              { label: 'RUNTIME', value: 'Cloudflare Workers · Hono · one D1 per service' },
              { label: 'FRONTEND', value: 'React 19 · TanStack Router & Query · Tailwind v4' },
              { label: 'API CONTRACT', value: '{ success, data, error, code } envelope everywhere' },
            ],
          },
          {
            kind: 'steps',
            items: [
              'Integration first — every service depends on token validation',
              'Domain services in parallel once the auth contract froze',
              'Frontend gateway last, after contracts stabilised',
            ],
          },
        ],
      },
      {
        num: '04 / AGILE DELIVERY',
        title: 'Four sprints, a demo every two weeks.',
        lede: 'Delivery ran as four two-week sprints with rituals I protected: refinement on day two, demo on the last day, and a retro that always produced at most two process changes. The board had five columns and a work-in-progress limit of three per person. Every sprint had one demoable goal, not a list of tickets.',
        blocks: [
          {
            kind: 'impact',
            items: [
              { label: 'Sprint 1–2 · Foundation', value: 'S1', text: 'Auth, sessions, scopes, and the base design system. Demo: sign in once, move between services without re-authenticating.' },
              { label: 'Sprint 3 · Features', value: 'S3', text: 'Tasks, conflict-checked room booking, and milestones. Demo: the full student journey from login to stored academic progress.' },
              { label: 'Sprint 4 · Hardening', value: 'S4', text: 'Load smoke tests, scope audit, accessibility fixes, then release to the first 100 users.' },
            ],
          },
        ],
      },
      {
        num: '05 / WHAT SHIPPED',
        title: 'What actually ran at the end of week eight.',
        lede: 'Four live services on isolated databases, one frontend gateway, and 100 first-wave users onboarded without manual support. Every endpoint returns the same envelope, every service validates tokens through the single integration service, and admins manage all access scopes from one screen. The channel students reached for most, though, was not the dashboard — it was WhatsApp.',
        blocks: [
          {
            kind: 'figures',
            layout: 'phones',
            items: [
              {
                src: '/projects/satu-cakrawala-wa-task.jpg',
                alt: "WhatsApp chat with the campus AI assistant: the student asks for today's tasks and then requests a 15-minute reminder.",
                caption: 'Field test 01 — reminders created from plain language, no forms.',
              },
              {
                src: '/projects/satu-cakrawala-wa-akademik.jpg',
                alt: 'The assistant explains the block A and block B exam structure with a citation to the academic handbook.',
                caption: 'Field test 02 — every academic answer cites its source document.',
              },
              {
                src: '/projects/satu-cakrawala-wa-sejarah.jpg',
                alt: 'The assistant answers open questions about campus history and locations from the same knowledge base.',
                caption: 'Field test 03 — open questions answered from the same knowledge base.',
              },
            ],
          },
          {
            kind: 'stats',
            items: [
              { label: 'SERVICES LIVE', value: '4', text: 'Integration, todo, room management, and student success — each with its own deploy pipeline.' },
              { label: 'FIRST WAVE', value: '100', text: 'Students and staff, onboarded faculty by faculty over a single week.' },
              { label: 'TIME TO RELEASE', value: '8 weeks', text: 'Weeks from kickoff to release, with no timeline extension and no cut from the promised scope.' },
            ],
          },
        ],
      },
    ],
  },
}
