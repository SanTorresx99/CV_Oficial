import './GridBg.css'

export default function GridBg({ mousePos }) {
  const style = {
    background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0,229,160,0.055), transparent 55%)`,
  }

  return (
    <>
      <div className="grid-bg" />
      <div className="mouse-glow" style={style} />
      <div className="orb-1" />
      <div className="orb-2" />
    </>
  )
}
