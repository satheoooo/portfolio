import { lazy, Suspense, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ActionArrow, ProjectFooter, ThemeToggle } from '../components/Primitives'
import type { WorkItem } from '../data/portfolio'
import { journals, type Block, type FigureBlock } from '../data/journal'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const KunciKaryaDemo = lazy(() => import('../components/KunciKaryaDemo'))
const LensaHireDemo = lazy(() => import('../components/LensaHireDemo'))

function LiveIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function FigmaIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 38 57" fill="none" aria-hidden="true">
      <path d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19V0Z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5Z" fill="#F24E1E" />
      <path d="M19 28.5A9.5 9.5 0 0 1 28.5 19 9.5 9.5 0 0 1 38 28.5 9.5 9.5 0 0 1 28.5 38 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
      <path d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5Z" fill="#A259FF" />
      <path d="M9.5 57A9.5 9.5 0 0 0 19 47.5V38H9.5a9.5 9.5 0 0 0 0 19Z" fill="#0ACF83" />
    </svg>
  )
}

function Figure({ item }: { item: FigureBlock }) {
  return (
    <figure className="cs-figure">
      <img src={item.src} alt={item.alt} loading="lazy" />
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>
  )
}

function LiveSite({ url }: { url: string }) {
  return (
    <figure className="cs-live">
      <div className="cs-live-bar">
        <span>{url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
        <a href={url} target="_blank" rel="noreferrer">
          Open in a new tab <ActionArrow />
        </a>
      </div>
      <iframe src={url} title={`Live site ${url}`} loading="lazy" referrerPolicy="no-referrer" />
    </figure>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'stats':
      return (
        <div className="cs-stat-grid">
          {block.items.map(s => (
            <article
              className={`cs-stat-card${typeof s.bar === 'number' ? ' has-bar' : ''}`}
              key={s.label}
            >
              <span className="cs-stat-label">{s.label}</span>
              <strong className="cs-stat-value">{s.value}</strong>
              <p>{s.text}</p>
              {typeof s.bar === 'number' && (
                <div className="cs-meter" role="img" aria-label={`${s.value} out of 100`}>
                  <i style={{ width: `${s.bar}%` }} />
                </div>
              )}
            </article>
          ))}
        </div>
      )
    case 'roles':
      return (
        <ol className="cs-roles" data-count={block.items.length}>
          {block.items.map(r => (
            <li key={r.title}>
              <span>{r.badge}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ol>
      )
    case 'palette':
      return (
        <div className="cs-palette-row">
          {block.items.map(s => (
            <div className="cs-swatch" key={s.step}>
              <i style={{ backgroundColor: s.hex }} />
              <b>{s.step}</b>
              <span>{s.hex}</span>
            </div>
          ))}
        </div>
      )
    case 'specs':
      return (
        <dl className="cs-spec-list">
          {block.items.map(s => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      )
    case 'steps':
      return (
        <ol className="cs-steps" data-count={block.items.length}>
          {block.items.map((step, i) => (
            <li key={step}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )
    case 'impact':
      return (
        <div className="cs-stat-grid">
          {block.items.map(item => (
            <article
              className={`cs-stat-card${typeof item.bar === 'number' ? ' has-bar' : ''}`}
              key={item.label}
            >
              <span className="cs-stat-label">{item.label}</span>
              <strong className="cs-stat-value">{item.value}</strong>
              <p>{item.text}</p>
              {typeof item.bar === 'number' && (
                <div className="cs-meter" role="img" aria-label={`${item.value} out of 100`}>
                  <i style={{ width: `${item.bar}%` }} />
                </div>
              )}
            </article>
          ))}
        </div>
      )
    case 'figures':
      return (
        <div className={block.layout === 'phones' ? 'cs-figures is-phones' : 'cs-figures'}>
          {block.items.map(item => (
            <Figure key={item.src} item={item} />
          ))}
        </div>
      )
  }
}

export function CaseStudyPage({ work, onBack }: { work: WorkItem; onBack: () => void }) {
  const root = useRef<HTMLElement>(null)
  const journal = journals[work.slug ?? '']

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onBack])

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.cs-hero > *', { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.07, ease: 'power2.out', clearProps: 'all' })
      if (journal?.cover) {
        gsap.from('.cs-hero .cs-figure img', {
          rotationX: -16, scale: 0.94,
          duration: 0.85, delay: 0.18, ease: 'power3.out', clearProps: 'transform',
        })
      }
      gsap.utils.toArray<HTMLElement>('.cs-chapter').forEach(section => {
        gsap.from(section, {
          y: 22,
          autoAlpha: 0,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: { trigger: section, start: 'top 90%', once: true },
        })
      })
    })
    return () => mm.revert()
  }, { scope: root })

  if (!journal) {
    return (
      <article className="case-study-page">
        <div className="cs-topbar">
          <button type="button" className="cs-back-btn" onClick={onBack}>
            <ActionArrow direction="left" /> Back to Selected Works
          </button>
          <ThemeToggle />
        </div>
        <header className="cs-hero">
          <p className="cs-kicker">CASE STUDY / {work.client.toUpperCase()}</p>
          <h1>{work.title}</h1>
          <p className="cs-subtitle">{work.description}</p>
          {work.url && <LiveSite url={work.url} />}
        </header>
      </article>
    )
  }

  return (
    <article
      ref={root}
      className={`case-study-page${journal.theme ? ' has-theme' : ''}`}
      aria-labelledby="cs-title"
      style={
        journal.theme
          ? ({
              '--project-accent': journal.theme.accent,
              '--cs-accent-deep': journal.theme.accentDeep,
              '--cs-green': journal.theme.green,
              '--cs-green-soft': journal.theme.greenSoft,
            } as React.CSSProperties)
          : undefined
      }
    >
      <div className="cs-topbar">
        <button type="button" className="cs-back-btn" onClick={onBack}>
          <ActionArrow direction="left" /> Back to Selected Works
        </button>
        <ThemeToggle />
        <div className="cs-topbar-actions">
          {(work.mockupUrl || work.url) && (
            <a className="cs-icon-btn live" href={work.mockupUrl ?? work.url} target="_blank" rel="noreferrer">
              <LiveIcon />
              <span>{work.mockupUrl ? 'Try prototype' : 'Visit site'}</span>
              <ActionArrow />
            </a>
          )}
          {work.figmaUrl && (
            <a className="cs-icon-btn figma" href={work.figmaUrl} target="_blank" rel="noreferrer" aria-label="Open the Figma file">
              <FigmaIcon />
              <span>Figma</span>
              <ActionArrow />
            </a>
          )}
        </div>
      </div>

      <header className="cs-hero">
        <p className="cs-kicker">
          CASE STUDY / {work.client.toUpperCase()} · {work.type.toUpperCase()}
        </p>
        <h1 id="cs-title">{journal.title}</h1>
        <p className="cs-subtitle">{journal.subtitle}</p>

        <p className="cs-byline">
          <strong>Satrio Lehandika Putra</strong> · {journal.role ?? 'UI/UX Designer Intern'} · {work.client}
          <span>{journal.meta}</span>
        </p>

        {journal.cover ? <Figure item={journal.cover} /> : null}
      </header>

      {journal.chapters.map(chapter => (
        <section className="cs-chapter" key={chapter.num}>
          <span className="cs-chapter-num">{chapter.num}</span>
          <h2>{chapter.title}</h2>
          <p>{chapter.lede}</p>
          {chapter.blocks?.map((block, i) => (
            <BlockView key={`${chapter.num}-${block.kind}-${i}`} block={block} />
          ))}
        </section>
      ))}

      {work.url && (
        <section className="cs-chapter">
          <span className="cs-chapter-num">06 / LIVE PRODUCT</span>
          <h2>Explore the live job board</h2>
          <p>Open a listing to see how LensaHire presents the role, location and requirements before you apply.</p>
          <LiveSite url={work.url} />
        </section>
      )}

      {work.slug === 'lensahire' && (
        <section className="cs-chapter" aria-labelledby="walkthrough-title">
          <span className="cs-chapter-num">07 / PROTOTYPE WALKTHROUGH</span>
          <h2 id="walkthrough-title">From job search to candidate review</h2>
          <p>Follow a job application through the LensaHire prototype in 32 seconds. The video includes English narration and captions.</p>
          <div className="cs-demo">
            <Suspense fallback="Loading walkthrough…">
              <LensaHireDemo />
            </Suspense>
          </div>
          <details className="cs-demo-summary">
            <summary>Walkthrough in text</summary>
            <p>A designer searches for full-time roles in Jakarta, opens a UI/UX listing and applies with a saved résumé. A confirmation lets them know the application is awaiting review.</p>
            <p>The recruiter opens the position and filters for applications waiting for review. An admin switches between direct and recommended applicants. Back in the applicant portal, the designer can check progress using the same status labels the recruiter sees.</p>
          </details>
        </section>
      )}

      {work.slug === 'kunci-karya' && (
        <section className="cs-chapter" aria-labelledby="walkthrough-title">
          <span className="cs-chapter-num">06 / PROTOTYPE WALKTHROUGH</span>
          <h2 id="walkthrough-title">From a watermarked photo to the original</h2>
          <p>Watch a 30-second handoff with English narration and captions. To try it yourself, use sample files in the prototype. Checkout and file delivery are simulated.</p>
          <div className="cs-demo kk-demo">
            <Suspense fallback="Loading walkthrough…">
              <KunciKaryaDemo />
            </Suspense>
          </div>
          <details className="cs-demo-summary">
            <summary>Walkthrough in text</summary>
            <p>A freelancer uploads a photo, enables the watermark and sets the balance to Rp2.500.000. The client opens a single link to review the photo without an account and can leave a revision note.</p>
            <p>After approval, the client chooses QRIS or a virtual account. The prototype simulates payment confirmation and unlocks the original photo at the same link.</p>
          </details>
        </section>
      )}

      <ProjectFooter work={work} onBack={onBack}>
        {(work.mockupUrl || work.url) && (
          <a className="secondary-button cs-action-btn" href={work.mockupUrl ?? work.url} target="_blank" rel="noreferrer">
            <LiveIcon />
            <span>{work.mockupUrl ? 'Try prototype' : 'Visit site'} <ActionArrow /></span>
          </a>
        )}
        {work.figmaUrl && (
          <a className="secondary-button cs-action-btn" href={work.figmaUrl} target="_blank" rel="noreferrer">
            <FigmaIcon size={11} />
            <span>View in Figma <ActionArrow /></span>
          </a>
        )}
        {work.sourceUrl && (
          <a className="secondary-button cs-action-btn" href={work.sourceUrl} target="_blank" rel="noreferrer">
            <span>View on GitHub <ActionArrow /></span>
          </a>
        )}
      </ProjectFooter>
    </article>
  )
}
