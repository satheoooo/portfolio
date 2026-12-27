import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from '../data/heroMotion'
import { brandGallerySlug, works, type WorkItem } from '../data/portfolio'
import { SectionHeading } from './Primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const filters = ['All Works', ...new Set(works.map(work => work.type))]
const { pointer } = motion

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
  if (work.preview === 'image' && work.image) {
    return (
      <div className="work-preview image-preview">
        <img width="1600" height="900" src={work.image} alt={`${work.title} preview`} loading="lazy" />
      </div>
    )
  }
  if (work.preview === 'dashboard') return <div className="work-preview dashboard-preview"><aside>Overview<br />Projects<br />Components</aside><main><b>Product workspace</b><div className="stat-row"><span><strong>20+</strong> Designs</span><span><strong>15+</strong> Components</span><span><strong>08</strong> Flows</span></div><div className="chart" /></main><div className="tokens"><i /><i /><i /><i /></div></div>
  if (work.preview === 'assistant') return <div className="work-preview assistant-preview"><div className="student-dash"><b>Student success</b><span>Design Systems</span><small>Today · 10:00</small></div><div className="phone"><b>Campus AI</b><p>Next class?</p><span>Design Systems<br /><small>Today · 10:00</small></span><p>Need directions?</p></div></div>
  if (work.preview === 'code') return <div className="work-preview code-preview"><div className="code-tabs">App.tsx <span>Dashboard</span></div><pre><i>01</i> import React from 'react';{`\n`}<i>02</i> export function Dashboard() {'{'}{`\n`}<i>03</i>   return &lt;Campus /&gt;;{`\n`}<i>04</i> {'}'}</pre></div>
  return <div className="work-preview posters-preview"><article>LEVEL<br />UP.</article><article>MAKE<br />WAVES.</article><article>IDEAS<br />IN PLAY.</article></div>
}

export function SelectedWorks({ onOpenCaseStudy }: { onOpenCaseStudy?: (slug: string) => void }) {
  const root = useRef<HTMLElement>(null)
  const [filter, setFilter] = useState('All Works')
  const visible = filter === 'All Works' ? works : works.filter(work => work.type === filter)

  useGSAP(() => {
    // The browser can resolve the fragment before React mounts this section.
    if (location.hash === '#works' && !window.scrollY) root.current?.scrollIntoView({ behavior: 'instant' })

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
      gsap.from('.works-grid', {
        y: 10, opacity: 0.5, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity',
      })
    })
    return () => mm.revert()
  }, { scope: root, dependencies: [filter], revertOnUpdate: true })

  return (
    <section ref={root} id="works" className="page-section works-section">
      <SectionHeading index="02" label="CASE STUDIES" title="Selected works." meta={`${works.length} PROJECTS / 2025 & 2026`} />
      <div className="works-tools">
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(item => (
            <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</span>
      <div className="works-grid">
        {visible.map((work, index) => (
          <article className="work-project" key={work.title}>
            {visible.length > 1 && (work.slug === 'satu-cakrawala' || work.slug === brandGallerySlug) && (
              <span className="work-note" aria-hidden="true">
                {work.slug === brandGallerySlug ? 'Feed covers, 4:5' : '4 services, 1 account'}
                <svg width="58" height="44" viewBox="0 0 58 44" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 4C32 1 52 13 49 40M42 31L49 40L56 31" />
                </svg>
              </span>
            )}
            <div className="work-frame">
              <Preview work={work} />
              <div className="work-selection" aria-hidden="true">
                <span className="frame-name">Frame · {work.title}</span>
                {['tl', 'tr', 'bl', 'br'].map(corner => <span key={corner} className={`resize-handle ${corner}`} />)}
              </div>
              {index === 0 && (
                <span className="collaborator work-cursor" aria-hidden="true">
                  <svg className="cursor-arrow" viewBox="-1 -1 22 23">
                    <path d={pointer.svgPath} fill="var(--cursor-color)" stroke={pointer.stroke} strokeWidth={pointer.strokeWidth} strokeLinejoin="round" />
                  </svg>
                  <b>Satrio</b>
                </span>
              )}
            </div>
            <div className="work-title">
              <h3>{work.title}</h3>
              {work.slug && onOpenCaseStudy && (
                <a
                  className="work-journal-btn"
                  href={`#case-study/${work.slug}`}
                  aria-label={work.slug === brandGallerySlug ? `View Gallery for ${work.client}` : `Read Journal for ${work.title}`}
                  onClick={event => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                    event.preventDefault()
                    onOpenCaseStudy(work.slug!)
                  }}
                >
                  {work.slug === brandGallerySlug ? 'View Gallery' : 'Read Journal'} →
                </a>
              )}
            </div>
            <p className="card-kicker">{work.client}{work.type !== work.title && ` / ${work.type}`}</p>
            <div className="metric-row">{work.metric.map(metric => <span key={metric}>{metric}</span>)}</div>
            <p className="work-description">{work.description}</p>
            <footer>
              <span>{work.footer}</span>
              <div className="work-footer-links">
                {(work.mockupUrl || work.url) && (
                  <a className="work-live-link" href={work.mockupUrl ?? work.url} target="_blank" rel="noreferrer" aria-label={`${work.mockupUrl ? 'Mockup' : 'Live site'} for ${work.title} (new tab)`}>
                    {work.mockupUrl ? 'Mockup' : 'Live'} ↗
                  </a>
                )}
                {work.figmaUrl && (
                  <a className="work-live-link figma" href={work.figmaUrl} target="_blank" rel="noreferrer" aria-label={`Figma design for ${work.title} (new tab)`}>
                    Figma ↗
                  </a>
                )}
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  )
}
