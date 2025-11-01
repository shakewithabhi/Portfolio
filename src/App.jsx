import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Footer from './components/Footer'

function App() {

  return (
    <>
     <Navbar />
     <Hero/>
     <Projects/>
     <Skills/>
     <Footer/>
    </>
  )
}

export default App
