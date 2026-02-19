'use client'

import { useState } from 'react'
import Preloader from '@/components/preloader/Preloader'
import Navbar from '@/components/navbar/Navbar'
import Hero from '@/components/hero/Hero'
import WorkShowcase from '@/components/work/WorkShowcase'
import Services from '@/components/services/Services'
import Stats from '@/components/stats/Stats'
import Team from '@/components/team/Team'
import Contact from '@/components/contact/Contact'
import Footer from '@/components/footer/Footer'

export default function Home() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}

      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.4s ease',
          pointerEvents: loaded ? 'auto' : 'none',
        }}
      >
        <Navbar />
        <main>
          <Hero />
          <WorkShowcase />
          <Services />
          <Stats />
          <Team />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
