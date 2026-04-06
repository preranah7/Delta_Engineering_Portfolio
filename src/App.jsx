import React from 'react'
import Navbar   from './components/Navbar'
import Ticker   from './components/Ticker'
import Hero     from './components/Hero'
import KpiBar   from './components/KpiBar'
import About    from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Clients  from './components/Clients'
import WhyUs   from './components/WhyUs'
import Contact  from './components/Contact'
import Footer   from './components/Footer'

export default function App() {
  return (
    <>
      <Ticker />
      <Navbar />
      <main>
        <Hero />
        <KpiBar />
        <About />
        <Services />
        <Projects />
        <Clients />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
