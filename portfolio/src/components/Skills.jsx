import { useRef, useEffect, useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Skills.css'

const skills = [
  { name: 'SQL', level: 90, label: 'Avançado', color: 'var(--amber)', icon: '🗃️' },
  { name: 'Power BI / DAX', level: 72, label: 'Intermediário', color: 'var(--accent)', icon: '📊' },
  { name: 'JavaScript', level: 48, label: 'Básico-Inter.', color: '#f7df1e', icon: '🟨' },
  { name: 'TypeScript', level: 42, label: 'Básico-Inter.', color: 'var(--teal)', icon: '🔷' },
  { name: 'Python', level: 35, label: 'Básico', color: 'var(--sky)', icon: '🐍' },
  { name: 'JSON', level: 65, label: 'Intermediário', color: 'var(--lime)', icon: '{}' },
  { name: 'Git + GitHub', level: 55, label: 'Intermediário', color: 'var(--violet)', icon: '🔀' },
  { name: 'N8N / NoCode', level: 40, label: 'Iniciante-Inter.', color: 'var(--coral)', icon: '⚙️' },
]

function SkillCard({ skill, barVisible, hovered, delay, onEnter, onLeave }) {
  const [barWidth, setBarWidth] = useState(0)

  // Animate bar in once when section reveals — never resets
  useEffect(() => {
    if (barVisible) {
      const t = setTimeout(() => setBarWidth(skill.level), delay)
      return () => clearTimeout(t)
    }
  }, [barVisible])

  return (
    <div
      className={`skill-card glow-card ${hovered ? 'active' : ''}`}
      style={{ '--c': skill.color }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      data-hover
    >
      <div className="skill-top-bar" style={{ background: skill.color, opacity: hovered ? 1 : 0 }} />
      <div className="skill-header">
        <span className="skill-icon">{skill.icon}</span>
        <span className="skill-name">{skill.name}</span>
      </div>
      <div className="skill-bar-bg">
        <div
          className="skill-bar"
          style={{
            width: `${barWidth}%`,
            background: `linear-gradient(90deg, ${skill.color}66, ${skill.color})`,
          }}
        />
      </div>
      <div className="skill-footer">
        <span className="mono small" style={{ color: 'var(--text-dim)' }}>{skill.label}</span>
        <span className="mono" style={{ fontSize: 11, color: hovered ? skill.color : 'var(--text-dim)' }}>
          {skill.level}%
        </span>
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const sectionVisible = useReveal(ref)
  const [barVisible, setBarVisible] = useState(false)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    if (sectionVisible) {
      const t = setTimeout(() => setBarVisible(true), 300)
      return () => clearTimeout(t)
    }
  }, [sectionVisible])

  return (
    <section className={`section skills-section ${sectionVisible ? 'revealed' : ''}`} ref={ref}>
      <div className="section-header">
        <div className="section-icon">⚡</div>
        <span className="section-label">Habilidades</span>
        <div className="section-line" />
      </div>

      <div className="skills-grid">
        {skills.map((s, i) => (
          <SkillCard
            key={s.name}
            skill={s}
            barVisible={barVisible}
            hovered={hovered === i}
            delay={i * 100}
            onEnter={() => setHovered(i)}
            onLeave={() => setHovered(null)}
          />
        ))}
      </div>
    </section>
  )
}
