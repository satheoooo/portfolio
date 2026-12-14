import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import type { WorkItem } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const magentaPalette = [
  { step: '50', hex: '#FAE6EE' },
  { step: '100', hex: '#F3C2D7' },
  { step: '200', hex: '#E991B8' },
  { step: '500', hex: '#CC0059' },
  { step: '600', hex: '#AD004C' },
  { step: '700', hex: '#91003F' },
] as const

function LiveIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function FigmaIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 38 57" fill="none" aria-hidden="true">
      <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
      <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
    </svg>
  )
}

export function CaseStudyView({ work, onBack }: { work: WorkItem; onBack: () => void }) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onBack])

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.cs-hero > *', {
        y: 18,
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'all',
      })

      gsap.utils.toArray<HTMLElement>('.cs-chapter').forEach(section => {
        gsap.from(section, {
          y: 22,
          autoAlpha: 0,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        })
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <article ref={root} className="case-study-page" aria-labelledby="cs-title">
      <div className="cs-topbar">
        <button type="button" className="cs-back-btn" onClick={onBack}>
          ← Back to Selected Works
        </button>
        <div className="cs-topbar-actions">
          {work.url && (
            <a className="cs-icon-btn live" href={work.url} target="_blank" rel="noreferrer">
              <LiveIcon />
              <span>Live Product</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {work.figmaUrl && (
            <a className="cs-icon-btn figma" href={work.figmaUrl} target="_blank" rel="noreferrer">
              <FigmaIcon />
              <span>Figma</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>

      <header className="cs-hero">
        <p className="cs-kicker">CASE STUDY JOURNAL / {work.client.toUpperCase()} · {work.type.toUpperCase()}</p>
        <h1 id="cs-title">LensaHire: Integrated Outsourcing &amp; Job Portal.</h1>
        <p className="cs-subtitle">
          Satu ekosistem rekrutmen, tiga pengalaman yang terhubung — menyatukan alur Admin Control Center, Company Portal, dan Applicant Hub dalam satu sistem desain yang konsisten.
        </p>

        <div className="cs-meta-grid">
          <div className="cs-meta-item glass-panel">
            <span>ROLE</span>
            <strong>UI/UX Designer Intern</strong>
          </div>
          <div className="cs-meta-item glass-panel">
            <span>SCOPE</span>
            <strong>3 User Roles · Web + Mobile</strong>
          </div>
          <div className="cs-meta-item glass-panel">
            <span>CLIENT</span>
            <strong>PT TOG Indonesia</strong>
          </div>
          <div className="cs-meta-item glass-panel">
            <span>DELIVERABLE</span>
            <strong>Design System &amp; Live Product</strong>
          </div>
        </div>

        <div className="cs-cta-row">
          {work.url && (
            <a className="primary-button cs-action-btn" href={work.url} target="_blank" rel="noreferrer">
              <LiveIcon />
              <span>Visit Live Product (lensahire.com) ↗</span>
            </a>
          )}
          {work.figmaUrl && (
            <a className="secondary-button cs-action-btn" href={work.figmaUrl} target="_blank" rel="noreferrer">
              <FigmaIcon />
              <span>Open Figma File ↗</span>
            </a>
          )}
        </div>

        <figure className="cs-cover glass-panel">
          <img src="/projects/lensahire-cover.png" alt="LensaHire Company Portal dan Admin Panel cover" />
        </figure>
      </header>

      {/* Chapter 01: Problem Statement */}
      <section className="cs-chapter">
        <div className="cs-chapter-head">
          <span className="cs-chapter-num">01 / THE CHALLENGE</span>
          <h2>Ketika proses manual menjadi hambatan.</h2>
          <p>
            Data pelamar yang tersebar di banyak kanal dan proses screening yang panjang memperlambat perjalanan perusahaan menuju kandidat yang tepat. PT TOG Indonesia membutuhkan satu pusat kendali terpadu.
          </p>
        </div>

        <div className="cs-stat-grid">
          <div className="cs-stat-card glass-panel highlight">
            <span className="cs-stat-label">REKRUTMEN MANUAL</span>
            <strong className="cs-stat-num">75%</strong>
            <p>Keterlambatan proses rekrutmen akibat alur manual yang belum terintegrasi.</p>
            <div className="cs-bar"><i style={{ width: '75%' }} /></div>
          </div>
          <div className="cs-stat-card glass-panel">
            <span className="cs-stat-label">SCREENING KANDIDAT</span>
            <strong className="cs-stat-num magenta">60%</strong>
            <p>Lamanya waktu screening awal sebelum kandidat masuk tahap interview.</p>
            <div className="cs-bar"><i style={{ width: '60%' }} /></div>
          </div>
          <div className="cs-stat-card glass-panel">
            <span className="cs-stat-label">OPPORTUNITY</span>
            <strong className="cs-stat-title">Satu Pusat Kendali</strong>
            <p>Menghubungkan pengelolaan internal TOG Indonesia, mitra perusahaan, dan pelamar dalam satu ekosistem.</p>
          </div>
        </div>

        <figure className="cs-slide glass-panel">
          <img src="/projects/lensahire-problem.png" alt="Problem statement deck slide LensaHire" loading="lazy" />
          <figcaption>Slide 02 — Pemetaan masalah rekrutmen manual &amp; peluang desain sistem terpusat.</figcaption>
        </figure>
      </section>

      {/* Chapter 02: Ecosystem Architecture */}
      <section className="cs-chapter">
        <div className="cs-chapter-head">
          <span className="cs-chapter-num">02 / SOLUTION ARCHITECTURE</span>
          <h2>Tiga peran. Satu alur rekrutmen.</h2>
          <p>
            Alih-alih memisahkan aplikasi, arsitektur informasi dirancang agar data mengalir mulus antara tim operasional internal, mitra perusahaan, dan pencari kerja.
          </p>
        </div>

        <div className="cs-flow-diagram">
          <div className="cs-flow-node glass-panel">
            <span className="cs-role-badge">ROLE 01 · INTERNAL</span>
            <h3>Admin Control</h3>
            <p>Untuk tim PT TOG Indonesia mengelola mitra, verifikasi perusahaan, lowongan, dan data pelamar.</p>
          </div>
          <div className="cs-flow-arrow" aria-hidden="true">→</div>
          <div className="cs-flow-node glass-panel">
            <span className="cs-role-badge">ROLE 02 · B2B</span>
            <h3>Company Portal</h3>
            <p>Untuk mitra perusahaan mempublikasikan lowongan, memantau statistik pelamar, dan review kandidat.</p>
          </div>
          <div className="cs-flow-arrow" aria-hidden="true">→</div>
          <div className="cs-flow-node glass-panel">
            <span className="cs-role-badge">ROLE 03 · TALENT</span>
            <h3>Applicant Hub</h3>
            <p>Untuk pelamar menemukan 10.000+ lowongan terpercaya dan melamar cepat dari desktop maupun mobile.</p>
          </div>
        </div>

        <figure className="cs-slide glass-panel">
          <img src="/projects/lensahire-ecosystem.png" alt="Ekosistem solusi 3 peran LensaHire" loading="lazy" />
          <figcaption>Slide 03 — Tiga pengalaman yang saling terhubung dalam satu platform.</figcaption>
        </figure>
      </section>

      {/* Chapter 03: Design System */}
      <section className="cs-chapter">
        <div className="cs-chapter-head">
          <span className="cs-chapter-num">03 / VISUAL FOUNDATION</span>
          <h2>Konsistensi dari fondasi hingga interaksi.</h2>
          <p>
            Identitas visual dibangun dengan palet Magenta yang tegas, tipografi Poppins yang bersih di desktop maupun mobile, ritme spacing 4/8px, serta state komponen yang terstandarisasi.
          </p>
        </div>

        <div className="cs-ds-panel glass-panel">
          <div className="cs-palette-row">
            {magentaPalette.map(swatch => (
              <div className="cs-swatch" key={swatch.step}>
                <i style={{ backgroundColor: swatch.hex }} />
                <b>{swatch.step}</b>
                <span>{swatch.hex}</span>
              </div>
            ))}
          </div>
          <div className="cs-ds-specs">
            <div><span>TYPOGRAPHY</span><strong>Poppins · Regular / SemiBold / Bold</strong></div>
            <div><span>GRID SYSTEM</span><strong>12 Columns · 32px Gutter · 4/8px Rhythm</strong></div>
            <div><span>STATES</span><strong>Default · Hover · Disabled · Input Validation</strong></div>
          </div>
        </div>

        <figure className="cs-slide glass-panel">
          <img src="/projects/lensahire-design-system.png" alt="Design system dan komponen LensaHire" loading="lazy" />
          <figcaption>Slide 04 — Token warna, skala tipografi, dan komponen UI lintas perangkat.</figcaption>
        </figure>
      </section>

      {/* Chapter 04: Admin & Onboarding Flows */}
      <section className="cs-chapter">
        <div className="cs-chapter-head">
          <span className="cs-chapter-num">04 / KEY PRODUCT FLOWS</span>
          <h2>Data kompleks disederhanakan &amp; onboarding tanpa friksi.</h2>
          <p>
            Admin Control Center menyatukan pencarian terpusat dan navigasi berbasis peran, sementara alur perusahaan diringkas menjadi 3 langkah jelas.
          </p>
        </div>

        <div className="cs-steps-strip">
          <div className="cs-step-pill glass-panel"><b>01</b><span>Masuk Sesuai Peran</span></div>
          <div className="cs-step-pill glass-panel"><b>02</b><span>Lengkapi Profil Mitra</span></div>
          <div className="cs-step-pill glass-panel"><b>03</b><span>Posting &amp; Kelola Lowongan</span></div>
        </div>

        <div className="cs-two-slides">
          <figure className="cs-slide glass-panel">
            <img src="/projects/lensahire-admin.png" alt="Admin Control Center LensaHire" loading="lazy" />
            <figcaption>Slide 05 — Admin Control Center untuk kelola perusahaan, pelamar, dan verifikasi.</figcaption>
          </figure>
          <figure className="cs-slide glass-panel">
            <img src="/projects/lensahire-onboarding.png" alt="Frictionless onboarding LensaHire" loading="lazy" />
            <figcaption>Slide 06 — Alur login &amp; buat lowongan baru yang responsif di desktop dan mobile.</figcaption>
          </figure>
        </div>
      </section>

      {/* Chapter 05: Projected Impact */}
      <section className="cs-chapter">
        <div className="cs-chapter-head">
          <span className="cs-chapter-num">05 / PROJECTED IMPACT &amp; METRICS</span>
          <h2>Dirancang untuk dampak yang lebih besar.</h2>
          <p>
            Target efisiensi, ketepatan rekomendasi, dan skala pengelolaan data pelamar yang menjadi acuan perancangan ekosistem LensaHire untuk PT TOG Indonesia.
          </p>
        </div>

        <div className="cs-impact-grid">
          <div className="cs-impact-card glass-panel">
            <div className="cs-donut" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <circle className="track" cx="50" cy="50" r="40" />
                <circle className="fill" cx="50" cy="50" r="40" strokeDasharray="251.2" strokeDashoffset="50.24" />
              </svg>
              <span>80%</span>
            </div>
            <div>
              <strong>Waktu Screening Dihemat</strong>
              <p>Target penghematan waktu proses manual sehingga tim rekrutmen fokus pada keputusan kandidat.</p>
            </div>
          </div>
          <div className="cs-impact-card glass-panel">
            <strong className="cs-big-metric">95%</strong>
            <div>
              <strong>Akurasi Rekomendasi Kandidat</strong>
              <p>Target ketepatan pencocokan kandidat berbasis kriteria terstruktur.</p>
            </div>
          </div>
          <div className="cs-impact-card glass-panel">
            <strong className="cs-big-metric">5.000+</strong>
            <div>
              <strong>Data Pelamar Aktif</strong>
              <p>Skala pengelolaan data pelamar aktif dalam satu pusat kendali terpadu.</p>
            </div>
          </div>
        </div>

        <figure className="cs-slide glass-panel">
          <img src="/projects/lensahire-impact.png" alt="Projected impact dan metrics LensaHire" loading="lazy" />
          <figcaption>Slide 07 — Proyeksi efisiensi dan metrik target produk (berdasarkan brief proyek).</figcaption>
        </figure>
      </section>

      <footer className="cs-footer glass-panel">
        <div>
          <p className="cs-kicker">EXPLORE THE PRODUCT</p>
          <h3>Lihat hasil jadi atau telusuri file desainnya.</h3>
        </div>
        <div className="cs-cta-row">
          {work.url && (
            <a className="primary-button cs-action-btn" href={work.url} target="_blank" rel="noreferrer">
              <LiveIcon />
              <span>Live Product ↗</span>
            </a>
          )}
          {work.figmaUrl && (
            <a className="secondary-button cs-action-btn" href={work.figmaUrl} target="_blank" rel="noreferrer">
              <FigmaIcon />
              <span>Figma Design ↗</span>
            </a>
          )}
          <button type="button" className="secondary-button" onClick={onBack}>
            ← Back to Portfolio
          </button>
        </div>
      </footer>
    </article>
  )
}
