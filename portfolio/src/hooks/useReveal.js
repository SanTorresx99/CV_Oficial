import { useEffect, useState } from 'react'

export default function useReveal(ref, options = {}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect() } },
      { threshold: 0.1, ...options }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref])

  return visible
}
