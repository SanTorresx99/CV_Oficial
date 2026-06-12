import { useEffect, useRef, useState } from 'react'
import './Cursor.css'

export default function Cursor({ pos }) {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [clicked, setClicked] = useState(false)
  const [hovered, setHovered] = useState(false)
  const ring = useRef({ x: 0, y: 0 })
  const raf = useRef(null)

  useEffect(() => {
    const onClick = () => {
      setClicked(true)
      setTimeout(() => setClicked(false), 300)
    }

    const onEnter = (e) => {
      if (e.target.closest('a, button, [data-hover]')) setHovered(true)
    }
    const onLeave = (e) => {
      if (e.target.closest('a, button, [data-hover]')) setHovered(false)
    }

    window.addEventListener('click', onClick)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)

    const animate = () => {
      ring.current.x += (pos.x - ring.current.x) * 0.12
      ring.current.y += (pos.y - ring.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 20}px, ${ring.current.y - 20}px)`
      }
      raf.current = requestAnimationFrame(animate)
    }
    raf.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('click', onClick)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      cancelAnimationFrame(raf.current)
    }
  }, [pos])

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot ${clicked ? 'clicked' : ''} ${hovered ? 'hovered' : ''}`}
        style={{ transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)` }}
      />
      <div
        ref={ringRef}
        className={`cursor-ring ${hovered ? 'hovered' : ''} ${clicked ? 'clicked' : ''}`}
      />
    </>
  )
}
