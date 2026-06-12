import { useRef, useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Projects.css'

const projects = [
  {
    name: 'MicroLab API',
    desc: 'API em produção rodando no Cloudflare Workers — edge runtime de alta performance com TypeScript. Latência global, zero cold start, escalável.',
    url: 'https://mocrovlab.sandro-iago-neves-torres.workers.dev/',
    tags: ['Cloudflare Workers', 'TypeScript', 'Edge Runtime'],
    icons: ['☁️', '⚡'],
    color: 'var(--amber)',
    live: true,
    highlight: true,
  },
  {
    name: 'Automações Bun',
    desc: 'Projetos de alta performance com Bun runtime e TypeScript para automações e scripts escaláveis.',
    tags: ['Bun', 'TypeScript'],
    icons: ['🐰', '🔷'],
    color: 'var(--teal)',
    live: false,
  },
  {
    name: 'APIs Node.js',
    desc: 'APIs e serviços backend com Node.js, integrações REST, webhooks e processamento de dados.',
    tags: ['Node.js', 'REST', 'Webhooks'],
    icons: ['🟩', '🟨'],
    color: 'var(--accent)',
    live: false,
  },
  {
    name: 'Data Pipelines',
    desc: 'Scripts de ETL, análise de dados e integrações com IA usando Python e seu ecossistema.',
    tags: ['Python', 'ETL', 'AI'],
    icons: ['🐍', '🤖'],
    color: 'var(--sky)',
    live: false,
  },
  {
    name: 'Power BI PBIP',
    desc: 'Workflow de dev Power BI versionado com formato PBIP, Git e deploy via GitHub.',
    tags: ['Power BI', 'Git', 'PBIP'],
    icons: ['📊', '🔀'],
    color: 'var(--violet)',
    live: false,
  },
]

function ProjectCard({ p, delay }) {
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  const handleClick = () => {
    if (p.url) {
      setClicked(true)
      setTimeout(() => setClicked(false), 400)
    }
  }

  const Tag = p.url ? 'a' : 'div'

  return (
    <Tag
      className={`project-card glow-card ${p.highlight ? 'featured' : ''} ${hovered ? 'hovered' : ''} ${clicked ? 'clicked' : ''}`}
      style={{ '--c': p.color, '--delay': `${delay}s` }}
      href={p.url || undefined}
      target={p.url ? '_blank' : undefined}
      rel={p.url ? 'noreferrer' : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      data-hover
    >
      {p.highlight && <div className="featured-ribbon">⭐ Em produção</div>}
      <div className="project-icons">
        {p.icons.map((ic, i) => <span key={i} className="project-icon">{ic}</span>)}
      </div>
      <h3 className="project-name">{p.name}</h3>
      <p className="project-desc">{p.desc}</p>

      <div className="project-footer">
        <div className="project-tags">
          {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
        {p.live && (
          <span className="live-badge">
            <span className="live-dot" />
            live
          </span>
        )}
      </div>

      {p.url && (
        <div className="project-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </div>
      )}

      <div className="card-glow" style={{ background: p.color }} />
    </Tag>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const visible = useReveal(ref)

  return (
    <section className={`section proj-section ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="section-header">
        <div className="section-icon">🚀</div>
        <span className="section-label">Projetos</span>
        <div className="section-line" />
      </div>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} p={p} delay={i * 0.1} />
        ))}
      </div>
    </section>
  )
}
