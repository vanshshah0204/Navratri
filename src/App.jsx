import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Description from './components/Description'
import Instructors from './components/Instructors'
import Gallery from './components/Gallery'
import Participants from './components/Participants'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="App">
      <Navbar scrolled={scrolled} />
      <Hero />
      <Description />
      <Instructors />
      <Gallery />
      <Participants />
      <Footer />
      
      {/* Decorative elements */}
      <div className="diya-decoration diya-left"></div>
      <div className="diya-decoration diya-right"></div>
      <div className="mandala-bg mandala-1"></div>
      <div className="mandala-bg mandala-2"></div>
    </div>
  )
}

export default App
