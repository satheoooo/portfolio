import { useState } from 'react'
import { works } from '../data/portfolio'
import { SectionHeading } from './Primitives'

function Preview({ type }: { type: typeof works[number]['preview'] }) {
  if (type === 'dashboard') return <div className="work-preview dashboard-preview"><aside>Overview<br />Projects<br />Components</aside><main><b>Product workspace</b><div className="stat-row"><span><strong>20+</strong> Designs</span><span><strong>15+</strong> Components</span><span><strong>08</strong> Flows</span></div><div className="chart" /></main><div className="tokens"><i /><i /><i /><i /></div></div>
  if (type === 'assistant') return <div className="work-preview assistant-preview"><div className="student-dash"><b>Student success</b><span>Design Systems</span><small>Today · 10:00</small></div><div className="phone"><b>Campus AI</b><p>Next class?</p><span>Design Systems<br /><small>Today · 10:00</small></span><p>Need directions?</p></div></div>
  if (type === 'code') return <div className="work-preview code-preview"><div className="code-tabs">App.tsx <span>Dashboard</span></div><pre><i>01</i> import React from 'react';{`\n`}<i>02</i> export function Dashboard() {'{'}{`\n`}<i>03</i>   return &lt;Campus /&gt;;{`\n`}<i>04</i> {'}'}</pre></div>
  return <div className="work-preview posters-preview"><article>LEVEL<br />UP.</article><article>MAKE<br />WAVES.</article><article>IDEAS<br />IN PLAY.</article></div>
}

export function SelectedWorks() {
  const [filter, setFilter] = useState('All Works')
  const visible = filter === 'All Works' ? works : works.filter(work => work.type === filter)
  const filters = ['All Works', 'UI/UX & Design System', 'Product Management', 'Visual Design']
  return <section id="works" className="page-section works-section">
    <SectionHeading index="02" label="CASE STUDIES" title="Selected works." meta="04 PROJECTS / 2025–26" />
    <div className="works-tools"><div className="filters">{filters.map(item => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}</div><p>Figma · FigJam · Maze · Notion · Trello · React · TypeScript · Tailwind</p></div>
    <div className="works-grid">{visible.map(work => <article className="work-card glass-panel" key={work.title}>
      <Preview type={work.preview} />
      <p className="card-kicker">{work.client} / {work.type}</p><h3>{work.title}</h3>
      <div className="metric-row">{work.metric.map(metric => <span key={metric}>{metric}</span>)}</div>
      <p className="work-description">{work.description}</p><footer>{work.footer}</footer>
    </article>)}</div>
  </section>
}
