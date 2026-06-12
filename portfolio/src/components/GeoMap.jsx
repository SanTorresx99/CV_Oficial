import { useEffect, useRef, useState } from 'react'
import './GeoMap.css'

const VEHICLES = [
  { id: 'VH-047', lat: -3.1190, lng: -60.0217, label: 'Rota AM-010', type: 'entrega', color: '#00e5a0' },
  { id: 'VH-112', lat: -3.0800, lng: -60.0600, label: 'Força de Vendas', type: 'vendas', color: '#64b5f6' },
  { id: 'VH-089', lat: -3.1450, lng: -59.9800, label: 'Visita Cliente', type: 'visita', color: '#ffb347' },
  { id: 'VH-203', lat: -3.0520, lng: -60.0120, label: 'Setor Norte', type: 'entrega', color: '#00e5a0' },
]

const COORDS = [
  { label: 'VH-047', lat: '-3.1190', lng: '-60.0217', speed: '62 km/h', db: 'SQL' },
  { label: 'VH-112', lat: '-3.0800', lng: '-60.0600', speed: '38 km/h', db: 'MongoDB' },
  { label: 'VH-089', lat: '-3.1450', lng: '-59.9800', speed: '0 km/h', db: 'SQL' },
]

export default function GeoMap() {
  const [tick, setTick] = useState(0)
  const [activeVeh, setActiveVeh] = useState(0)
  const [dataRows, setDataRows] = useState([])
  const interval = useRef(null)

  useEffect(() => {
    interval.current = setInterval(() => {
      setTick(t => t + 1)
      setActiveVeh(v => (v + 1) % VEHICLES.length)
    }, 2200)
    return () => clearInterval(interval.current)
  }, [])

  useEffect(() => {
    const v = VEHICLES[activeVeh]
    setDataRows(r => [
      { id: Date.now(), veh: v.id, lat: (v.lat + Math.random() * 0.002 - 0.001).toFixed(6), lng: (v.lng + Math.random() * 0.002 - 0.001).toFixed(6) },
      ...r.slice(0, 3),
    ])
  }, [activeVeh])

  // Map dot positions (normalized to the SVG viewport 0-100)
  const dots = VEHICLES.map((v, i) => ({
    ...v,
    x: 18 + ((v.lng - (-60.1)) / 0.22) * 64,
    y: 15 + ((v.lat - (-3.05)) / (-0.12)) * 70,
    active: i === activeVeh,
  }))

  return (
    <div className="geomap-wrapper">
      {/* Globe pulse header */}
      <div className="geo-header">
        <div className="globe-icon">
          <div className="globe-ring r1" />
          <div className="globe-ring r2" />
          <div className="globe-ring r3" />
          <span className="globe-core">🌎</span>
        </div>
        <div>
          <div className="mono" style={{ color: 'var(--accent)', fontSize: 10, letterSpacing: 3 }}>MOBI7 · LIVE TRACKING</div>
          <div className="mono" style={{ color: 'var(--text-dim)', fontSize: 9, marginTop: 2 }}>
            API → SQL / MongoDB → Power BI / Web
          </div>
        </div>
        <div className="radar-ping">
          <div className="ping-dot" />
          <div className="ping-ring" />
        </div>
      </div>

      {/* Map SVG */}
      <div className="map-container">
        <svg viewBox="0 0 100 60" className="map-svg" preserveAspectRatio="xMidYMid meet">
          {/* Grid lines */}
          {[20,40,60,80].map(x => (
            <line key={x} x1={x} y1="0" x2={x} y2="60" stroke="#1a1e2e" strokeWidth="0.3" />
          ))}
          {[15,30,45].map(y => (
            <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#1a1e2e" strokeWidth="0.3" />
          ))}

          {/* Radar sweep */}
          <defs>
            <radialGradient id="radarGrad" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#00e5a0" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#00e5a0" stopOpacity="0" />
            </radialGradient>
            <clipPath id="mapClip">
              <rect width="100" height="60" />
            </clipPath>
          </defs>
          <circle cx="50" cy="30" r="35" fill="url(#radarGrad)" clipPath="url(#mapClip)" />

          {/* Routes (lines between vehicles) */}
          {dots.map((d, i) =>
            dots.slice(i + 1).map((d2, j) => (
              <line
                key={`${i}-${j}`}
                x1={d.x} y1={d.y} x2={d2.x} y2={d2.y}
                stroke="#1a1e2e" strokeWidth="0.4" strokeDasharray="1,1.5"
              />
            ))
          )}

          {/* Vehicle dots */}
          {dots.map((d) => (
            <g key={d.id}>
              {d.active && (
                <circle cx={d.x} cy={d.y} r="5" fill="none" stroke={d.color} strokeWidth="0.5" opacity="0.4">
                  <animate attributeName="r" values="3;8;3" dur="1.8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.4;0;0.4" dur="1.8s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx={d.x} cy={d.y} r={d.active ? 2.2 : 1.4} fill={d.color} opacity={d.active ? 1 : 0.5}>
                {d.active && (
                  <animate attributeName="r" values="2;2.6;2" dur="0.8s" repeatCount="indefinite" />
                )}
              </circle>
              <text x={d.x + 2.5} y={d.y - 2} fontSize="3.2" fill={d.color} opacity={d.active ? 1 : 0.4}
                fontFamily="JetBrains Mono, monospace">
                {d.id}
              </text>
            </g>
          ))}

          {/* Manaus label */}
          <text x="50" y="56" fontSize="3" fill="#4a4e64" textAnchor="middle"
            fontFamily="JetBrains Mono, monospace" letterSpacing="1">
            MANAUS · AM
          </text>
        </svg>
      </div>

      {/* Live data feed */}
      <div className="data-feed">
        <div className="mono" style={{ fontSize: 9, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: 2 }}>
          ▶ STREAM LAT/LONG — MOBI7 API
        </div>
        <div className="feed-rows">
          {dataRows.map((row) => (
            <div key={row.id} className="feed-row">
              <span className="feed-veh">{row.veh}</span>
              <span className="feed-coord">{row.lat}</span>
              <span className="feed-coord">{row.lng}</span>
              <span className="feed-db">→ SQL+NoSQL</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="geo-stats">
        {[
          { val: VEHICLES.length, label: 'Veículos rastreados' },
          { val: '24/7', label: 'Monitoramento' },
          { val: 'MOBI7', label: 'Fonte de dados' },
          { val: 'Power BI', label: 'Visualização' },
        ].map((s) => (
          <div key={s.label} className="geo-stat">
            <span className="geo-stat-val">{s.val}</span>
            <span className="mono" style={{ fontSize: 8, color: 'var(--text-dim)', letterSpacing: 1 }}>{s.label.toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
