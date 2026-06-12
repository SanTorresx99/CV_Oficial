import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import './About.css'

export default function About() {
  const ref = useRef(null)
  const visible = useReveal(ref)

  return (
    <section className={`section about-section ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="section-header">
        <div className="section-icon">👤</div>
        <span className="section-label">Sobre</span>
        <div className="section-line" />
      </div>

      <div className="about-inner">
        <div className="about-text-block">
          <p className="about-text">
            Profissional de <strong>dados, automações e integrações</strong> com experiência em{' '}
            <strong>Power BI (PBIX/PBIP)</strong>, SQL avançado, bancos relacionais e NoSQL.
            Atuo como analista na <strong>Itaipava (Grupo Petrópolis)</strong> e desenvolvo
            projetos autônomos escaláveis com <strong>Bun, Node.js, Python e TypeScript</strong>.
          </p>
          <p className="about-text" style={{ marginTop: 16 }}>
            Praticante de <strong>versionamento PBIP com Git + GitHub</strong>, entusiasta de{' '}
            <strong>IA (Ollama, Claude API)</strong> e automações{' '}
            <strong>NoCode/LowCode com N8N</strong>.
          </p>
        </div>

        <div className="about-stats">
          {[
            { val: '2+', label: 'Anos com dados' },
            { val: '10+', label: 'Ferramentas' },
            { val: '∞', label: 'Curiosidade' },
          ].map((s) => (
            <div key={s.label} className="about-stat" data-hover>
              <span className="about-stat-val">{s.val}</span>
              <span className="about-stat-label mono">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
