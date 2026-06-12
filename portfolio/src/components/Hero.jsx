import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const ROLES = ['Analista de Dados', 'Power BI Developer', 'Data Engineer', 'AI Integrations']

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)
  const [visible, setVisible] = useState(false)
  const timeout = useRef(null)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
  }, [])

  useEffect(() => {
    const target = ROLES[roleIdx]
    if (typing) {
      if (displayed.length < target.length) {
        timeout.current = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60)
      } else {
        timeout.current = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (displayed.length > 0) {
        timeout.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
      } else {
        setRoleIdx((i) => (i + 1) % ROLES.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout.current)
  }, [displayed, typing, roleIdx])

  return (
    <section className={`hero-section ${visible ? 'visible' : ''}`}>
      <div className="hero-eyebrow">
        <span className="hero-eyebrow-line" />
        <span className="mono">Curriculum Vitae — 2026</span>
      </div>

      <h1 className="hero-name">
        <span className="hero-first">Sandro</span>
        <span className="hero-last">Torres</span>
      </h1>

      <div className="hero-typewriter">
        <span className="hero-role">{displayed}</span>
        <span className="hero-cursor" aria-hidden="true">|</span>
      </div>

      <p className="hero-sub">
        <span className="accent-dot" />
        Itaipava · Grupo Petrópolis &nbsp;·&nbsp; Manaus, AM — Brasil
      </p>

      <div className="hero-links">
        <a href="https://www.linkedin.com/in/sandro-torres99/" target="_blank" rel="noreferrer" className="hero-btn hero-btn-primary" data-hover>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
          LinkedIn
        </a>
        <a href="https://github.com/" target="_blank" rel="noreferrer" className="hero-btn" data-hover>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
          GitHub
        </a>
        <span className="hero-btn hero-btn-location">
          📍 Manaus, AM
        </span>
      </div>

      <div className="hero-badges">
        <div className="hero-badge" data-hover>
          <span className="hero-badge-icon">📊</span>
          <span className="mono small">Power BI Dev</span>
        </div>
        <div className="hero-badge" data-hover>
          <span className="hero-badge-icon">🤖</span>
          <span className="mono small">IA & Automações</span>
        </div>
        <div className="hero-badge" data-hover>
          <span className="hero-badge-icon">🔀</span>
          <span className="mono small">PBIP + Git</span>
        </div>
        <div className="hero-badge hero-badge-live" data-hover>
          <span className="live-dot" />
          <span className="mono small">Disponível para oportunidades</span>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span className="mono" style={{ fontSize: 10, color: 'var(--text-dim)' }}>scroll</span>
      </div>
    </section>
  )
}
