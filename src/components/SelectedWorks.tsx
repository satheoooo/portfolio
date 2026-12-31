import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { brandGallerySlug, works, type WorkItem } from '../data/portfolio'
import { ActionArrow, SectionHeading } from './Primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const filters = ['All Works', ...new Set(works.map(work => work.type))]

function Preview({ work }: { work: WorkItem }) {
  if (work.slug === brandGallerySlug) {
    return (
      <div className="work-preview feed-preview" role="img" aria-label="Dibimbing feed covers about business roles, food waste and green businesses">
        {['business-feed', 'feeds/onigiri-stickers-cover', 'feeds/green-business-cover-2'].map(cover => (
          <img key={cover} src={`/projects/dibimbing/${cover}.webp`} width="1080" height="1350" loading="lazy" alt="" />
        ))}
      </div>
    )
  }
  const badge = (work.mockupUrl || work.url) ? (
    <a
      className="preview-arrow preview-link"
      href={work.mockupUrl ?? work.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${work.title}`}
    >
      {work.mockupUrl ? 'Prototype' : 'Live'} <ActionArrow />
    </a>
  ) : null
  if (work.preview === 'image' && work.image) {
    return (
      <div className="work-preview image-preview">
        {badge}
        <img className="work-cover-img" width="1600" height="900" src={work.image} alt={`${work.title} preview`} loading="lazy" />
      </div>
    )
  }
  if (work.preview === 'dashboard') return <div className="work-preview dashboard-preview">{badge}<aside>Overview<br />Projects<br />Components</aside><main><b>Product workspace</b><div className="stat-row"><span><strong>20+</strong> Designs</span><span><strong>15+</strong> Components</span><span><strong>08</strong> Flows</span></div><div className="chart" /></main><div className="tokens"><i /><i /><i /><i /></div></div>
  if (work.preview === 'assistant') return <div className="work-preview assistant-preview">{badge}<div className="student-dash"><b>Student success</b><span>Design Systems</span><small>Today · 10:00</small></div><div className="phone"><b>Campus AI</b><p>Next class?</p><span>Design Systems<br /><small>Today · 10:00</small></span><p>Need directions?</p></div></div>
  if (work.preview === 'code') return <div className="work-preview code-preview">{badge}<div className="code-tabs">App.tsx <span>Dashboard</span></div><pre><i>01</i> import React from 'react';{`\n`}<i>02</i> export function Dashboard() {'{'}{`\n`}<i>03</i>   return &lt;Campus /&gt;;{`\n`}<i>04</i> {'}'}</pre></div>
  return <div className="work-preview posters-preview">{badge}<article>LEVEL<br />UP.</article><article>MAKE<br />WAVES.</article><article>IDEAS<br />IN PLAY.</article></div>
}

export function SelectedWorks({ onOpenCaseStudy }: { onOpenCaseStudy?: (slug: string) => void }) {
  const root = useRef<HTMLElement>(null)
  const [filter, setFilter] = useState('All Works')
  const visible = filter === 'All Works' ? works : works.filter(work => work.type === filter)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(['.section-heading', '.works-tools'], {
        y: 18,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 92%',
          once: true,
        },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  useGSAP(() => {
    ScrollTrigger.refresh()
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.work-card').forEach((card, index) => {
        gsap.from(card.querySelector('.work-preview'), {
          rotationX: -24,
          rotationY: index % 2 ? -8 : 8,
          scale: 0.9,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'top 52%',
            scrub: true,
          },
        })
      })
      gsap.from('.works-grid', {
        y: 10, opacity: 0.5, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity',
      })
    })
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.work-card')
      const cleanups = cards.map(card => {
        const rotateXTo = gsap.quickTo(card, 'rotationX', { duration: 0.22, ease: 'power2.out' })
        const rotateYTo = gsap.quickTo(card, 'rotationY', { duration: 0.22, ease: 'power2.out' })
        let bounds: DOMRect | null = null

        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse' || !bounds) return
          const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width))
          const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height))
          rotateXTo((0.5 - y) * 2.5)
          rotateYTo((x - 0.5) * 2.5)
        }
        const onEnter = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return
          bounds = card.getBoundingClientRect()
          card.classList.add('is-tilting')
          onMove(event)
        }
        const onLeave = () => {
          bounds = null
          card.classList.remove('is-tilting')
          rotateXTo(0)
          rotateYTo(0)
        }
        card.addEventListener('pointerenter', onEnter)
        card.addEventListener('pointermove', onMove)
        card.addEventListener('pointerleave', onLeave)
        return () => {
          card.removeEventListener('pointerenter', onEnter)
          card.removeEventListener('pointermove', onMove)
          card.removeEventListener('pointerleave', onLeave)
          card.classList.remove('is-tilting')
          gsap.set(card, { rotationX: 0, rotationY: 0 })
        }
      })
      return () => cleanups.forEach(fn => fn())
    })
    return () => mm.revert()
  }, { scope: root, dependencies: [filter], revertOnUpdate: true })

  return (
    <section ref={root} id="works" className="page-section works-section">
      <SectionHeading index="02" label="CASE STUDIES" title="Selected works." meta={`${works.length} PROJECTS / 2025 & 2026`} />
      <div className="works-tools">
        <div className="filters">
          {filters.map(item => (
            <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="works-grid">
        {visible.map(work => (
          <article
            className={`work-card panel${work.slug ? ' work-card-interactive' : ''}`}
            key={work.title}
          >
            <Preview work={work} />
            <p className="card-kicker">{work.client}{work.type !== work.title && ` / ${work.type}`}</p>
            <h3>{work.title}</h3>
            <div className="metric-row">{work.metric.map(metric => <span key={metric}>{metric}</span>)}</div>
            <p className="work-description">{work.description}</p>
            <footer>
              <span>{work.footer}</span>
              <div className="work-footer-links">
                {(work.mockupUrl || work.url) && (
                  <a className="work-live-link" href={work.mockupUrl ?? work.url} target="_blank" rel="noreferrer">
                    {work.mockupUrl ? 'Prototype' : 'Live'} <ActionArrow />
                  </a>
                )}
                {work.sourceUrl && (
                  <a className="work-live-link" href={work.sourceUrl} target="_blank" rel="noreferrer">
                    GitHub <ActionArrow />
                  </a>
                )}
                {work.figmaUrl && (
                  <a className="work-live-link figma" href={work.figmaUrl} target="_blank" rel="noreferrer">
                    Figma <ActionArrow />
                  </a>
                )}
                {work.slug && onOpenCaseStudy && (
                  <button
                    type="button"
                    className="work-journal-btn"
                    aria-label={work.slug === brandGallerySlug ? `View ${work.title} gallery` : `Read case study for ${work.title}`}
                    onClick={() => onOpenCaseStudy(work.slug!)}
                  >
                    {work.slug === brandGallerySlug ? 'View Gallery' : 'Case study'} <ActionArrow />
                  </button>
                )}
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  )
}
