import { useState } from 'react'
import './App.css'
import Topnavbar from './pages/Topnavbar'
import Hero from './pages/Hero'
import About from './pages/About'
import Skills from './pages/skills'
import Project from './pages/Project'
import Contact from './pages/Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Topnavbar/>
      <Hero/>
      <About/>
      <Skills/>
      <Project/>
      <Contact/>
    </>
  )
}

export default App
