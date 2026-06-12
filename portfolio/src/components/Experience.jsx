import { useRef, useState } from 'react'
import useReveal from '../hooks/useReveal'
import GeoMap from './GeoMap'
import './Experience.css'

const jobs = [
  {
    date: 'Atual',
    badge: 'em andamento',
    title: 'Analista de Dados',
    company: '🍺 Itaipava — Grupo Petrópolis',
    desc: 'Desenvolvimento de dashboards e relatórios em Power BI (PBIX/PBIP) com versionamento Git + GitHub. Engenharia de dados com SQL avançado, ETL e integração entre múltiplas fontes. Automações e projetos com IA para otimização de processos internos.',
    tags: ['SQL', 'Power BI', 'Git/PBIP', 'DAX', 'ETL', 'Python'],
    color: 'var(--amber)',
    highlight: true,
    extra: <GeoFeature />,
  },
  {
    date: 'Anterior',
    badge: null,
    title: 'Analista de Dados Pleno',
    company: '🏢 Marjom',
    desc: 'Análise e visualização de dados, elaboração de relatórios gerenciais e suporte a áreas estratégicas com inteligência de negócios e SQL.',
    tags: ['Power BI', 'MySQL', 'Relatórios', 'BI'],
    color: 'var(--sky)',
  },
]

function GeoFeature() {
  const [open, setOpen] = useState(false)

  return (
    <div className="geo-feature">
      <button
        className={`geo-toggle ${open ? 'open' : ''}`}
        onClick={() => setOpen(o => !o)}
        data-hover
      >
        <span className="geo-toggle-ping" />
        <span>🛰️ Especialidade: Inteligência de Frota & Geoposicionamento</span>
        <svg
          width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2"
          style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .3s', marginLeft: 'auto' }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="geo-panel">
          <p className="geo-desc">
            Automação completa de <strong>rastreamento de frota em tempo real</strong> integrando a API da{' '}
            <strong style={{ color: 'var(--accent)' }}>MOBI7</strong> (sistema de geoposicionamento).
            Captura contínua de <strong>latitude/longitude</strong> de veículos, gravação em{' '}
            <strong>SQL (MySQL/Firebird)</strong> e <strong>NoSQL (MongoDB)</strong>,
            com consumo via <strong>Power BI</strong> e sistema web local para acompanhamento de:
          </p>

          <div className="geo-bullets">
            {[
              { icon: '🚚', text: 'Rotas e status de entrega em tempo real' },
              { icon: '👥', text: 'Força de vendas — visitas e cobertura de área' },
              { icon: '📍', text: 'Setores operacionais e acompanhamento de pontos' },
              { icon: '⚡', text: 'Pipeline: MOBI7 API → SQL + MongoDB → BI + Web' },
            ].map((b) => (
              <div key={b.text} className="geo-bullet">
                <span>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>

          <GeoMap />
        </div>
      )}
    </div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const visible = useReveal(ref)
  const [activeJob, setActiveJob] = useState(null)

  return (
    <section className={`section exp-section ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="section-header">
        <div className="section-icon">💼</div>
        <span className="section-label">Experiência</span>
        <div className="section-line" />
      </div>

      <div className="timeline">
        {jobs.map((job, i) => (
          <div
            key={i}
            className={`timeline-item ${activeJob === i ? 'active' : ''} ${job.highlight ? 'highlighted' : ''}`}
            style={{ '--c': job.color }}
            onMouseEnter={() => setActiveJob(i)}
            onMouseLeave={() => setActiveJob(null)}
          >
            <div className="tl-bar">
              <div className="tl-dot" style={{ background: job.color }} />
              {i < jobs.length - 1 && <div className="tl-line" />}
            </div>

            <div className="tl-date">
              <span className="mono" style={{ color: 'var(--text-dim)', fontSize: 12 }}>{job.date}</span>
              {job.badge && <span className="tl-badge">{job.badge}</span>}
            </div>

            <div className="tl-content">
              <div className="tl-accent-bar" style={{ background: job.color }} />
              <h3 className="tl-title">{job.title}</h3>
              <div className="tl-company">{job.company}</div>
              <p className="tl-desc">{job.desc}</p>
              <div className="tl-tags">
                {job.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              {job.extra && <div className="tl-extra">{job.extra}</div>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
