import { useRef, useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Footer.css'

export default function Footer() {
  const ref = useRef(null)
  const visible = useReveal(ref)
  const [ripple, setRipple] = useState(null)

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    setTimeout(() => setRipple(null), 600)
  }

  return (
    <footer className={`footer ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="footer-inner">
        <div className="footer-left">
          <div className="footer-name">Sandro Torres</div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 4 }}>
            © 2026 · Manaus, AM — Brasil
          </div>
        </div>

        <div className="footer-center">
          <a href="https://mocrovlab.sandro-iago-neves-torres.workers.dev/" target="_blank" rel="noreferrer" className="footer-project" data-hover>
            <span className="live-dot-sm" />
            <span className="mono" style={{ fontSize: 10 }}>MicroLab API — ao vivo</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
          </a>
        </div>

        <a
          href="https://www.linkedin.com/in/sandro-torres99/"
          target="_blank"
          rel="noreferrer"
          className="footer-cta"
          onClick={handleClick}
          data-hover
        >
          {ripple && (
            <span
              className="ripple"
              style={{ left: ripple.x, top: ripple.y }}
            />
          )}
          Conectar no LinkedIn
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>

      <div className="footer-bar" />
    </footer>
  )
}
