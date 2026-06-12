import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import './Tools.css'

const dbs = [
  { name: 'MySQL', sub: 'Relacional · RDBMS', icon: '🐬', color: '#00618a' },
  { name: 'Firebird', sub: 'Relacional · RDBMS', icon: 'FB', color: '#d64006', isText: true },
  { name: 'MongoDB', sub: 'NoSQL · Document Store', icon: '🍃', color: '#00ed64' },
]

const integrations = [
  { name: 'Ollama', sub: 'LLMs locais para projetos com IA, automações e pipelines inteligentes on-premise.', icon: '🦙', bg: '#1a1a2a' },
  { name: 'Claude AI · API', sub: 'Anthropic API para assistentes inteligentes, análise e geração de conteúdo.', icon: '✦', bg: '#d4a27412', color: '#d4a274' },
  { name: 'API · HTTP', sub: 'Consumo e criação de APIs REST, webhooks e integrações entre sistemas.', icon: '🌐', bg: 'var(--accent-dim)' },
  { name: 'PBIP + Git', sub: 'Power BI versionado no formato PBIP com controle via Git e GitHub.', icon: '🔀', bg: '#b388ff10' },
]

export default function Tools() {
  const ref = useRef(null)
  const visible = useReveal(ref)

  return (
    <section className={`section tools-section ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="section-header">
        <div className="section-icon">🗄️</div>
        <span className="section-label">Bancos de Dados</span>
        <div className="section-line" />
      </div>

      <div className="db-row">
        {dbs.map((db) => (
          <div key={db.name} className="db-chip glow-card" data-hover>
            <span className="db-icon" style={{ background: `${db.color}18`, color: db.color }}>
              {db.icon}
            </span>
            <div>
              <div className="db-name">{db.name}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 2 }}>{db.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="section-header" style={{ marginTop: 48 }}>
        <div className="section-icon">🔗</div>
        <span className="section-label">Integrações & Ferramentas</span>
        <div className="section-line" />
      </div>

      <div className="int-grid">
        {integrations.map((it, i) => (
          <div key={it.name} className="int-card glow-card" style={{ '--delay': `${i * 0.08}s` }} data-hover>
            <div className="int-icon" style={{ background: it.bg, color: it.color || 'inherit' }}>{it.icon}</div>
            <div>
              <h4 className="int-name">{it.name}</h4>
              <p className="int-sub">{it.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
