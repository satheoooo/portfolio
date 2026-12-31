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
    title: 'LensaHire shows recruiters who’s waiting for review',
    subtitle: 'I designed both sides of a job application. A job seeker in Jakarta can send a saved résumé from a phone and track the application. A recruiter can filter the queue by status and open the next résumé.',
    meta: 'UI/UX · Web and mobile · 100+ pages of wireframes and mockups',
    cover: {
      src: '/projects/lensahire-cover.png',
      alt: 'LensaHire deck cover: Integrated Outsourcing & Job Portal',
      caption: 'LensaHire connects job seekers, hiring teams and the administrators at PT TOG Indonesia.',
    },
    chapters: [
      {
        num: '01 / THE CHALLENGE',
        title: 'Give both sides a clear status',
        lede: 'Recruiters had to collect applications from several channels before they could start screening. I used a shared status to confirm receipt for the applicant and flag a new résumé for the recruiter.',
        blocks: [
          {
            kind: 'stats',
            items: [
              { label: 'USER ROLES', value: '3', text: 'Applicants, employers and administrators each have a different decision to make about the same job.' },
              { label: 'DESIGN SCOPE', value: '100+', text: 'Pages of wireframes and detailed mockups cover job search, sign-in and candidate review.' },
              { label: 'SHARED COMPONENTS', value: '15+', text: 'Reusable fields, controls and their interaction states keep the portals consistent.' },
            ],
          },
          {
            kind: 'figures',
            items: [
              {
                src: '/projects/lensahire-live-jobs.png',
                alt: 'Recommended job listings on LensaHire',
                caption: 'Applicants can compare location, work type and posting date before opening a listing.',
              },
            ],
          },
        ],
      },
      {
        num: '02 / SOLUTION ARCHITECTURE',
        title: 'Follow a vacancy from approval to application',
        lede: 'I mapped the work around a single vacancy. An administrator checks the company, a hiring team publishes the opening and a candidate applies. Each person sees the next action for their role.',
        blocks: [
          {
            kind: 'roles',
            items: [
              { badge: 'ROLE 01 · INTERNAL', title: 'Admin Control', text: 'Administrators verify partner companies and review direct and recommended applicants.' },
              { badge: 'ROLE 02 · B2B', title: 'Company Portal', text: 'Hiring teams post vacancies and filter the queue to find candidates awaiting review.' },
              { badge: 'ROLE 03 · TALENT', title: 'Applicant Hub', text: 'Applicants search by role, apply with a saved résumé and return to check their status.' },
            ],
          },
        ],
      },
      {
        num: '03 / VISUAL FOUNDATION',
        title: 'Make a familiar action easy to recognize',
        lede: 'I built a shared Figma library for web and mobile. A missing field gets the same visual cue on a company profile as it does on an applicant’s sign-in form.',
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
        title: 'Give each visitor the right starting point',
        lede: 'A new partner needs to set up a company profile before posting a vacancy. A returning applicant wants to get back to a job. Separate sign-in screens make those paths clear from the first click.',
        blocks: [
          { kind: 'steps', items: ['Sign In by Role', 'Complete Partner Profile', 'Post & Manage Jobs'] },
          {
            kind: 'figures',
            items: [
              {
                src: '/projects/lensahire-live-company.png',
                alt: 'Company sign-in page on LensaHire',
                caption: 'Partners start here to complete their profile and manage open roles.',
              },
              {
                src: '/projects/lensahire-live-login.png',
                alt: 'Applicant sign-in page on LensaHire',
                caption: 'Applicants can sign in with email and password or use Google.',
              },
            ],
          },
        ],
      },
      {
        num: '05 / DESIGN TARGETS',
        title: 'How I would measure a better review queue',
        lede: 'I would compare the time recruiters spend on a first review with the previous manual process. I would also check how often recruiters agree with a suggested match. These figures describe the goals and scale in the design brief.',
        blocks: [
          {
            kind: 'impact',
            items: [
              { label: 'SCREENING TIME TARGET', value: '80%', bar: 80, text: 'Target reduction in manual processing so recruiters can focus on candidate decisions.' },
              { label: 'MATCH ACCURACY TARGET', value: '95%', bar: 95, text: 'The team aimed for 95% agreement between suggested matches and the hiring criteria.' },
              { label: 'APPLICANT RECORDS', value: '5,000+', text: 'The design brief called for a central queue that could handle more than 5,000 applicant records.' },
            ],
          },
        ],
      },
    ],
  },
  calio: {
    title: 'Calio keeps your work in view',
    subtitle: 'Halfway through a focus session, your laptop slows down. Open Calio above your document to check memory use. The music controls and time left in your session are right there, too.',
    role: 'Desktop Developer',
    meta: 'GNOME Shell 50 · Windows · macOS · Pre-release',
    cover: {
      src: '/projects/calio-cover.png',
      alt: 'Calio open at the top of the GNOME desktop above a blue wallpaper with a headphone-wearing mascot',
      caption: 'Calio on GNOME Shell 50 with the Cozy Desktop wallpaper and sample media data.',
    },
    chapters: [
      {
        num: '01 / DESKTOP INTERACTION',
        title: 'A mascot that doubles as a control',
        lede: 'On GNOME, the mascot sits beside the current track in the top bar. Hover over it to see the player, recent notifications and calendar. I added a pin so you can keep the panel open while comparing dates or checking a song.',
      },
      {
        num: '02 / FOCUS',
        title: 'Change the song and keep the countdown',
        lede: 'I kept the countdown separate from the tab that displays it. Start a 25-minute session, switch to the music player and come back to see the time left. You can pause for a call or set a custom interval for a longer task.',
        blocks: [
          {
            kind: 'figures',
            items: [{
              src: '/projects/calio-focus.png',
              alt: 'The focus timer shows 24:59 remaining and a five-minute break coming up',
            }],
          },
        ],
      },
      {
        num: '03 / SYSTEM MONITORING',
        title: 'Check CPU and memory use before closing a window',
        lede: 'The home panel shows CPU and memory use at a glance. On GNOME, open System to compare recent activity with the load on each logical CPU. I limited the history behind the graphs and added a power-saving mode that turns off blur.',
        blocks: [{
          kind: 'figures',
          items: [{
            src: '/projects/calio-system.png',
            alt: 'GNOME system panel showing CPU activity and memory readings',
            caption: 'Live readings from the development computer in a separate GNOME session.',
          }],
        }],
      },
      {
        num: '04 / DEVELOPMENT',
        title: 'One panel, two ways to build it',
        lede: 'On Linux, I wrote a GNOME Shell extension in GJS. It talks to compatible music players over MPRIS. For Windows and macOS, I built the interface in React and TypeScript. Tauri connects it to native controls written in Rust.',
        blocks: [
          {
            kind: 'figures',
            items: [{
              src: '/projects/calio-desktop.png',
              alt: 'Calio home panel with music controls, system readings, notifications and a calendar',
              caption: 'Preview of the Windows and macOS interface using sample data.',
            }],
          },
        ],
      },
      {
        num: '05 / TESTING',
        title: 'Opening and closing the panel 50 times',
        lede: 'A desktop panel gets opened and closed all day. I automated that routine in a virtual GNOME session and checked that the timer kept running across tabs. The Windows and macOS packages are available for early testing. Daily use on those systems still needs verification.',
        blocks: [{
          kind: 'specs',
          items: [
            { label: '40 unit tests', value: 'The GNOME suite checks calculations and how components start and stop.' },
            { label: '10 tabs', value: 'I checked each tab at widths of 320 and 840 pixels, including the timer and system charts.' },
            { label: '50 open and close cycles', value: 'The GNOME checks also covered three panel recovery cycles and keyboard input.' },
          ],
        }],
      },
    ],
  },
  'kunci-karya': {
    title: 'KunciKarya lets clients review work before they pay',
    subtitle: 'A client can review a photo today and collect the original from the same link after payment. I built a React prototype for independent creatives in Indonesia to try that handoff with a sample project.',
    meta: 'React and TypeScript · Simulated payments · Information Systems group project · November 2026',
    role: 'Frontend Developer',
    theme: { accent: '#c8f135', accentDeep: '#8fae1f', green: '#141a07', greenSoft: '#1b2309' },
    cover: {
      src: '/projects/kuncikarya-cover.webp',
      alt: 'KunciKarya Freelance Handoff title slide with frontend mockups of the project dashboard and client preview.',
    },
    chapters: [
      {
        num: '01 / THE PROBLEM',
        title: 'How much of the work should a client see?',
        lede: 'A photographer needs to show enough detail for a client to approve a shot while the invoice is still open. I designed the portal around two states. The client sees a watermarked proof during review. Once the demo payment goes through, the same page offers the original.',
      },
      {
        num: '02 / FREELANCER VIEW',
        title: 'Send a proof with the balance attached',
        lede: 'The freelancer selects a photo, sets the outstanding balance and turns on the watermark. The browser generates the preview. Freelancers can send the link by WhatsApp or email. The dashboard shows which jobs still need payment.',
        blocks: [{
          kind: 'figures',
          items: [
            { src: '/projects/kk-dashboard.png', alt: 'Dashboard with a balance summary and project table.', caption: 'The dashboard separates money received from payments still due.' },
            { src: '/projects/kk-create.png', alt: 'Project form with file selection and watermark controls.', caption: 'The current workflow creates watermarked previews for images such as JPG and PNG files. The MP4 option shown in this mockup is planned for a future release.' },
          ],
        }],
      },
      {
        num: '03 / CLIENT VIEW',
        title: 'One link for revisions, checkout and delivery',
        lede: 'Clients open the preview directly and can leave a revision note or approve the work. I built a simulated checkout with QRIS and virtual account options. Completing the demo updates the project status and reveals the invoice and download screen.',
        blocks: [{
          kind: 'figures',
          items: [
            { src: '/projects/kk-portal.png', alt: 'Client portal showing a watermarked project preview.', caption: 'The client reviews the image and can ask for a change before approving it.' },
            { src: '/projects/kk-checkout.png', alt: 'Checkout showing two payment options and an order summary.', caption: 'The order summary shows the work and the remaining balance together.' },
            { src: '/projects/kk-success.png', alt: 'Payment confirmation with a list of available files.', caption: 'The React prototype simulates the confirmation a client sees when the original files become available.' },
          ],
        }],
      },
      {
        num: '04 / SYSTEM DESIGN',
        title: 'What would release a real file?',
        lede: 'My frontend stores demo data in the browser. For a production version, our group mapped the payment and delivery steps in a process diagram. The key decision was to wait for the payment provider to confirm the transfer before releasing the file.',
        blocks: [{
          kind: 'steps',
          items: [
            'Store the original privately in Cloudflare R2 and create a new proof after each revision.',
            'On approval, issue an invoice and send the client’s chosen payment method to the gateway.',
            'Verify the payment callback before releasing the original and paid invoice. Keep the download locked if the payment fails.',
          ],
        }],
      },
      {
        num: '05 / BUSINESS MODEL',
        title: 'When would a subscription cost less?',
        lede: 'Our group compared a fee per delivery with a monthly subscription. At Rp2,580,000 in monthly transactions, a 5% fee equals the proposed Rp129,000 subscription. A freelancer who delivers work regularly can use that threshold to compare plans.',
        blocks: [{
          kind: 'specs',
          items: [
            { label: 'Starter', value: 'Free · 5 GB · 5% per transaction, including QRIS or virtual account fees' },
            { label: 'Pro', value: 'Rp129,000 per month · 100 GB · no platform fee, with payment processing fees paid by the client' },
            { label: 'Revenue scenario', value: 'Our model assumes 150 Pro and 200 Starter users. It projects Rp31.35 million in monthly revenue and Rp2.5 million in infrastructure and messaging costs.' },
          ],
        }],
      },
    ],
  },
  'satu-cakrawala': {
    title: 'Satu Cakrawala brings campus services into one account',
    subtitle: 'Students can book a room online and ask for a reminder in WhatsApp before class. I led a team of 12 through four sprints. We launched with 100 students and staff.',
    meta: 'Product planning · 8 weeks · Limited campus release',
    role: 'Project Manager',
    theme: { accent: '#f1b300', accentDeep: '#c98f00', green: '#0b4049', greenSoft: '#123f47' },
    cover: {
      src: '/projects/satu-cakrawala-cover.png',
      alt: 'Satu Cakrawala cover: four Cloudflare Workers services behind one API gateway, with the WhatsApp AI channel on the student side.',
      caption: 'Four campus services share a sign-in. Students can also reach the assistant through WhatsApp.',
    },
    chapters: [
      {
        num: '01 / THE BRIEF',
        title: 'Decide what students should be able to do by week eight',
        lede: 'Students had to check different channels for tasks, bookings and academic progress. I turned the interviews into a product requirements document with a test for each feature. Could a student complete the task independently, from sign-in to confirmation?',
        blocks: [
          {
            kind: 'stats',
            items: [
              { label: 'CROSS-FUNCTIONAL TEAM', value: '12', text: 'Five engineers, three designers, two testers, a data engineer and an academic product owner worked across three time zones.' },
              { label: 'DELIVERY WINDOW', value: '8 weeks', text: 'I reserved the final two weeks for access checks, accessibility fixes and release testing.' },
              { label: 'FIRST-WAVE USERS', value: '100', text: 'We introduced the service one faculty at a time during the first week of the rollout.' },
            ],
          },
        ],
      },
      {
        num: '02 / PRODUCT REQUIREMENTS',
        title: 'Put the most frequent requests first',
        lede: 'Task lists came up most often in student interviews. Room bookings posed a different risk. Two students could choose the same room at the same time. I made conflict checking part of the acceptance criteria for the first release.',
        blocks: [
          {
            kind: 'roles',
            items: [
              { badge: 'EPIC 01 · IDENTITY', title: 'One account, every service', text: 'A seven-day session lets students move between services. Each service checks what their account can access.' },
              { badge: 'EPIC 02 · DAILY WORK', title: 'Tasks & lists', text: 'Students can create private lists and add, edit or remove their own tasks.' },
              { badge: 'EPIC 03 · FACILITIES', title: 'Conflict-free booking', text: 'The server checks the requested time against existing bookings before it confirms the room.' },
              { badge: 'EPIC 04 · PROGRESS', title: 'Academic milestones', text: 'Staff set milestones. Students record their own progress so advisors can follow up.' },
            ],
          },
          {
            kind: 'specs',
            items: [
              { label: 'DEFERRED FEATURES', value: 'Grades, payments, SIAKAD integration' },
              { label: 'DEFINITION OF DONE', value: 'Tests pass, service interfaces agree and each account has the right access' },
              { label: 'ACCEPTANCE', value: 'Students can finish all four tasks independently' },
            ],
          },
        ],
      },
      {
        num: '03 / ARCHITECTURE DECISION',
        title: 'Let teams work in parallel',
        lede: 'The biggest dependency was sign-in. We agreed on how each service would validate an account before splitting the work. Each Cloudflare Worker had its own D1 database, so a change to room bookings could ship independently of the task list.',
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
              'Agree on how each service checks a student’s identity.',
              'Build tasks, room bookings and milestones in parallel.',
              'Connect the services through the gateway and test a complete student journey.',
            ],
          },
        ],
      },
      {
        num: '04 / AGILE DELIVERY',
        title: 'Make every sprint end with a student task',
        lede: 'I planned four two-week sprints. Each demo had to show something a student could do. On our five-column board, I limited each person to three tasks in progress so unfinished work stayed visible.',
        blocks: [
          {
            kind: 'impact',
            items: [
              { label: 'Sprints 1–2 · Foundation', value: '1–2', text: 'Demonstrate one sign-in and move between services while keeping the same session.' },
              { label: 'Sprint 3 · Features', value: '3', text: 'Book a room, test a conflicting request and save progress against an academic milestone.' },
              { label: 'Sprint 4 · Release', value: '4', text: 'Check load, permissions and accessibility before inviting students and staff.' },
            ],
          },
        ],
      },
      {
        num: '05 / WHAT SHIPPED',
        title: 'A reminder in the same chat as the assignment',
        lede: 'By week eight, students and staff could use all four services through one account. WhatsApp gave students another way in. They could ask what was due and set a reminder. For questions about exam rules, the assistant cited the academic handbook.',
        blocks: [
          {
            kind: 'figures',
            layout: 'phones',
            items: [
              {
                src: '/projects/satu-cakrawala-wa-task.jpg',
                alt: "WhatsApp chat with the campus AI assistant: the student asks for today's tasks and then requests a 15-minute reminder.",
                caption: 'A student asks about today’s tasks and requests a reminder in 15 minutes.',
              },
              {
                src: '/projects/satu-cakrawala-wa-akademik.jpg',
                alt: 'The assistant explains the block A and block B exam structure with a citation to the academic handbook.',
                caption: 'The assistant cites the handbook when explaining the two exam blocks.',
              },
              {
                src: '/projects/satu-cakrawala-wa-sejarah.jpg',
                alt: 'The assistant answers open questions about campus history and locations from the same knowledge base.',
                caption: 'A follow-up question brings up campus history and locations.',
              },
            ],
          },
        ],
      },
    ],
  },
}
