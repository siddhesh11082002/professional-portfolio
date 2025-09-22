import React from 'react'

import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Skills from './components/Skills.jsx'
import ExperienceProjects from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Footer from './components/Footer.jsx'
import Portfolio from './components/Portfolio.jsx'
import Services from './components/Services.jsx'

const App = () => {
  return (
    <>
      <Header/>
      <Hero/>
      <About/>
      <Education/>
      <ExperienceProjects/>
      <Skills/>
      <Services/>
      <Portfolio/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App