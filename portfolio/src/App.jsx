import { useEffect, useState } from 'react'
import Cursor from './components/Cursor'
import GridBg from './components/GridBg'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Tools from './components/Tools'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <div className="app">
      <Cursor pos={mousePos} />
      <GridBg mousePos={mousePos} />
      <div className="noise" />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Tools />
        <Footer />
      </main>
    </div>
  )
}
